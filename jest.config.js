module.exports = {
    preset: 'ts-jest',
    testEnvironment: 'node',
    moduleNameMapper: {
        // Source imports use .js extensions for Node ESM; map them back to the .ts files.
        '^(\\.{1,2}/.*)\\.js$': '$1',
    },
    verbose: true,
    collectCoverage: true,
    coverageThreshold: {
        global: {
            branches: 100,
            functions: 100,
            lines: 100,
            statements: 100,
        }
    }
};
