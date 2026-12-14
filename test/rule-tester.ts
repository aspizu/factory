RuleTester.describe = describe
RuleTester.it = it

type Expected =
  | string
  | RuleTester.Error[]
  | Pick<RuleTester.InvalidTestCase, "errors" | "options">

export function testRule(
  ruleName: string,
  invalid: Record<string, Expected>,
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

  for (let filename of globSync("*.{ts,tsx}", {cwd: new URL("invalid/", cwd)})) {
    if (!Object.hasOwn(invalid, filename)) {
      throw new Error(
        `Missing expected diagnostics for ${ruleName}/invalid/${filename}`,
      )
    }
  }

  ruleTester.run(ruleName, plugin.rules[ruleName], {
    valid: globSync("valid/*.{ts,tsx}", {cwd}).toSorted().map(_fixture),
    invalid: Object.entries(invalid).map(([filename, expected]) => {
      let test = typeof expected === "string" ? [expected] : expected
      let config = Array.isArray(test) ? {errors: test} : test
      return {..._fixture(`invalid/${filename}`), ...config}
    }),
  })
}

import {globSync, readFileSync} from "node:fs"
import {fileURLToPath} from "node:url"

import {RuleTester} from "oxlint/plugins-dev"
import {describe, it} from "vitest"

import plugin from "../src/lib/rules/index.ts"
