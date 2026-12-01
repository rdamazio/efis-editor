// @ts-check
const { defineConfig, globalIgnores } = require('eslint/config');
const globals = require('globals');

const depend = require('eslint-plugin-depend');
const css = require('@eslint/css');
const eslint = require('@eslint/js');
const angular = require('angular-eslint');
const vitest = require('@vitest/eslint-plugin');
const jest = require('eslint-plugin-jest');
const nosecrets = require('eslint-plugin-no-secrets');
const prettierRecommended = require('eslint-plugin-prettier/recommended');
// TODO: Re-enable once https://github.com/eslint-community/eslint-plugin-promise/issues/616 is fixed.
// const promise = require('eslint-plugin-promise');
const rxjsX = require('eslint-plugin-rxjs-x').default || require('eslint-plugin-rxjs-x');
const testing = require('eslint-plugin-testing-library');
const tseslint = require('typescript-eslint');

module.exports = defineConfig(
  // Global options that apply to all sections.
  globalIgnores(['.angular/', '.jj/', 'coverage/', 'dist/', 'docs/', 'gen/', 'server.ts']),
  {
    linterOptions: {
      reportUnusedDisableDirectives: 'error',
    },
  },

  // TypeScript rules.
  {
    files: ['**/*.ts'],
    ignores: ['src/environments/dev-keys.ts', 'src/environments/environment.prod.ts'],
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        projectService: {
          allowDefaultProject: ['*.js'],
        },
      },
      globals: {
        ...globals.browser,
        ...globals.node,
        ...globals.vitest,
      },
    },
    extends: [
      eslint.configs.recommended,
      ...tseslint.configs.strictTypeChecked,
      ...tseslint.configs.stylisticTypeChecked,
      ...angular.configs.tsAll,
      ...[vitest.configs.recommended],
      prettierRecommended,
      depend.configs['flat/recommended'],
      // promise.configs['flat/recommended'],
      rxjsX.configs.strict,
    ],
    plugins: {
      jest: jest,
      'no-secrets': nosecrets,
    },
    processor: angular.processInlineTemplates,
    settings: {
      vitest: {
        typecheck: true,
      },
    },
    rules: {
      '@angular-eslint/directive-selector': [
        'error',
        { type: 'attribute', prefix: ['app', 'checklist'], style: 'camelCase' },
      ],
      '@angular-eslint/prefer-inject': 'off',
      // TODO: Move to OnPush
      '@angular-eslint/prefer-on-push-component-change-detection': 'off',
      '@typescript-eslint/consistent-type-exports': 'error',
      '@typescript-eslint/default-param-last': 'error',
      '@typescript-eslint/max-params': ['error', { max: 5 }],
      '@typescript-eslint/method-signature-style': ['error', 'method'],
      // TODO: Complete upgrade to Angular 20.2 animations.
      '@typescript-eslint/no-deprecated': ['error', { allow: ['NoopAnimationsModule', 'provideAnimationsAsync'] }],
      '@typescript-eslint/no-extraneous-class': 'off',
      '@typescript-eslint/no-invalid-void-type': 'off',
      '@typescript-eslint/no-unsafe-class-instance-assignment': 'off',
      '@typescript-eslint/naming-convention': [
        'error',
        {
          selector: ['memberLike', 'classProperty'],
          modifiers: ['static', 'readonly'],
          format: ['UPPER_CASE'],
          leadingUnderscore: 'forbid',
          trailingUnderscore: 'forbid',
        },
        {
          selector: ['variableLike'],
          modifiers: ['const', 'global'],
          format: ['UPPER_CASE'],
          leadingUnderscore: 'forbid',
          trailingUnderscore: 'forbid',
        },
        {
          selector: ['variableLike'],
          format: ['camelCase'],
          leadingUnderscore: 'forbid',
          trailingUnderscore: 'forbid',
        },
        {
          selector: ['memberLike', 'method', 'property'],
          modifiers: ['public'],
          format: ['camelCase'],
          leadingUnderscore: 'forbid',
          trailingUnderscore: 'forbid',
        },
        {
          selector: ['memberLike', 'method', 'property'],
          format: ['camelCase'],
          leadingUnderscore: 'require',
          trailingUnderscore: 'forbid',
        },
        { selector: ['typeLike'], format: ['PascalCase'], leadingUnderscore: 'forbid', trailingUnderscore: 'forbid' },
        { selector: 'enumMember', format: ['UPPER_CASE'], leadingUnderscore: 'forbid', trailingUnderscore: 'forbid' },
        {
          selector: ['variableLike'],
          modifiers: ['unused'],
          format: ['camelCase'],
          leadingUnderscore: 'require',
          trailingUnderscore: 'forbid',
        },
      ],
      '@typescript-eslint/no-loop-func': 'error',
      '@typescript-eslint/no-meaningless-void-operator': 'error',
      '@typescript-eslint/no-non-null-assertion': 'off',
      '@typescript-eslint/no-shadow': 'error',
      '@typescript-eslint/no-unnecessary-condition': ['error', { allowConstantLoopConditions: true }],
      '@typescript-eslint/no-unnecessary-parameter-property-assignment': 'error',
      '@typescript-eslint/no-unnecessary-qualifier': 'error',
      '@typescript-eslint/no-unused-vars': ['error', { destructuredArrayIgnorePattern: '^_', varsIgnorePattern: '^_' }],
      '@typescript-eslint/prefer-readonly': 'error',
      '@typescript-eslint/promise-function-async': 'error',
      '@typescript-eslint/require-array-sort-compare': ['error', { ignoreStringArrays: true }],
      '@typescript-eslint/restrict-template-expressions': 'off',
      '@typescript-eslint/strict-void-return': 'error',
      '@typescript-eslint/switch-exhaustiveness-check': ['error', { considerDefaultExhaustiveForUnions: true }],
      '@typescript-eslint/unbound-method': ['error', { ignoreStatic: true }],
      '@typescript-eslint/use-unknown-in-catch-callback-variable': 'off',
      'accessor-pairs': 'error',
      'array-callback-return': 'error',
      'arrow-body-style': ['error', 'as-needed'],
      'block-scoped-var': 'error',
      // TODO: Address actual complexity then re-enable.
      // complexity: 'error',
      curly: ['error', 'multi-line'],
      eqeqeq: 'error',
      'func-name-matching': 'error',
      'func-names': ['error', 'as-needed'],
      'grouped-accessor-pairs': 'error',
      'logical-assignment-operators': 'error',
      'max-nested-callbacks': ['error', { max: 5 }],
      'no-alert': 'error',
      'no-array-constructor': 'error',
      'no-await-in-loop': 'error',
      'no-caller': 'error',
      'no-console': ['error', { allow: ['debug', 'warn', 'error'] }],
      'no-constructor-return': 'error',
      'no-duplicate-imports': 'error',
      'no-empty-function': ['error', { allow: ['constructors'] }],
      'no-eq-null': 'error',
      'no-eval': 'error',
      'no-extend-native': 'error',
      'no-extra-bind': 'error',
      'no-extra-label': 'error',
      'no-implicit-coercion': 'error',
      'no-implicit-globals': 'error',
      'no-implied-eval': 'error',
      'no-invalid-this': 'error',
      'no-iterator': 'error',
      'no-label-var': 'error',
      'no-labels': ['error', { allowLoop: true }],
      'no-lone-blocks': 'error',
      'no-multi-assign': 'error',
      'no-nested-ternary': 'error',
      'no-new': 'error',
      'no-new-func': 'error',
      'no-new-wrappers': 'error',
      'no-object-constructor': 'error',
      'no-octal-escape': 'error',
      'no-promise-executor-return': 'error',
      'no-proto': 'error',
      'no-return-assign': 'error',
      'no-script-url': 'error',
      'no-secrets/no-secrets': [
        'error',
        {
          // Commit hashes that may exist on GitHub URLs are OK.
          ignoreContent: ['https?://github.com/[^ ]+'],
        },
      ],
      'no-self-compare': 'error',
      'no-sequences': 'error',
      'no-template-curly-in-string': 'error',
      'no-throw-literal': 'error',
      'no-unassigned-vars': 'error',
      'no-unmodified-loop-condition': 'error',
      'no-unneeded-ternary': 'error',
      'no-unreachable-loop': 'error',
      'no-unused-expressions': 'error',
      'no-useless-assignment': 'error',
      'no-useless-call': 'error',
      'no-useless-computed-key': 'error',
      'no-useless-concat': 'error',
      'no-useless-rename': 'error',
      'no-useless-return': 'error',
      'no-var': 'error',
      'no-warning-comments': ['error', { terms: ['DO NOT SUBMIT'], location: 'anywhere' }],
      'operator-assignment': 'error',
      'prefer-arrow-callback': 'error',
      'prefer-const': 'error',
      'prefer-exponentiation-operator': 'error',
      'prefer-named-capture-group': 'error',
      'prefer-numeric-literals': 'error',
      'prefer-object-has-own': 'error',
      'prefer-promise-reject-errors': 'error',
      'prefer-regex-literals': 'error',
      'prefer-rest-params': 'error',
      'prefer-spread': 'error',
      radix: 'error',
      'require-atomic-updates': 'error',
      'rxjs-x/finnish': ['error', { functions: false, methods: false }],
      'rxjs-x/no-explicit-generics': 'error',
      'rxjs-x/no-ignored-error': 'off',
      'rxjs-x/no-ignored-subscribe': 'error',
      'rxjs-x/no-ignored-subscription': [
        'error',
        {
          // Add untilDestroyed to the list of completers.
          completers: ['takeUntil', 'takeWhile', 'take', 'first', 'last', 'takeUntilDestroyed', 'untilDestroyed'],
        },
      ],
    },
  },

  // Test-specific rules.
  {
    files: ['**/*.spec.ts'],
    extends: [testing.configs['flat/angular']],
    rules: {
      '@typescript-eslint/unbound-method': 'off',
      'jest/no-error-equal': 'error',
      'jest/no-export': 'error',
      'jest/no-jasmine-globals': 'error',
      'jest/no-unnecessary-assertion': 'error',
      'jest/unbound-method': ['error', { ignoreStatic: true }],
      'no-await-in-loop': 'off',
      'no-restricted-imports': ['error', '@testing-library/dom'],
      'testing-library/no-render-in-lifecycle': 'off',
      'testing-library/prefer-explicit-assert': 'error',
      'testing-library/prefer-user-event': 'error',
      'testing-library/prefer-user-event-setup': 'error',
      'vitest/consistent-test-filename': ['error', { pattern: '.*.spec.ts' }],
      'vitest/consistent-test-it': ['error', { withinDescribe: 'it' }],
      'vitest/consistent-vitest-vi': ['error', { fn: 'vi' }],
      'vitest/expect-expect': ['error', { assertFunctionNames: ['expect', 'expect.*', 'expect*'] }],
      'vitest/max-nested-describe': ['error', { max: 2 }],
      'vitest/no-alias-methods': 'error',
      'vitest/no-conditional-expect': 'off',
      'vitest/no-conditional-tests': 'error',
      'vitest/no-importing-vitest-globals': 'error',
      'vitest/no-test-return-statement': 'error',
      'vitest/padding-around-all': 'error',
      'vitest/prefer-called-once': 'error',
      'vitest/prefer-comparison-matcher': 'error',
      'vitest/prefer-each': 'error',
      'vitest/prefer-expect-resolves': 'error',
      'vitest/prefer-expect-type-of': 'error',
      'vitest/prefer-hooks-in-order': 'error',
      'vitest/prefer-hooks-on-top': 'error',
      'vitest/prefer-lowercase-title': ['error', { ignore: ['describe'] }],
      'vitest/prefer-mock-promise-shorthand': 'error',
      'vitest/prefer-mock-return-shorthand': 'error',
      'vitest/prefer-spy-on': 'error',
      'vitest/prefer-to-contain': 'error',
      'vitest/prefer-to-have-been-called-times': 'error',
      'vitest/prefer-to-have-length': 'error',
      'vitest/prefer-todo': 'error',
      'vitest/prefer-vi-mocked': 'error',
      'vitest/require-hook': 'error',
      'vitest/require-to-throw-message': 'error',
      'vitest/require-top-level-describe': 'error',
      'vitest/valid-title': 'error',
    },
  },

  // HTML rules.
  {
    files: ['**/*.html'],
    extends: [...angular.configs.templateAll, prettierRecommended],
    rules: {
      'prettier/prettier': ['error', { parser: 'angular' }],
      '@angular-eslint/template/attributes-order': 'off',
      '@angular-eslint/template/button-has-type': 'off',
      '@angular-eslint/template/click-events-have-key-events': 'off',
      '@angular-eslint/template/cyclomatic-complexity': ['error', { maxComplexity: 8 }],
      '@angular-eslint/template/i18n': 'off',
      // This one makes no sense with signals.
      '@angular-eslint/template/no-call-expression': 'off',
      '@angular-eslint/template/no-inline-styles': ['error', { allowBindToStyle: true }],
      '@angular-eslint/template/no-interpolation-in-attributes': ['error', { allowSubstringInterpolation: true }],
      '@angular-eslint/template/no-non-null-assertion': 'off',
    },
  },

  // CSS rules.
  {
    files: ['**/*.scss'],
    extends: [css.default.configs.recommended],
    language: 'css/css',
  },
);
