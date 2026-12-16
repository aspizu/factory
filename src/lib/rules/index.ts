let plugin: Plugin = {
  rules: {
    "block-style": blockStyle,
    "clean-conditions": cleanConditions,
    "clean-ternary": cleanTernary,
    "func-style": funcStyle,
    "imports-at-end": importsAtEnd,
    "no-comments": noComments,
    "no-const": noConst,
    "no-else-after-loop-control": noElseAfterLoopControl,
    "one-class-per-argument": oneClassPerArgument,
    "prefer-url-parse": preferUrlParse,
    "private-prefix": privatePrefix,
    "self-explanatory-conditions": selfExplanatoryConditions,
  },
}

export default plugin

import type {Plugin} from "@oxlint/plugins"

import blockStyle from "./block-style.ts"
import cleanConditions from "./clean-conditions.ts"
import cleanTernary from "./clean-ternary.ts"
import funcStyle from "./func-style.ts"
import importsAtEnd from "./imports-at-end.ts"
import noComments from "./no-comments.ts"
import noConst from "./no-const.ts"
import noElseAfterLoopControl from "./no-else-after-loop-control.ts"
import oneClassPerArgument from "./one-class-per-argument.ts"
import preferUrlParse from "./prefer-url-parse.ts"
import privatePrefix from "./private-prefix.ts"
import selfExplanatoryConditions from "./self-explanatory-conditions.ts"
