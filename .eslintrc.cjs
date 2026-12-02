module.exports = {
  root: true,
  env: { browser: true, es2020: true },
  extends: [
    'eslint:recommended',
    'plugin:react/recommended',
    'plugin:react/jsx-runtime',
    'plugin:react-hooks/recommended',
  ],
  // dist-ssr is the prerender's server bundle — build output, same as dist.
  ignorePatterns: ['dist', 'dist-ssr', '.eslintrc.cjs'],
  parserOptions: { ecmaVersion: 'latest', sourceType: 'module' },
  settings: { react: { version: '18.2' } },
  plugins: ['react-refresh'],
  overrides: [
    {
      // build-time tooling runs in Node, not the browser
      files: ['scripts/**/*.js', 'vite.config.js'],
      env: { node: true, browser: false },
    },
  ],
  rules: {
    'react/jsx-no-target-blank': 'off',
    // No PropTypes anywhere in this codebase — defaults live in the signatures.
    'react/prop-types': 'off',
    'react-refresh/only-export-components': [
      'warn',
      { allowConstantExport: true },
    ],
    /**
     * `useIsomorphicLayoutEffect` is useLayoutEffect under another name, so the
     * dependency check has to be told to look inside it — otherwise every call
     * site reads as a plain function and the checking silently stops.
     */
    'react-hooks/exhaustive-deps': [
      'warn',
      { additionalHooks: '(useIsomorphicLayoutEffect)' },
    ],
  },
}
