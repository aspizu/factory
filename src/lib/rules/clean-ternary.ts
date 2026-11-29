export default {
  createOnce(context) {
    return {
      ConditionalExpression(node: ESTree.ConditionalExpression) {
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

import type {ESTree, Rule} from "@oxlint/plugins"
