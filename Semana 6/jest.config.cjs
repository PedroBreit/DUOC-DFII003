/* =========================================
   HORIZONTE VIAJES - SEMANA 6
   CONFIGURACION DE JEST
   ========================================= */

module.exports = {
  testEnvironment: 'jsdom',

  roots: ['<rootDir>/src'],

  testMatch: [
    '**/*.test.js',
    '**/*.test.jsx',
  ],

  setupFilesAfterEnv: [
    '<rootDir>/src/tests/setupTests.js',
  ],

  transform: {
    '^.+\\.[jt]sx?$': [
      'babel-jest',
      {
        presets: [
          [
            '@babel/preset-env',
            {
              targets: {
                node: 'current',
              },
            },
          ],
          [
            '@babel/preset-react',
            {
              runtime: 'automatic',
            },
          ],
        ],

        plugins: [
          require.resolve(
            './src/tests/viteEnvTransform.cjs'
          ),
        ],
      },
    ],
  },

  moduleNameMapper: {
    '\\.(css|scss|sass|less)$':
      '<rootDir>/src/tests/__mocks__/styleMock.cjs',

    '\\.(png|jpg|jpeg|gif|svg|webp|ico)$':
      '<rootDir>/src/tests/__mocks__/fileMock.cjs',
  },

  moduleFileExtensions: [
    'js',
    'jsx',
    'json',
    'cjs',
    'node',
  ],

  clearMocks: true,

  restoreMocks: true,

  verbose: true,

  collectCoverageFrom: [
    'src/components/**/*.{js,jsx}',
    'src/pages/**/*.{js,jsx}',
    'src/services/**/*.{js,jsx}',
    'src/mocks/viajes.js',
    'src/App.jsx',
    '!src/tests/**',
  ],

  coverageDirectory: 'coverage',

  coverageReporters: [
    'text',
    'html',
    'lcov',
  ],
};
