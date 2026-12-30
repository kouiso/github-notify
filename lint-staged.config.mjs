export default {
  '*.{js,jsx,ts,tsx}': [
    'biome check --fix --no-errors-on-unmatched',
    'oxlint --fix --no-error-on-unmatched-pattern',
  ],
  '*.{json,css}': ['biome check --fix --no-errors-on-unmatched'],
  'src-tauri/src/**/*.rs': ['node scripts/check-rust-token-logs.mjs'],
};
