module.exports = {
  testEnvironment: 'jsdom',
  testEnvironmentOptions: { customExportConditions: ['node', 'node-addons'] },
  setupFiles: ['<rootDir>/src/tests/polyfills.cjs'],
  setupFilesAfterEnv: ['<rootDir>/src/tests/setup.js'],
  transform: { '^.+\\.(?:[jt]sx?|mjs|cjs)$': ['babel-jest', { presets: [['@babel/preset-env', { targets: { node: 'current' } }], ['@babel/preset-react', { runtime: 'automatic' }]] }] },
  // MSW and its ESM dependencies must be transformed in Jest.
  transformIgnorePatterns: ['/node_modules/(?!(?:msw|@mswjs|@open-draft|@bundled-es-modules|rettime|until-async|is-node-process|strict-event-emitter|outvariant|headers-polyfill|graphql|cookie|set-cookie-parser|tough-cookie|@exodus)/)'],
  moduleNameMapper: { '\\.(css)$': '<rootDir>/src/tests/styleMock.cjs' },
  collectCoverageFrom: ['src/App.jsx', 'src/components/**/*.{jsx,js}', 'src/services/**/*.{js,jsx}', '!src/main.jsx'],
  coverageDirectory: 'coverage',
  coverageReporters: ['text', 'html', 'lcov'],
  coverageThreshold: { global: { statements: 90, functions: 90, lines: 90 } }
};
