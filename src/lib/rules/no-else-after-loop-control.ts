function _endsWithLoopControl(
  node: ESTree.Statement,
  ifStatement: ESTree.IfStatement,
): boolean {
  switch (node.type) {
    case "BlockStatement": {
      let last = node.body.at(-1)
      return last != null && _endsWithLoopControl(last, ifStatement)
    }

    case "IfStatement": {
      if (node.alternate === null) return false
      if (!_endsWithLoopControl(node.consequent, ifStatement)) return false
      return _endsWithLoopControl(node.alternate, ifStatement)
    }

    case "BreakStatement": {
      if (!node.label) return true

      let parent: ESTree.Node = ifStatement.parent
      while (parent.type === "LabeledStatement") {
        if (parent.label.name === node.label.name) return false
        parent = parent.parent
      }
      return true
    }

    default: {
      return node.type === "ContinueStatement"
    }
  }
}

export default {
  createOnce(context) {
    return {
      IfStatement(node) {
        if (!node.alternate || !_endsWithLoopControl(node.consequent, node)) return
        context.report({
          node: context.sourceCode.getTokenAfter(node.consequent) ?? node.alternate,
          message: "Remove the redundant else after break or continue.",
        })
      },
    }
  },
} satisfies Rule

import type {ESTree, Rule} from "@oxlint/plugins"
