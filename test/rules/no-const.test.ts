import {testRule} from "../rule-tester.ts"

let message = "Use let for variable declarations."

testRule("no-const", {
  "const-declarations.ts": [
    {message, line: 1},
    {message, line: 2},
    {message, line: 3},
  ],
})
