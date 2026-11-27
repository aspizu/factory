import {testRule} from "../rule-tester.ts"

let message = "Remove the redundant else after break or continue."

testRule("no-else-after-loop-control", {
  "loop-control-chain.ts": [
    {line: 5, message},
    {line: 7, message},
  ],
})
