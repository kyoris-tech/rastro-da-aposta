import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';

/** Configuração base de lint para todos os apps e pacotes do Rastro. */
export default tseslint.config(
  { ignores: ['dist/**', '.next/**', 'src/generated/**', 'next-env.d.ts'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    languageOptions: {
      globals: { ...globals.node },
    },
    rules: {
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
      'no-console': ['warn', { allow: ['warn', 'error'] }],
    },
  },
);
