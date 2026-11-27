import {testRule} from "../rule-tester.ts"

let message = "Give the result of this regex check an explanatory variable name."

testRule("self-explanatory-conditions", {
  "regex-in-if.ts": message,
  "regexp-in-ternary.ts": message,
  "regexp-constructor.ts": message,
})
