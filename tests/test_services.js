const DriftDetection = require('../src/services/DriftDetection');
const assert = require('assert');

function testDrift() {
  console.log('Testing DriftDetection...');
  const current = 'line1\nline2';
  const golden = 'line1\nline3';
  const drift = DriftDetection.compareConfig(current, golden);
  assert.strictEqual(drift.length, 1);
  assert.strictEqual(drift[0].line, 2);
  assert.strictEqual(drift[0].expected, 'line3');
  assert.strictEqual(drift[0].actual, 'line2');
  console.log('DriftDetection test passed!');
}

try {
  testDrift();
} catch (err) {
  console.error('Test failed:', err);
  process.exit(1);
}
