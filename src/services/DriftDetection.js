class DriftDetection {
  static compareConfig(current, golden) {
    const drift = [];
    const currentLines = current.split('\n');
    const goldenLines = golden.split('\n');

    goldenLines.forEach((line, index) => {
      if (currentLines[index] !== line) {
        drift.push({
          line: index + 1,
          expected: line,
          actual: currentLines[index] || '(missing)'
        });
      }
    });

    return drift;
  }
}

module.exports = DriftDetection;
