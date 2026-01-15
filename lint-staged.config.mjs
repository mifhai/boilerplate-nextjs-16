/**
 * @see https://nextjs.org/docs/app/api-reference/config/eslint#running-lint-on-staged-files
 * Next.js 16: 'next lint' is removed, use ESLint directly
 */

import { relative } from "node:path";

const buildEslintCommand = filenames =>
  `eslint --fix ${filenames.map(f => relative(process.cwd(), f)).join(" ")}`;

/**
 * @see https://github.com/lint-staged/lint-staged?tab=readme-ov-file#configuration
 * @type {import('lint-staged').Configuration}
 */
const config = {
  "*.{js,jsx,ts,tsx,json}": [buildEslintCommand],
  "*.(ts|tsx)": () => ["tsc --noEmit"],
  "*": "secretlint",
};

export default config;
