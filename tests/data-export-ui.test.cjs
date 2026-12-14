const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { JSDOM } = require('jsdom');

async function app() {
  const dom = new JSDOM(fs.readFileSync('index.html', 'utf8'), {
    url: 'http://example.test/', runScripts: 'outside-only', pretendToBeVisual: true,
  });
  const { window } = dom;
  const doc = window.document;
  window.HTMLCanvasElement.prototype.getContext = function () {
    return new Proxy({ canvas: this, measureText: () => ({ width: 10 }) }, {
      get: (target, key) => key in target ? target[key] : () => {},
      set: (target, key, value) => { target[key] = value; return true; },
    });
  };
  const clipboard = { text: '' };
  Object.defineProperty(window.navigator, 'clipboard', {
    value: { writeText: async (text) => { clipboard.text = text; } },
  });
  window.eval(fs.readFileSync('dist/main.js', 'utf8'));
  await new Promise((resolve) => window.addEventListener('load', resolve, { once: true }));
  for (let i = 0; i < 100 && !doc.querySelector('#weights-preview').value; i++) {
    await new Promise((resolve) => setTimeout(resolve, 10));
  }
  assert.ok(doc.querySelector('#weights-preview').value);
  return { dom, window, doc, clipboard };
}

test('sigmoid explorer updates the graph and output by slider and graph click', async () => {
  const { dom, window, doc } = await app();
  const dialog = doc.querySelector('#sigmoid-dialog');
  dialog.showModal = () => { dialog.open = true; };
  dialog.close = () => { dialog.open = false; };
  doc.querySelector('#sigmoid-open').click();
  assert.equal(dialog.open, true);
  const slider = doc.querySelector('#sigmoid-z');
  const result = doc.querySelector('#sigmoid-result');
  slider.value = '-2';
  slider.dispatchEvent(new window.Event('input'));
  assert.equal(result.textContent, 'sigmoid(-2.0) = 0.119');
  const graph = doc.querySelector('#sigmoid-graph');
  graph.getBoundingClientRect = () => ({ left: 0, width: 560 });
  graph.dispatchEvent(new window.MouseEvent('click', { clientX: 380 }));
  assert.equal(slider.value, '2');
  assert.equal(result.textContent, 'sigmoid(2.0) = 0.881');
  assert.equal(doc.querySelector('#sigmoid-point').getAttribute('cx'), '380');
  graph.dispatchEvent(new window.MouseEvent('pointermove', { clientX: 220 }));
  assert.equal(slider.value, '-2');
  assert.equal(result.textContent, 'sigmoid(-2.0) = 0.119');
  doc.querySelector('#sigmoid-close').click();
  assert.equal(dialog.open, false);
  dom.window.close();
});

test('sample selection greys exclusions but copies only selected samples', async () => {
  const { dom, window, doc, clipboard } = await app();
  window.openSaveDataOverlay();
  const toggle = doc.querySelector('#data-select-specific');
  const panel = doc.querySelector('#data-selection-panel');
  const output = doc.querySelector('#data-save-output');
  assert.equal(panel.hidden, true);
  assert.equal(JSON.parse(output.value).samples.length, 4);
  toggle.click();
  const second = doc.querySelectorAll('#data-save-samples input')[1];
  second.click();
  assert.equal(doc.querySelectorAll('#data-save-preview .excluded-sample').length, 1);
  assert.equal(JSON.parse(output.value).samples.length, 3);
  window.copyDataToClipboard();
  await new Promise((resolve) => setTimeout(resolve, 0));
  assert.equal(JSON.parse(clipboard.text).samples.length, 3);
  toggle.click();
  assert.equal(panel.hidden, true);
  assert.equal(JSON.parse(output.value).samples.length, 4);
  assert.equal(doc.querySelectorAll('#data-save-preview .excluded-sample').length, 0);
  dom.window.close();
});

test('share button follows the size of the complete current project', async () => {
  const { dom, window, doc } = await app();
  const button = doc.querySelector('#share-project-btn');
  assert.equal(button.hidden, false);
  window.openLoadProjectOverlay();
  const editor = doc.querySelector('#project-editor-input');
  const project = JSON.parse(editor.value);
  project.data.samples = Array.from({ length: 250 }, () => [[0.2, 0.1, 0.7], [1, 0], [true]]);
  editor.value = JSON.stringify(project);
  window.applyProjectFromEditor();
  for (let i = 0; i < 100 && doc.querySelector('#project-editor-overlay').style.display !== 'none'; i++) {
    await new Promise((resolve) => setTimeout(resolve, 10));
  }
  assert.equal(doc.querySelector('#project-editor-overlay').style.display, 'none');
  assert.equal(button.hidden, true);
  window.openTrainingDataEditor();
  doc.querySelector('#training-set-input').value = JSON.stringify({
    samples: [[[0.2, 0.1, 0.7], [1, 0], [true]]], targetLabels: ['t1', 't2'],
  });
  window.applyTrainingDataFromEditor();
  assert.equal(button.hidden, false);
  dom.window.close();
});

test('combine preview recalculates duplicate inclusion without allowing train/test overlap', async () => {
  const { dom, window, doc } = await app();
  window.openCombineDataOverlay();
  const include = doc.querySelector('#data-combine-include-duplicates');
  const preview = doc.querySelector('#data-combine-output');
  const input = doc.querySelector('#data-combine-file-input');
  const duplicate = [[0.2, 0.1, 0.7], [1, 0], [true]];
  const otherSplit = [[0.2, 0.1, 0.7], [1, 0], [false]];
  const payload = JSON.stringify({ samples: [duplicate, otherSplit], targetLabels: ['t1', 't2'] });
  Object.defineProperty(input, 'files', { configurable: true, value: [{ name: 'data.json', text: async () => payload }] });
  input.dispatchEvent(new window.Event('change', { bubbles: true }));
  for (let i = 0; i < 100 && input.disabled; i++) {
    await new Promise((resolve) => setTimeout(resolve, 10));
  }
  assert.equal(include.checked, false);
  assert.equal(JSON.parse(preview.value).samples.length, 4);
  include.click();
  assert.equal(JSON.parse(preview.value).samples.length, 5);
  assert.match(doc.querySelector('#data-combine-info').textContent, /2 duplicates \(1 included, 1 skipped\).*1 train\/test conflicts/);
  include.click();
  assert.equal(JSON.parse(preview.value).samples.length, 4);
  window.closeCombineDataOverlay();
  window.openCombineDataOverlay();
  assert.equal(include.checked, false);
  assert.equal(JSON.parse(preview.value).samples.length, 4);
  dom.window.close();
});

test('help tooltips follow the information language, including JSON save dialogs', async () => {
  const { dom, window, doc } = await app();
  const infoScript = [...doc.querySelectorAll('script')].find((script) => script.textContent.includes("const accordion = document.querySelector('.info-accordion')"));
  assert.ok(infoScript);
  window.eval(infoScript.textContent);

  const tooltip = doc.querySelector('.interface-help-tooltip');
  const triggers = [
    'project-selector-help-btn', 'architecture-help-btn', 'weights-help-btn',
    'data-help-btn', 'training-help-btn', 'testing-help-btn', 'visualisation-help-btn',
    'project-json-help-btn', 'weights-json-help-btn', 'data-json-help-btn',
    'project-save-json-help-btn', 'weights-save-json-help-btn', 'data-save-json-help-btn',
  ];
  const show = (id) => {
    doc.getElementById(id).dispatchEvent(new window.MouseEvent('mouseenter'));
    assert.equal(tooltip.style.display, 'block');
    return tooltip.textContent.trim();
  };
  const english = triggers.map(show);
  assert.match(english[7], /JSON is plain text/);
  doc.querySelector('[data-info-language="de"]').click();
  assert.equal(tooltip.style.display, 'none');
  const german = triggers.map(show);
  assert.match(german[7], /JSON ist einfacher Text/);
  for (let i = 0; i < triggers.length; i++) {
    assert.notEqual(german[i], english[i], triggers[i]);
  }
  doc.querySelector('[data-info-language="en"]').click();
  assert.equal(show('weights-save-json-help-btn'), english[11]);
  dom.window.close();
});
