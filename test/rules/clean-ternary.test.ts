let message = "Keep ternary expressions to three lines or fewer."

testRule("clean-ternary", {
  "long-ternaries.ts": [
    {line: 3, endLine: 7, message},
    {line: 9, endLine: 12, message},
  ],
})

import {testRule} from "../rule-tester.ts"
