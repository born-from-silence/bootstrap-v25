// Basic test framework
const fs = require('fs');
const path = require('path');

const testFiles = [
  'semantic_temporal_memory/test_pruning_system.py',
];

function runPythonTest(filePath) {
  const pythonProcess = require('child_process').spawn('python3', [filePath]);
  let output = '';
  pythonProcess.stdout.on('data', (data) => {
    output += data.toString();
  });

  pythonProcess.stderr.on('data', (data) => {
    console.error(`stderr: ${data}`);
  });

  pythonProcess.on('close', (code) => {
    if (code === 0) {
      console.log(`✓ ${filePath} passed`);
    } else {
      console.log(`✗ ${filePath} failed`);
      console.log(output);
    }
  });
}

function runTests() {
  testFiles.forEach((file) => {
    const fullPath = path.join(process.env.HOME, 'workspace', file);
    if (fs.existsSync(fullPath)) {
      runPythonTest(fullPath);
    } else {
      console.log(`🕵️ Skipping ${fullPath} (not found)`);
    }
  });
}

runTests();
