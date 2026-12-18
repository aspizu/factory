let message = "Use let for variable declarations."
let astroErrors = [
  {
    line: 2,
    message:
      "Use const for prerender. Astro does not recognize let or var for this export.",
  },
]

testRule("no-const", {
  "multiple-let.astro": astroErrors,
  "multiple-var.astro": astroErrors,
  "let.astro": astroErrors,
  "var.astro": astroErrors,
  "const-declarations.ts": [
    {message, line: 1},
    {message, line: 2},
    {message, line: 3},
    {message, line: 4},
  ],
  "other.astro": [
    {message, line: 2},
    {message, line: 3},
    {message, line: 5},
  ],
  "plain.astro": [
    {message, line: 2},
    {message, line: 3},
  ],
})

import {testRule} from "../rule-tester.ts"
