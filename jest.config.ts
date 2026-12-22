/**
 * For a detailed explanation regarding each configuration property, visit:
 * https://jestjs.io/docs/configuration
 */

import type { Config } from 'jest';
import { createDefaultEsmPreset } from 'ts-jest';

const presetConfig = createDefaultEsmPreset({});

const config: Config = {
  ...presetConfig,
  testEnvironment: 'node',
  testMatch: [
    '**/tests/**/*.test.ts',
    '**/__tests__/**/*.test.ts',
    '**/?(*.)+(spec|test).ts'
  ],
  moduleNameMapper: {
    "^(\\.{1,2}/.*)\\.js$": "$1",
  },
  testTimeout: 30000,
  collectCoverage: true,
  coverageDirectory: "coverage",
  coverageProvider: "v8",
}

// const config: Config = {
//   collectCoverage: true,
//   coverageDirectory: 'coverage',
//   coverageProvider: 'v8',
//   preset: 'ts-jest/presets/default-esm',
//   testPathIgnorePatterns: ['/node_modules/'],
//   transform: {},
//   moduleNameMapper: {
//     '^(\\.{1,2}/.*)\\.js$': '$1'
//   },
//   testEnvironment: 'node',
// };

export default config;
