import next from 'eslint-config-next';
import prettier from 'eslint-plugin-prettier';

export default [
  ...next,
  {
    plugins: {
      prettier,
    },
    rules: {
      'prettier/prettier': 'error',
      'no-unused-vars': 'warn',
      'no-console': 'warn',
    },
  },
];
