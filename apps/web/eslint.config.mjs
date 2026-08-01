import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import nextPlugin from '@next/eslint-plugin-next';
import reactHooks from 'eslint-plugin-react-hooks';

/**
 * ESLint flat config for @aether/web
 *
 * Uses @next/eslint-plugin-next directly (not via FlatCompat + eslint-config-next)
 * to avoid the circular JSON structure issue with ESLint 9 flat config.
 */
const eslintConfig = tseslint.config(
  {
    ignores: ['.next/**', 'node_modules/**', '.turbo/**', 'next-env.d.ts'],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    // Next.js plugin rules
    plugins: {
      '@next/next': nextPlugin,
    },
    rules: {
      ...nextPlugin.configs.recommended.rules,
      ...nextPlugin.configs['core-web-vitals'].rules,
    },
  },
  {
    // React hooks plugin
    plugins: {
      'react-hooks': reactHooks,
    },
    rules: {
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'error',
    },
  },
  {
    // Project-specific rules — strict
    rules: {
      // No unused vars — allow _-prefixed for intentional discards
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^_', caughtErrorsIgnorePattern: '^_' }],
      // No any — must use unknown and narrow
      '@typescript-eslint/no-explicit-any': 'error',
      // No require — use ESM imports
      '@typescript-eslint/no-require-imports': 'error',
      // No empty function bodies — must have a comment
      '@typescript-eslint/no-empty-function': ['error', { allow: ['arrowFunctions'] }],
      // Enforce consistent type imports
      '@typescript-eslint/consistent-type-imports': [
        'error',
        { prefer: 'type-imports', fixStyle: 'inline-type-imports' },
      ],
      // No console in production code
      'no-console': ['error', { allow: ['warn', 'error'] }],
    },
  }
);

export default eslintConfig;
