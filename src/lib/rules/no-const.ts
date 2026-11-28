let noConst: Rule = {
  createOnce(context) {
    return {
      VariableDeclaration(node) {
        if (node.kind !== "const") return
        context.report({node, message: "Use let for variable declarations."})
      },
    }
  },
}

export default noConst

import type {Rule} from "@oxlint/plugins"
