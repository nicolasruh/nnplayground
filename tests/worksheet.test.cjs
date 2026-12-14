const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { JSDOM } = require('jsdom');
const { IDBFactory } = require('fake-indexeddb');

const html = fs.readFileSync('worksheets/ab_smileys/index.html', 'utf8');
const script = fs.readFileSync('worksheets/shared/worksheet.js', 'utf8');
const key = 'nnpws:smileys:v1';

function worksheet({ state, database = true, markup = html, directory = 'ab_smileys', storageKey = key } = {}) {
  const dom = new JSDOM(markup, { url: `http://example.test/worksheets/${directory}/`, runScripts: 'outside-only', pretendToBeVisual: true });
  const { window } = dom;
  if (state) window.localStorage.setItem(storageKey, JSON.stringify(state));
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

test('worksheet glossary distinguishes bias nodes from model bias', () => {
  for (const name of ['ab_smileys', 'ab_perceptron']) {
    const markup = fs.readFileSync(`worksheets/${name}/index.html`, 'utf8');
    const dom = new JSDOM(markup);
    const entry = JSON.parse(dom.window.document.querySelector('#ws-glossary').textContent).bias;
    assert.equal(entry.label, 'Bias-Knoten');
    assert.match(entry.short, /festen Wert 1/);
    assert.match(entry.excerpt, /nicht mit.*Bias/);
    assert.doesNotMatch(dom.window.document.body.textContent, /Bias-Knoten-Neuron/);
    dom.window.close();
  }
});

test('worksheet names are consistent without changing saved-data IDs', () => {
  for (const [directory, name, id] of [
    ['ab_smileys', 'AB1_smileys', 'smileys'],
    ['ab_perceptron', 'AB2_perceptron', 'perceptron-weights'],
  ]) {
    const markup = fs.readFileSync(`worksheets/${directory}/index.html`, 'utf8');
    const dom = new JSDOM(markup);
    assert.equal(dom.window.document.querySelector('.ws-top-title strong').textContent, name);
    assert.equal(dom.window.document.body.dataset.wsId, id);
    assert.ok(dom.window.document.title.startsWith(`${name} · `));
    dom.window.close();
  }
});

test('revised worksheets allocate 90 minutes to core work and retain the intended optional chapters', async () => {
  const perceptron = (await import('../worksheets/ab_perceptron/content.mjs')).default;
  const training = (await import('../worksheets/ab_training/content.mjs')).default;
  for (const sheet of [perceptron, training]) {
    const core = sheet.chapters.filter((chapter) => !chapter.optional);
    assert.equal(core.reduce((sum, chapter) => sum + Number.parseInt(chapter.time, 10), 0), 90);
  }
  assert.notEqual(perceptron.chapters.find((chapter) => chapter.id === 'kap-xor').optional, true);
  assert.notEqual(perceptron.chapters.find((chapter) => chapter.id === 'kap-xor-hidden').optional, true);
  assert.equal(perceptron.chapters.find((chapter) => chapter.id === 'kap-xor-geometrie').optional, true);
  assert.equal(perceptron.chapters.find((chapter) => chapter.id === 'kap-logische-funktionen').optional, true);
  assert.equal(training.chapters.find((chapter) => chapter.id === 'kap-smileys').optional, true);
  assert.notEqual(training.chapters.find((chapter) => chapter.id === 'kap-gradient').optional, true);
});

test('new worksheets save answers and show their model solutions independently', async () => {
  for (const [directory, id, questionId] of [
    ['ab_training', 'training', 'q-ausgangswerte'],
    ['ab_perceptron', 'perceptron-weights', 'q-xor-zwischenwerte'],
  ]) {
    const markup = fs.readFileSync(`worksheets/${directory}/index.html`, 'utf8');
    const storageKey = `nnpws:${id}:v1`;
    const dom = worksheet({ markup, directory, storageKey });
    const { window } = dom;
    const question = window.document.getElementById(questionId);
    const solutionButton = question.querySelector('[data-act="solution"]');
    assert.equal(window.document.body.dataset.wsId, id);
    assert.equal(solutionButton.disabled, true);
    input(window, question.querySelector('.ws-cell'), '0.5');
    assert.equal(solutionButton.disabled, false);
    solutionButton.click();
    assert.equal(question.querySelector('[data-solution]').hidden, false);
    question.querySelector('.ws-sc[data-sc="yes"]').click();
    await waitFor(() => window.localStorage.getItem(storageKey) !== null);
    const saved = JSON.parse(window.localStorage.getItem(storageKey));
    const reloaded = worksheet({ markup, directory, storageKey, state: saved });
    assert.equal(reloaded.window.document.getElementById(questionId).querySelector('.ws-cell').value, '0.5');
    assert.equal(reloaded.window.document.getElementById(questionId).querySelector('.ws-rating').textContent, 'Einschätzung: ja');
    reloaded.window.close();
    dom.window.close();
  }
});

test('AB3 preserves exact multiline weight JSON for restoring a training run', async () => {
  const markup = fs.readFileSync('worksheets/ab_training/index.html', 'utf8');
  const storageKey = 'nnpws:training:v1';
  const options = { markup, directory: 'ab_training', storageKey };
  const dom = worksheet(options);
  const json = '[\n  [[0.123456789012345, -0.75, 0.000031]]\n]';
  input(dom.window, dom.window.document.querySelector('#q-weights-sichern textarea'), json);
  await waitFor(() => dom.window.localStorage.getItem(storageKey) !== null);
  const saved = JSON.parse(dom.window.localStorage.getItem(storageKey));
  const reloaded = worksheet({ ...options, state: saved });
  assert.equal(reloaded.window.document.querySelector('#q-weights-sichern textarea').value, json);
  reloaded.window.close();
  dom.window.close();
});

test('AB2 keeps both XOR experiment tables independently and renders the example solution table', async () => {
  const markup = fs.readFileSync('worksheets/ab_perceptron/index.html', 'utf8');
  const storageKey = 'nnpws:perceptron-weights:v1';
  const options = { markup, directory: 'ab_perceptron', storageKey };
  const dom = worksheet(options);
  const { window } = dom;
  const tables = window.document.querySelectorAll('#q-xor-versuche .ws-grid');
  assert.equal(tables.length, 2);
  input(window, tables[0].querySelector('.ws-cell'), '0.17');
  input(window, tables[1].querySelector('.ws-cell'), '0.29');
  await waitFor(() => window.localStorage.getItem(storageKey) !== null);
  const saved = JSON.parse(window.localStorage.getItem(storageKey));
  const reloaded = worksheet({ ...options, state: saved });
  const restored = reloaded.window.document.querySelectorAll('#q-xor-versuche .ws-grid');
  assert.deepEqual(Array.from(restored, (table) => table.querySelector('.ws-cell').value), ['0.17', '0.29']);
  assert.equal(reloaded.window.document.querySelectorAll('#q-xor-zwischenwerte [data-solution] table tbody tr').length, 4);
  reloaded.window.close();
  dom.window.close();
});

test('AB2_perceptron opens its sigmoid graph in place and follows pointer and keyboard input', () => {
  const content = fs.readFileSync('worksheets/ab_perceptron/index.html', 'utf8');
  const dom = new JSDOM(content, { url: 'http://example.test/worksheets/ab_perceptron/', runScripts: 'outside-only' });
  const { window } = dom;
  const doc = window.document;
  const dialog = doc.querySelector('#ws-sigmoid-dialog');
  dialog.showModal = () => { dialog.open = true; };
  dialog.close = () => { dialog.open = false; };
  window.eval(fs.readFileSync('dist/sigmoid-worksheet.js', 'utf8'));

  assert.equal(doc.querySelectorAll('#t-sigmoid [data-ws-tool="sigmoid"]').length, 0);
  const buttons = doc.querySelectorAll('[data-ws-tool="sigmoid"]');
  assert.equal(buttons.length, 6);
  buttons[2].click();
  assert.equal(dialog.open, true);
  const graph = doc.querySelector('#ws-sigmoid-graph');
  graph.getBoundingClientRect = () => ({ left: 0, width: 560 });
  graph.dispatchEvent(new window.MouseEvent('pointermove', { clientX: 220 }));
  assert.equal(doc.querySelector('#ws-sigmoid-z').value, '-2');
  assert.equal(doc.querySelector('#ws-sigmoid-point').getAttribute('cx'), '220');
  assert.ok(Math.abs(Number(doc.querySelector('#ws-sigmoid-point').getAttribute('cy')) - 231.39) < 0.02);
  assert.match(doc.querySelector('#ws-sigmoid-guides').getAttribute('d'), /H60$/);
  const slider = doc.querySelector('#ws-sigmoid-z');
  slider.value = '2';
  slider.dispatchEvent(new window.Event('input'));
  assert.equal(doc.querySelector('#ws-sigmoid-point').getAttribute('cx'), '380');
  assert.equal(doc.querySelector('#ws-sigmoid-z-value').value, '2.0');
  assert.equal(slider.getAttribute('aria-valuetext'), 'z 2.0, output ungefähr 0.9');
  assert.equal(dialog.querySelector('#sigmoid-result'), null);
  dom.window.close();
});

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
