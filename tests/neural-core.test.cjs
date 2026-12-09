const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');

require.extensions['.ts'] = (module, filename) => {
  const source = fs.readFileSync(filename, 'utf8');
  const result = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } });
  module._compile(result.outputText, filename);
};
const { NeuralCore } = require('../src/neuralNetwork/NeuralCore.ts');

test('cost is unavailable without training samples and is the average loss otherwise', () => {
  const core = new NeuralCore(1, [], 1);
  core.setWeights([[[0, 0]]]);
  core.addTrainingSet([0], [1], false);
  assert.equal(core.getCost(), null);
  core.addTrainingSet([0], [1], true);
  core.addTrainingSet([1], [0], true);
  assert.equal(core.getCost(), 0.125);
});
