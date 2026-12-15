import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import playwright from 'eslint-plugin-playwright';

export default tseslint.config(
  { ignores: ['node_modules/', 'test-results/', 'playwright-report/'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    ...playwright.configs['flat/recommended'],
    files: ['tests/**/*.ts'],
    rules: {
      ...playwright.configs['flat/recommended'].rules,
      // Page objects hold the assertions, named expect*.
      'playwright/expect-expect': ['warn', { assertFunctionNames: ['expect'] }],
    },
  },
  {
    rules: {
      // A name has to say what it holds: `(response) => response.url()`, not `(r) => r.url()`.
      'id-length': ['error', { min: 2, exceptions: ['i', 'j', 'k', 'a', 'b', '_'] }],
      'no-nested-ternary': 'error',
    },
  },
);
