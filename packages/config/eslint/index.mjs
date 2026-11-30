import js from '@eslint/js';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';
import tseslint from 'typescript-eslint';

const ignoredPaths = [
  '**/dist/**',
  '**/coverage/**',
  '**/storybook-static/**',
  '**/node_modules/**',
  '**/playwright-report/**',
  '**/test-results/**',
  '.site/**',
  '.cache/**',
];

const layerBoundaries = [
  { layer: 'shared', forbidden: ['entities', 'features', 'pages', 'app'] },
  { layer: 'entities', forbidden: ['features', 'pages', 'app'] },
  { layer: 'features', forbidden: ['pages', 'app'] },
  { layer: 'pages', forbidden: ['app'] },
].map(({ layer, forbidden }) => ({
  files: [`apps/*/src/${layer}/**/*.{ts,tsx}`],
  rules: {
    'no-restricted-imports': [
      'error',
      {
        patterns: forbidden.map((target) => ({
          group: [`@/${target}`, `@/${target}/*`],
          message: `${layer} layer cannot depend on ${target}`,
        })),
      },
    ],
  },
}));

export default tseslint.config(
  { ignores: ignoredPaths },
  js.configs.recommended,
  ...tseslint.configs.strict,
  {
    rules: {
      'no-console': 'error',
      'no-warning-comments': 'error',
      'no-inline-comments': 'error',
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/ban-ts-comment': [
        'error',
        { 'ts-ignore': true, 'ts-expect-error': true, 'ts-nocheck': true },
      ],
      '@typescript-eslint/consistent-type-imports': 'error',
    },
  },
  {
    files: ['**/*.{ts,tsx}'],
    languageOptions: { globals: globals.browser },
  },
  {
    files: ['**/*.{js,mjs}', '**/*.config.ts'],
    languageOptions: { globals: { ...globals.node, ...globals.browser } },
  },
  {
    files: ['**/*.tsx'],
    ...jsxA11y.flatConfigs.recommended,
    rules: {
      ...jsxA11y.flatConfigs.recommended.rules,
      'jsx-a11y/no-noninteractive-tabindex': ['error', { roles: ['tabpanel', 'region'] }],
    },
  },
  {
    files: ['**/*.{ts,tsx}'],
    plugins: { 'react-hooks': reactHooks },
    rules: {
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'error',
    },
  },
  ...layerBoundaries,
);
