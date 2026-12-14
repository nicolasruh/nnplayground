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

test('AB2_perceptron example weight sets implement NOT B, AND, OR and XOR', () => {
  const inputs = [[0, 0], [0, 1], [1, 0], [1, 1]];
  const examples = [
    { hidden: [], weights: [[[0, -4, 2]]], expected: [1, 0, 1, 0] },
    { hidden: [], weights: [[[4, 4, -6]]], expected: [0, 0, 0, 1] },
    { hidden: [], weights: [[[4, 4, -2]]], expected: [0, 1, 1, 1] },
    { hidden: [2], weights: [[[6, 6, -3], [-6, -6, 9]], [[6, 6, -9]]], expected: [0, 1, 1, 0] },
  ];
  for (const { hidden, weights, expected } of examples) {
    const core = new NeuralCore(2, hidden, 1);
    core.setWeights(weights);
    assert.deepEqual(inputs.map((input) => Number(core.evaluate(input)[0] >= 0.5)), expected);
  }
});

test('AB3_training weight changes affect both the trained and other samples', () => {
  const core = new NeuralCore(2, [], 1);
  core.setRate(0.3);
  core.setMomentum(0);
  core.setWeights([[[0, 0, 0]]]);
  core.trainOnSample([1, 1], [1]);
  const weights = core.getWeights()[0][0];
  for (const weight of weights) assert.ok(Math.abs(weight - 0.0375) < 1e-10);
  assert.ok(Math.abs(core.evaluate([1, 1])[0] - 0.528095) < 1e-5);
  assert.ok(Math.abs(core.evaluate([0, 0])[0] - 0.509374) < 1e-5);
  for (let i = 0; i < 19; i++) core.trainOnSample([1, 1], [1]);
  const before = core.getWeights()[0][0];
  const previousOutput = core.evaluate([1, 1])[0];
  core.trainOnSample([0, 0], [0]);
  const after = core.getWeights()[0][0];
  assert.equal(after[0], before[0]);
  assert.equal(after[1], before[1]);
  assert.ok(after[2] < before[2]);
  assert.ok(core.evaluate([1, 1])[0] < previousOutput);
});

test('AB4_hiddenlayers XOR fallback yields the documented intermediate activations', () => {
  const core = new NeuralCore(2, [2], 1);
  core.setWeights([[[6, 6, -3], [-6, -6, 9]], [[6, 6, -9]]]);
  const cases = [
    { input: [0, 0], expected: [0.05, 1.00, 0.06] },
    { input: [0, 1], expected: [0.95, 0.95, 0.92] },
    { input: [1, 0], expected: [0.95, 0.95, 0.92] },
    { input: [1, 1], expected: [1.00, 0.05, 0.06] },
  ];
  for (const { input, expected } of cases) {
    const result = core.evaluateWithActivations(input);
    const values = [...result.hiddenLayers[0], result.output[0]];
    values.forEach((value, i) => assert.ok(Math.abs(value - expected[i]) < 0.005));
  }
});
