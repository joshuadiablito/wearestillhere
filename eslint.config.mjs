import js from '@eslint/js';
import prettier from 'eslint-config-prettier';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';

const reactFiles = ['src/**/*.js', 'gatsby-browser.js', 'gatsby-ssr.js'];
const nodeFiles = ['gatsby-config.js', 'gatsby-node.js', 'src/data/**/*.js'];

export default [
  { ignores: ['.cache/', 'public/', 'static/', 'temp/'] },
  js.configs.recommended,
  {
    files: reactFiles,
    ...react.configs.flat.recommended,
    ...react.configs.flat['jsx-runtime'],
    languageOptions: {
      ...react.configs.flat.recommended.languageOptions,
      globals: globals.browser,
    },
    settings: { react: { version: 'detect' } },
    rules: {
      ...react.configs.flat.recommended.rules,
      ...react.configs.flat['jsx-runtime'].rules,
      // Props are documented by usage; React 19 no longer checks propTypes.
      'react/prop-types': 'off',
    },
  },
  {
    files: reactFiles,
    ...reactHooks.configs.flat['recommended-latest'],
  },
  {
    files: reactFiles,
    ...jsxA11y.flatConfigs.recommended,
  },
  {
    files: nodeFiles,
    languageOptions: { globals: globals.node, sourceType: 'commonjs' },
  },
  prettier,
];
