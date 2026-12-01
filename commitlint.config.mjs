export default {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'type-enum': [
      2,
      'always',
      ['ozellik', 'duzeltme', 'basarim', 'belge', 'sinama', 'duzenleme', 'bicim', 'surec', 'temel'],
    ],
    'body-max-line-length': [0],
    'subject-case': [2, 'never', ['sentence-case', 'start-case', 'pascal-case', 'upper-case']],
  },
};
