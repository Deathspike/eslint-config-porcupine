import { Linter } from "eslint";
import tseslint from "typescript-eslint";

import { withRulePrefix } from "./utils/withRulePrefix.js";

const all = withRulePrefix("@typescript-eslint", {
  "no-confusing-void-expression": ["error", { ignoreArrowShorthand: true }],
  "no-unused-vars": "off",
});

const js = withRulePrefix("@typescript-eslint", {
  "no-unsafe-argument": "off",
  "no-unsafe-assignment": "off",
  "no-unsafe-member-access": "off",
});

const ts = withRulePrefix("@typescript-eslint", {
  "consistent-type-imports": "error",
});

/** @type {Linter.Config[]} */
export const typescriptConfig = [
  ...tseslint.configs.strictTypeChecked,
  { files: ["**/*.{cjs,js,jsx,mjs}"], rules: js },
  { files: ["**/*.{cts,mts,ts,tsx}"], rules: ts },
  { languageOptions: { parserOptions: { projectService: true } } },
  { rules: all },
];
