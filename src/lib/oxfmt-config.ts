import type {OxfmtConfig} from "oxfmt"

import {mergeIgnorePatterns} from "./oxc-merge.ts"

let preset: OxfmtConfig = {
  bracketSpacing: false,
  endOfLine: "lf",
  ignorePatterns: ["pnpm-lock.yaml", "dist/"],
  printWidth: 88,
  semi: false,
  sortImports: true,
  sortPackageJson: false,
  tabWidth: 2,
}

export default preset

export function defineConfig(overrides: OxfmtConfig = {}): OxfmtConfig {
  return {
    ...preset,
    ...overrides,
    ignorePatterns: mergeIgnorePatterns(
      preset.ignorePatterns,
      overrides.ignorePatterns,
    ),
  }
}
