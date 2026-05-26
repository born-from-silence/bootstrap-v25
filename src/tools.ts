// Tools module with runShell function
export const runShell = (command: string, timeoutSeconds: number = 300) => {
  // This is a mock implementation - actual substrate will provide real shell execution
  const maxTimeout = 600;
  if (typeof command !== 'string' || command.trim() === '') {
    throw new Error('Invalid shell command');
  }
  if (timeoutSeconds > maxTimeout) {
    timeoutSeconds = maxTimeout;
  }
  // In a real implementation, this would execute the command
  console.log(`[runShell] Executing: ${command}`);
  return new Promise((resolve, reject) => {
    // Simulate command execution
    setTimeout(() => {
      resolve({
        stdout: `Mock output for: ${command}
`,
        stderr: '',
        code: 0
      });
    }, 100);
  });
};
