let importMessage = "Move imports to the end of the file."
let exportMessage = "Move exports below the other code and above imports."

testRule("imports-at-end", {
  "exports-before-code.ts": [
    {message: exportMessage, line: 1},
    {message: exportMessage, line: 2},
    {message: exportMessage, line: 3},
  ],
  "imports-before-code.ts": [
    {message: importMessage, line: 1},
    {message: importMessage, line: 3},
  ],
  "imports-before-reexport.ts": [{message: importMessage, line: 1}],
})

import {testRule} from "../rule-tester.ts"
