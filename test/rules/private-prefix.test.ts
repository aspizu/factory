testRule("private-prefix", {
  "private-function.ts": "Private function should start with an underscore.",
  "aliased-export.ts": "Exported function should not start with an underscore.",
  "ambient-export.ts": [
    {line: 1, message: "Exported function should not start with an underscore."},
    {line: 3, message: "Exported function should not start with an underscore."},
  ],
  "specialized-default-export.ts":
    "Exported function should not start with an underscore.",
  "overloaded-export.ts": [
    {line: 2, message: "Exported function should not start with an underscore."},
  ],
  "private-parameter-property.ts": "Private property should start with an underscore.",
  "computed-public-method.ts": "Public method should not start with an underscore.",
})

import {testRule} from "../rule-tester.ts"
