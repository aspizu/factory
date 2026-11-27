import {testRule} from "../rule-tester.ts"

let message = "Comments are not allowed."

testRule("no-comments", {
  "line-and-block.ts": [
    {message, line: 1},
    {message, line: 2},
  ],
})
