import {testRule} from "../rule-tester.ts"

let message =
  "This conditional spread hides property omission behind an empty object. Build the object in separate statements and add the property only when present."

testRule("no-conditional-empty-object-spread", {
  "empty-alternate.ts": message,
  "wrapped-empty-consequent.ts": message,
})
