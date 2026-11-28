let rules: Record<string, Rule> = {
  "block-style": blockStyle,
  "func-style": funcStyle,
  "imports-at-end": importsAtEnd,
  "no-comments": noComments,
  "no-conditional-empty-object-spread": noConditionalEmptyObjectSpread,
  "no-const": noConst,
  "no-else-after-loop-control": noElseAfterLoopControl,
  "no-reflect-access": noReflectAccess,
  "private-prefix": privatePrefix,
  "self-explanatory-conditions": selfExplanatoryConditions,
}

export default {rules}

import type {Rule} from "@oxlint/plugins"

import blockStyle from "./block-style.ts"
import funcStyle from "./func-style.ts"
import importsAtEnd from "./imports-at-end.ts"
import noComments from "./no-comments.ts"
import noConditionalEmptyObjectSpread from "./no-conditional-empty-object-spread.ts"
import noConst from "./no-const.ts"
import noElseAfterLoopControl from "./no-else-after-loop-control.ts"
import noReflectAccess from "./no-reflect-access.ts"
import privatePrefix from "./private-prefix.ts"
import selfExplanatoryConditions from "./self-explanatory-conditions.ts"
