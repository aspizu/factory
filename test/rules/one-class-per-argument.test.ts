let message = "Split the class name list into multiple arguments to cn()."
let classNameMessage =
  'Use cn() for className and pass each class as a separate argument. If needed, run `pnpm add cn` and add `import {cn} from "cn"`.'

testRule("one-class-per-argument", {
  "class-name.tsx": [
    {line: 4, message: classNameMessage},
    {line: 5, message: classNameMessage},
    {line: 6, message: classNameMessage},
    {line: 7, message},
  ],
  "conditional-classes.tsx": [
    {line: 6, message},
    {line: 7, message},
    {line: 8, message},
    {line: 9, message},
    {line: 10, message},
    {line: 12, message: classNameMessage},
    {line: 13, message: classNameMessage},
    {line: 14, message: classNameMessage},
    {line: 15, message: classNameMessage},
  ],
  "custom-class-name.tsx": {
    options: ["clsx"],
    errors: ["Use clsx() for className and pass each class as a separate argument."],
  },
  "whitespace.ts": [
    {line: 4, column: 10, message},
    {line: 4, column: 24, message},
    {line: 5, column: 3, message},
    {line: 5, column: 12, message},
    {line: 6, message},
    {line: 7, message},
    {line: 8, message},
    {line: 9, message},
  ],
  "custom-function.ts": {
    options: ["clsx"],
    errors: [
      {
        line: 5,
        message: "Split the class name list into multiple arguments to clsx().",
      },
    ],
  },
})

import {testRule} from "../rule-tester.ts"
