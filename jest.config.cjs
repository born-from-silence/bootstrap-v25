module.exports = {
  transform: {
    '.*': 'ts-jest',
  },
  moduleFileExtensions: ['ts', 'tsx', 'js', 'json'],
  collectCoverageFrom: ['**/*.{ts,tsx}'],
  setupFilesAfterEnv: ['<rootDir>/src/test/setup.ts'],
  module: {
    packageJsonModuleResolver: 'node',
    alias: {
      '^': '.',
    },
  },
};
