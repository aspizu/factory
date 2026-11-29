let refactoring =
  "Extract explanatory variables or smaller pure functions or methods to simplify this logical expression."
let considerEarlyExit = `${refactoring} Consider early returns or continues where they simplify control flow.`
let preserveEarlyExit = `${refactoring} Preserve the existing early exit.`

testRule("clean-conditions", {
  "wrapped-chains.ts": [
    {line: 7, endLine: 9, message: considerEarlyExit},
    {line: 11, endLine: 14, message: considerEarlyExit},
    {line: 18, endLine: 22, message: considerEarlyExit},
    {line: 27, endLine: 32, message: considerEarlyExit},
  ],
  "early-exits.ts": [
    {line: 11, endLine: 13, message: preserveEarlyExit},
    {line: 20, endLine: 22, message: preserveEarlyExit},
    {line: 27, endLine: 29, message: considerEarlyExit},
  ],
})

import {testRule} from "../rule-tester.ts"
