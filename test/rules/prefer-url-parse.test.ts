let message = "Use URL.parse() and handle null for invalid URLs."

testRule(
  "prefer-url-parse",
  {
    "constructor.ts": [
      {message, line: 1},
      {message, line: 2},
    ],
  },
  {browser: true},
)

import {testRule} from "../rule-tester.ts"
