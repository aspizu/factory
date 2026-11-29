let nkzwRules = Object.fromEntries(
  Object.entries(nkzwConfig.rules ?? {}).filter(
    ([name]) =>
      (name.startsWith("quality/") || name.startsWith("@nkzw/")) &&
      name !== "@nkzw/no-instanceof" &&
      name !== "@nkzw/require-use-effect-arguments",
  ),
)

let preset: OxlintConfig = {
  categories: {
    correctness: "error",
    perf: "warn",
    suspicious: "warn",
  },
  env: {
    browser: true,
    node: true,
  },
  ignorePatterns: [".pnpm-store/", "dist/", "node_modules/"],
  jsPlugins: [
    {name: "aspizuism", specifier: "@aspizu/factory/lib/rules/index.js"},
    ...(nkzwConfig.jsPlugins ?? []).filter(
      (plugin) =>
        typeof plugin !== "string" &&
        (plugin.name === "quality" || plugin.name === "@nkzw"),
    ),
  ],
  options: {
    typeAware: true,
  },
  plugins: ["typescript", "unicorn", "oxc", "import"],
  rules: {
    "aspizuism/block-style": "error",
    "aspizuism/func-style": "error",
    "aspizuism/imports-at-end": "error",
    "aspizuism/no-comments": "error",
    "aspizuism/no-const": "error",
    "aspizuism/no-else-after-loop-control": "error",
    "aspizuism/private-prefix": "error",
    "aspizuism/self-explanatory-conditions": "error",
    complexity: "error",
    "eslint/preserve-caught-error": ["error", {requireCatchParameter: true}],
    "import/consistent-type-specifier-style": "error",
    "import/no-unassigned-import": ["error", {allow: ["**/*.css"]}],
    "max-depth": "error",
    "max-lines": ["error", {max: 200, skipBlankLines: true, skipComments: true}],
    "no-else-return": ["error", {allowElseIf: false}],
    "no-empty": "error",
    "no-nested-ternary": "error",
    "no-underscore-dangle": "off",
    ...nkzwRules,
    "typescript/consistent-type-imports": "error",
    "typescript/no-deprecated": "error",
    "typescript/no-explicit-any": "error",
    "typescript/no-non-null-assertion": "error",
    "typescript/no-unsafe-assignment": "error",
    "typescript/no-unsafe-type-assertion": "error",
    "typescript/switch-exhaustiveness-check": [
      "error",
      {
        allowDefaultCaseForExhaustiveSwitch: true,
        considerDefaultExhaustiveForUnions: true,
      },
    ],
  },
}

export default preset

export function defineConfig(overrides: OxlintConfig = {}): OxlintConfig {
  return {
    ...preset,
    ...overrides,
    categories: {...preset.categories, ...overrides.categories},
    env: {...preset.env, ...overrides.env},
    ignorePatterns: mergeIgnorePatterns(
      preset.ignorePatterns,
      overrides.ignorePatterns,
    ),
    jsPlugins: mergeJsPlugins(preset.jsPlugins, overrides.jsPlugins),
    options: {...preset.options, ...overrides.options},
    plugins: mergeUnique(preset.plugins, overrides.plugins),
    rules: {...preset.rules, ...overrides.rules},
  }
}

import nkzwConfig from "@nkzw/oxlint-config"
import type {OxlintConfig} from "oxlint"

import {mergeIgnorePatterns, mergeJsPlugins, mergeUnique} from "./oxc-merge.ts"
