const js = require('@eslint/js');
const tseslint = require('typescript-eslint');
const react = require('eslint-plugin-react');
const hooks = require('eslint-plugin-react-hooks');
const globals = require('globals');

module.exports = tseslint.config(
    { ignores: ['node_modules/**', 'dist/**', 'src/generated/**'] },
    js.configs.recommended,
    ...tseslint.configs.recommended,
    {
        files: ['**/*.{js,cjs,ts,tsx}'],
        languageOptions: { globals: globals.node },
    },
    {
        files: ['src/**/*.{ts,tsx}'],
        languageOptions: { globals: globals.browser },
        plugins: { react, 'react-hooks': hooks },
        settings: { react: { version: 'detect' } },
        rules: {
            ...react.configs.recommended.rules,
            ...hooks.configs.recommended.rules,
            'react/prop-types': 'off',
        },
    },
    {
        files: ['**/*.{js,cjs}'],
        rules: { '@typescript-eslint/no-require-imports': 'off' },
    },
);
