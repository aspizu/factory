testRule(
  "no-reflect-access",
  {
    "global-methods.ts": [
      {message: "Do not use Reflect.get.", line: 1},
      {message: "Do not use Reflect.set.", line: 2},
      {message: "Do not use Reflect.get.", line: 3},
      {message: "Do not use Reflect.set.", line: 4},
    ],
  },
  {...preset.env, builtin: false},
)

import preset from "../../src/oxlint-config.ts"
import {testRule} from "../rule-tester.ts"
