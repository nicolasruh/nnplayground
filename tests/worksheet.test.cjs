const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { JSDOM } = require('jsdom');
const { IDBFactory } = require('fake-indexeddb');

const html = fs.readFileSync('worksheets/ab_smileys/index.html', 'utf8');
const script = fs.readFileSync('worksheets/shared/worksheet.js', 'utf8');
const key = 'nnpws:smileys:v1';

function worksheet({ state, database = true } = {}) {
  const dom = new JSDOM(html, { url: 'http://example.test/worksheets/ab_smileys/', runScripts: 'outside-only', pretendToBeVisual: true });
  const { window } = dom;
  if (state) window.localStorage.setItem(key, JSON.stringify(state));
  if (database) window.indexedDB = new IDBFactory();
  window.CSS = { escape: (value) => value };
  window.URL.createObjectURL = () => 'blob:test';
  window.URL.revokeObjectURL = () => {};
  window.HTMLAnchorElement.prototype.click = function () {};
  window.HTMLDialogElement.prototype.showModal = function () { this.open = true; };
  window.HTMLDialogElement.prototype.close = function () { this.open = false; this.dispatchEvent(new window.Event('close')); };
  window.HTMLCanvasElement.prototype.getContext = () => ({ drawImage() {} });
  window.HTMLCanvasElement.prototype.toBlob = (callback, type) => setTimeout(() => callback(new window.Blob(['image'], { type })), 10);
  window.Image = class {
    constructor() { this.naturalWidth = 10; this.naturalHeight = 10; }
    set src(value) { setTimeout(() => this.onload(), 10); }
  };
  window.fetch = async (data) => ({
    ok: true,
    blob: async () => new window.Blob([Buffer.from(data.split(',')[1], 'base64')], { type: 'image/png' }),
  });
  window.eval(script);
  return dom;
}

async function waitFor(predicate) {
  for (let i = 0; i < 200; i++) {
    if (predicate()) return;
    await new Promise((resolve) => setTimeout(resolve, 10));
  }
  assert.fail('Timed out waiting for worksheet update');
}

function input(window, element, value) {
  element.value = value;
  element.dispatchEvent(new window.Event('input', { bubbles: true }));
}

function backup(fields, images = {}) {
  return {
    format: 'nnplayground-worksheet', version: 1, worksheet: 'smileys',
    state: { v: 1, profile: { name: '', partner: '' }, f: fields, q: {}, done: {}, changedAt: 1, exportedAt: 0 },
    images,
  };
}

function importBackup(window, payload) {
  const fileInput = window.document.querySelector('#ws-import-file');
  Object.defineProperty(fileInput, 'files', { configurable: true, value: [{ text: async () => JSON.stringify(payload) }] });
  fileInput.dispatchEvent(new window.Event('change', { bubbles: true }));
}

test('number and table checks reject invalid values and accept valid answers', () => {
  const dom = worksheet();
  const { window } = dom;
  const doc = window.document;
  const architecture = doc.querySelector('#q-architektur');
  const field = architecture.querySelector('input');
  const check = () => architecture.querySelector('[data-act="check"]').click();
  input(window, field, '-1600 / 11 / 1');
  check();
  assert.equal(architecture.querySelector('.ws-feedback').dataset.result, 'bad');
  input(window, field, '1600 / 11 / 1');
  check();
  assert.equal(architecture.dataset.state, 'done');

  const table = doc.querySelector('#q-tab-random');
  for (const [row, target] of [['1', 1], ['6', 0], ['11', 0.5]]) {
    for (const [column, value] of Object.entries({ output: 5, target, error: 5 - target })) {
      input(window, table.querySelector(`[data-row="${row}"] [data-col="${column}"]`), String(value));
    }
  }
  table.querySelector('[data-act="check"]').click();
  assert.equal(table.querySelector('.ws-feedback').dataset.result, 'bad');
  for (const [row, target] of [['1', 1], ['6', 0], ['11', 0.5]]) {
    input(window, table.querySelector(`[data-row="${row}"] [data-col="output"]`), '0.5');
    input(window, table.querySelector(`[data-row="${row}"] [data-col="error"]`), String(0.5 - target));
  }
  table.querySelector('[data-act="check"]').click();
  assert.equal(table.dataset.state, 'done');
  dom.window.close();
});

test('paste uses the selected screenshot field and concurrent uploads cannot overfill it', async () => {
  const dom = worksheet();
  const { window } = dom;
  const first = window.document.querySelector('#shot-train-second-run');
  const second = window.document.querySelector('#shot-test-second-run');
  const target = second.querySelector('.ws-drop');
  target.click();
  const file = new window.File(['image'], 'image.png', { type: 'image/png' });
  const paste = () => {
    const event = new window.Event('paste', { bubbles: true, cancelable: true });
    Object.defineProperty(event, 'clipboardData', { value: { files: [file] } });
    target.dispatchEvent(event);
  };
  paste();
  paste();
  await waitFor(() => second.querySelectorAll('.ws-shot-card').length === 1);
  await new Promise((resolve) => setTimeout(resolve, 100));
  assert.equal(first.querySelectorAll('.ws-shot-card').length, 0);
  assert.equal(second.querySelectorAll('.ws-shot-card').length, 1);
  dom.window.close();
});

test('an import that fills a field during image processing does not overfill it', async () => {
  const dom = worksheet();
  const { window } = dom;
  const field = window.document.querySelector('#shot-train-before-500');
  const file = new window.File(['image'], 'image.png', { type: 'image/png' });
  const event = new window.Event('paste', { bubbles: true, cancelable: true });
  Object.defineProperty(event, 'clipboardData', { value: { files: [file] } });
  field.querySelector('.ws-drop').dispatchEvent(event);
  importBackup(window, backup(
    { 'q-shot-test-train-1:train-before-500': [{ id: 'existing', cap: '' }] },
    { existing: { type: 'image/png', width: 1, height: 1, data: 'data:image/png;base64,aW1hZ2U=' } }
  ));
  await waitFor(() => window.document.querySelector('#ws-toasts').textContent.includes('inzwischen voll'));
  assert.equal(field.querySelectorAll('.ws-shot-card').length, 1);
  dom.window.close();
});

test('export reports missing images instead of declaring a complete backup', async () => {
  const dom = worksheet({ state: backup({ 'q-shot-test-train-1:train-before-500': [{ id: 'missing', cap: '' }] }).state });
  const doc = dom.window.document;
  doc.querySelector('[data-data="export"]').click();
  await waitFor(() => doc.querySelector('#ws-toasts').textContent.includes('Sicherung fehlgeschlagen'));
  assert.equal(JSON.parse(dom.window.localStorage.getItem(key)).exportedAt, 0);
  dom.window.close();
});

test('import preserves existing answers when image storage fails and accepts complete backups', async () => {
  const fields = { 'q-shot-test-train-1:train-before-500': [{ id: 'image1', cap: '' }] };
  const data = backup(fields, { image1: { type: 'image/png', width: 1, height: 1, data: 'data:image/png;base64,aW1hZ2U=' } });
  const dom = worksheet({ database: false });
  const { window } = dom;
  input(window, window.document.querySelector('#q-architektur input'), 'original');
  importBackup(window, data);
  await waitFor(() => window.document.querySelector('#ws-confirm-dialog').open);
  const confirm = window.document.querySelector('#ws-confirm-dialog');
  confirm.returnValue = 'ok';
  confirm.close();
  await waitFor(() => window.document.querySelector('#ws-toasts').textContent.includes('nicht vollständig geladen'));
  assert.equal(window.document.querySelector('#q-architektur input').value, 'original');
  dom.window.close();

  const valid = worksheet();
  importBackup(valid.window, data);
  await waitFor(() => valid.window.document.querySelector('#ws-toasts').textContent.includes('Sicherung geladen'));
  assert.equal(valid.window.document.querySelectorAll('#shot-train-before-500 .ws-shot-card').length, 1);
  assert.equal(Object.keys(JSON.parse(valid.window.localStorage.getItem(key)).f).length, 1);
  valid.window.close();
});

test('import rejects a backup missing a referenced image without replacing a name-only profile', async () => {
  const dom = worksheet();
  const { window } = dom;
  const name = window.document.querySelector('[data-profile="name"]');
  input(window, name, 'Test');
  const payload = backup({ 'q-shot-test-train-1:train-before-500': [{ id: 'missing', cap: '' }] });
  importBackup(window, payload);
  await waitFor(() => window.document.querySelector('#ws-confirm-dialog').open);
  const confirm = window.document.querySelector('#ws-confirm-dialog');
  confirm.returnValue = 'ok';
  confirm.close();
  await waitFor(() => window.document.querySelector('#ws-toasts').textContent.includes('nicht vollständig geladen'));
  assert.equal(name.value, 'Test');
  dom.window.close();
});
