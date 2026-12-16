let preferUrlParse: Rule = {
  createOnce(context) {
    return {
      NewExpression(node) {
        let {callee} = node
        if (callee.type !== "Identifier" || callee.name !== "URL") return
        if (!context.sourceCode.isGlobalReference(callee)) return
        context.report({
          node,
          message: "Use URL.parse() and handle null for invalid URLs.",
        })
      },
    }
  },
}

export default preferUrlParse

import type {Rule} from "@oxlint/plugins"
