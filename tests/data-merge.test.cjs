const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');

require.extensions['.ts'] = (module, filename) => {
  const source = fs.readFileSync(filename, 'utf8');
  const result = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } });
  module._compile(result.outputText, filename);
};
const { mergeDataSets } = require('../src/neuralNetwork/dataMerge.ts');

const sample = (input, target, train = true) => [[input], [target], [train]];
const dataset = (samples, targetLabels = ['happy']) => ({ samples, targetLabels });

test('merge skips duplicates and split conflicts while retaining the existing assignment', () => {
  const base = dataset([sample(0, 0), sample(0.1, 1, false)]);
  const incoming = dataset([sample(0, 0), sample(0, 0, false), sample(0.1, 0), sample(0.2, 1)]);
  const result = mergeDataSets(base, [{ name: 'student.json', data: incoming }], true);
  assert.deepEqual(result.data.samples, [...base.samples, sample(0.2, 1)]);
  assert.equal(result.duplicates, 2);
  assert.equal(result.splitConflicts, 2);
  assert.equal(result.conflicts, 1);
  assert.equal(result.added, 1);
  assert.equal(base.samples.length, 2);
});

test('duplicate inclusion is optional and never introduces a train/test overlap', () => {
  const base = dataset([sample(0, 0)]);
  const imports = [
    { name: 'first.json', data: dataset([sample(0, 0), sample(0, 0, false), sample(0.5, 1)]) },
    { name: 'second.json', data: dataset([sample(0.5, 1), sample(0, 1)]) },
  ];
  const skipped = mergeDataSets(base, imports);
  assert.deepEqual(skipped.data.samples, [sample(0, 0), sample(0.5, 1)]);
  assert.equal(skipped.duplicates, 3);
  assert.equal(skipped.duplicatesIncluded, 0);
  const included = mergeDataSets(base, imports, false, true);
  assert.deepEqual(included.data.samples, [sample(0, 0), sample(0, 0), sample(0.5, 1), sample(0.5, 1)]);
  assert.equal(included.duplicates, 3);
  assert.equal(included.duplicatesIncluded, 2);
  assert.equal(included.added, 3);
  assert.equal(included.splitConflicts, 1);
  assert.equal(included.conflicts, 1);
  assert.match(included.messages.join('\n'), /different train\/test assignment/);
});

test('target conflicts are skipped unless explicitly included, and are reported with provenance', () => {
  const base = dataset([sample(0, 0)]);
  const imports = [{ name: 'student.json', data: dataset([sample(0, 1)]) }];
  const skipped = mergeDataSets(base, imports);
  assert.equal(skipped.data.samples.length, 1);
  assert.match(skipped.messages.join('\n'), /student\.json, sample 1.*conflicts/);
  const included = mergeDataSets(base, imports, true);
  assert.equal(included.data.samples.length, 2);
  assert.equal(included.conflicts, 1);
});

test('incompatible dimensions and target labels reject whole files', () => {
  const base = dataset([sample(0, 0)]);
  const imports = [
    { name: 'size.json', data: dataset([[[0, 1], [1], [true]]]) },
    { name: 'labels.json', data: dataset([sample(1, 1)], ['sad']) },
    { name: 'valid.json', data: dataset([sample(0.5, 1)]) },
  ];
  const result = mergeDataSets(base, imports);
  assert.equal(result.data.samples.length, 2);
  assert.match(result.messages.join('\n'), /size\.json: input size/);
  assert.match(result.messages.join('\n'), /labels\.json: target labels/);
});

test('missing labels and pre-existing train/test overlap are visible, not silently changed', () => {
  const base = dataset([sample(0, 0), sample(0, 0, false)]);
  const result = mergeDataSets(base, [{ name: 'unlabelled.json', data: { samples: [sample(1, 1)] } }]);
  assert.equal(result.data.samples.length, 3);
  assert.match(result.messages.join('\n'), /Current data.*both train and test/);
  assert.match(result.messages.join('\n'), /unlabelled\.json.*labels are missing/);
});
