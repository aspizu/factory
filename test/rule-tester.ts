RuleTester.describe = describe
RuleTester.it = it

export function testRule(
  ruleName: string,
  invalid: Record<string, string | RuleTester.Error[]>,
  env: RuleTester.Envs = {builtin: true},
) {
  let ruleTester = new RuleTester({
    languageOptions: {env, parserOptions: {lang: "ts"}},
  })
  let cwd = new URL(`./fixtures/${ruleName}/`, import.meta.url)

  function _fixture(name: string) {
    let url = new URL(name, cwd)
    return {name, filename: fileURLToPath(url), code: readFileSync(url, "utf8")}
  }

  for (let filename of globSync("*.ts", {cwd: new URL("invalid/", cwd)})) {
    if (!Object.hasOwn(invalid, filename)) {
      throw new Error(
        `Missing expected diagnostics for ${ruleName}/invalid/${filename}`,
      )
    }
  }

  ruleTester.run(ruleName, plugin.rules[ruleName], {
    valid: globSync("valid/*.ts", {cwd}).toSorted().map(_fixture),
    invalid: Object.entries(invalid).map(([filename, expected]) => {
      let errors = typeof expected === "string" ? [{message: expected}] : expected
      return Object.assign(_fixture(`invalid/${filename}`), {errors})
    }),
  })
}

import {globSync, readFileSync} from "node:fs"
import {fileURLToPath} from "node:url"

import {RuleTester} from "oxlint/plugins-dev"
import {describe, it} from "vitest"

import plugin from "../src/lib/rules/index.ts"
