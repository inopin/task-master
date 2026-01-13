// .eslintrc.js
module.exports = {
    env: {
        browser: true,
        es2021: true,
        node: true,
    },
    extends: [
        'eslint:recommended',
        'plugin:react/recommended',
        'plugin:react/jsx-runtime', // для React 17+
        'prettier',
    ],
    parserOptions: {
        ecmaFeatures: {
            jsx: true,
        },
        ecmaVersion: 'latest',
        sourceType: 'module',
    },
    plugins: ['html'],
    settings: {
        'html/html-extensions': ['.html'],
    },
    rules: {
        // ваши правила
    },
    settings: {
        react: {
            version: 'detect',
        },
    },
}
