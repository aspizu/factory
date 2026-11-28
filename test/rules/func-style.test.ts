let message = "Arrow function should be declared as a function."

testRule("func-style", {
  "plain-arrow.ts": message,
  "nested-function-this.ts": message,
})

import {testRule} from "../rule-tester.ts"
