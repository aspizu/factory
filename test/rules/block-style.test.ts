testRule("block-style", {
  "braced-return.ts": "If statement body should not be wrapped in braces.",
  "braced-boolean-returns.ts": [
    {line: 2, message: "If statement body should not be wrapped in braces."},
    {line: 5, message: "If statement body should not be wrapped in braces."},
  ],
  "unbraced-value-return.ts": "If statement body should be wrapped in braces.",
  "unbraced-case.ts": "Switch case body should be wrapped in braces.",
})

import {testRule} from "../rule-tester.ts"
