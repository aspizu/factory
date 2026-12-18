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
  let cwd = join(import.meta.dirname, "fixtures", ruleName)

  function _fixture(name: string) {
    let filename = join(cwd, name)
    return {name, filename, code: readFileSync(filename, "utf8")}
  }

  for (let filename of globSync("*.{ts,tsx,astro}", {cwd: join(cwd, "invalid")})) {
    if (!Object.hasOwn(invalid, filename)) {
      throw new Error(
        `Missing expected diagnostics for ${ruleName}/invalid/${filename}`,
      )
    }
  }

  ruleTester.run(ruleName, plugin.rules[ruleName], {
    valid: globSync("valid/*.{ts,tsx,astro}", {cwd}).toSorted().map(_fixture),
    invalid: Object.entries(invalid).map(([filename, expected]) => {
      let test = typeof expected === "string" ? [expected] : expected
      let config = Array.isArray(test) ? {errors: test} : test
      return {..._fixture(`invalid/${filename}`), ...config}
    }),
  })
}

import {globSync, readFileSync} from "node:fs"
import {join} from "node:path"

import {RuleTester} from "oxlint/plugins-dev"
import {describe, it} from "vitest"

import plugin from "../src/lib/rules/index.ts"
