/** @type {import('jest').Config} */
module.exports = {
  preset: 'jest-expo',
  setupFiles: ['<rootDir>/jest.setup.js'],
  // senza <rootDir>: su Windows, in un worktree sotto `.claude`, il punto del percorso rompe il glob e jest non trova test
  testMatch: ['**/src/**/*.test.ts', '**/src/**/*.test.tsx'],
  // le copie nei worktree hanno già i loro test
  testPathIgnorePatterns: ['/node_modules/', '<rootDir>/\\.claude/'],
  modulePathIgnorePatterns: ['<rootDir>/\\.claude/'],
  moduleNameMapper: { '^@/(.*)$': '<rootDir>/src/$1' },
};
