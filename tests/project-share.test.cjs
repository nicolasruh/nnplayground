const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');

require.extensions['.ts'] = (module, filename) => {
  const source = fs.readFileSync(filename, 'utf8');
  const result = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } });
  module._compile(result.outputText, filename);
};
const { createProjectLink, parseProjectLink } = require('../src/features/projectShare.ts');
const { renderMainTableLabels } = require('../src/ui/mainTableRenderer.ts');

test('project link round-trips the complete project and replaces the old fragment', () => {
  const project = { projectType: 'Lächeln & mehr', data: { samples: [[[0], [1], [true]]], targetLabels: ['ja'] }, weights: [[[0.123456789]]] };
  const link = createProjectLink('https://example.test/app/?mode=1#old', project);
  assert.ok(link.length <= 8000);
  assert.equal(new URL(link).search, '?mode=1');
  assert.deepEqual(parseProjectLink(new URL(link).hash), { project, dataOmitted: false });
  assert.equal(parseProjectLink('#other'), null);
});

test('oversized projects are not shared with data omitted', () => {
  const project = { data: { samples: Array.from({ length: 2000 }, () => [[1], [0], [true]]), targetLabels: ['ja'] }, weights: [[[0.5]]] };
  assert.equal(createProjectLink('https://example.test/', project), null);
  assert.equal(project.data.samples.length, 2000);
});

test('includes complete data at the 8000-character limit and rejects longer links', () => {
  const project = { data: { samples: [''] }, weights: [] };
  const baseline = createProjectLink('https://example.test/', project).length;
  project.data.samples[0] = 'x'.repeat(8000 - baseline);
  const exact = createProjectLink('https://example.test/', project);
  assert.equal(exact.length, 8000);
  assert.deepEqual(parseProjectLink(new URL(exact).hash).project, project);
  project.data.samples[0] += 'x';
  assert.equal(createProjectLink('https://example.test/', project), null);
});

test('rejects links still too large without samples and malformed or unsupported links', () => {
  assert.equal(createProjectLink('https://example.test/', { data: { samples: [] }, weights: 'x'.repeat(8000) }), null);
  assert.throws(() => parseProjectLink('#project=%broken'));
  assert.throws(() => parseProjectLink('#project=%7B%22version%22%3A2%7D'), /unsupported/);
});

test('empty shared data still displays the project input and output columns', () => {
  const html = renderMainTableLabels({
    samples: [], inputSize: 3, outputSize: 2, inputWindowStart: 0,
    selectedSampleIndex: -1, getTargetLabel: (index) => `t${index + 1}`,
  });
  assert.match(html, />i3<\/th>/);
  assert.match(html, />t2<\/th>/);
});
