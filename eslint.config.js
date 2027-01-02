// @ts-check
// Limits that keep this code easy to read in one go, whoever or whatever wrote it.
import { defineConfig } from "eslint/config";
import tseslint from "typescript-eslint";

export default defineConfig(tseslint.configs.strictTypeChecked, {
  languageOptions: { parserOptions: { projectService: true } },
  linterOptions: { noInlineConfig: true, reportUnusedDisableDirectives: "error" },
  rules: {
    complexity: ["error", 5],
    "max-depth": ["error", 2],
    "max-lines": ["error", 130],
    "max-lines-per-function": ["error", 40],
    "max-nested-callbacks": ["error", 3],
    "max-params": ["error", 3],
    "max-statements": ["error", 12],
    eqeqeq: "error",
    "no-else-return": "error",
    "no-implicit-coercion": "error",
    "no-nested-ternary": "error",
    "no-param-reassign": "error",
    "no-shadow": "error",
    "@typescript-eslint/no-confusing-void-expression": ["error", { ignoreArrowShorthand: true }],
    "@typescript-eslint/no-misused-spread": ["error", { allow: ["string"] }],
    "@typescript-eslint/restrict-template-expressions": ["error", { allowNumber: true }],
    "@typescript-eslint/strict-boolean-expressions": "error",
    "@typescript-eslint/switch-exhaustiveness-check": "error",
  },
});
