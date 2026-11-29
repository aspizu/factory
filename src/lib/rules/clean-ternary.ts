export default {
  createOnce(context) {
    return {
      ConditionalExpression(node) {
        let {start, end} = node.loc
        let lineCount = end.line - start.line + 1
        if (lineCount <= 3) return

        context.report({
          node,
          message: "Keep ternary expressions to three lines or fewer.",
        })
      },
    }
  },
} satisfies Rule

import type {Rule} from "@oxlint/plugins"
