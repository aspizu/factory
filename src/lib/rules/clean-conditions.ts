function _hasEarlyExit(parent: ESTree.Node): boolean {
  if (parent.type !== "IfStatement") return false

  let {consequent} = parent
  let body =
    consequent.type === "BlockStatement" && consequent.body.length === 1
      ? consequent.body[0]
      : consequent
  return body.type === "ReturnStatement" || body.type === "ContinueStatement"
}

export default {
  createOnce(context) {
    return {
      LogicalExpression(node: ESTree.LogicalExpression) {
        if (node.operator === "??") return

        let {start, end} = node.loc
        let lineCount = end.line - start.line + 1
        if (lineCount < 3) return

        let parent = node.parent
        while (parent.type === "ParenthesizedExpression") parent = parent.parent
        if (parent.type === "LogicalExpression" && parent.operator !== "??") return

        let refactoring =
          "Extract explanatory variables or smaller pure functions or methods to simplify this logical expression."
        let controlFlow = _hasEarlyExit(parent)
          ? "Preserve the existing early exit."
          : "Consider early returns or continues where they simplify control flow."

        context.report({node, message: `${refactoring} ${controlFlow}`})
      },
    }
  },
} satisfies Rule

import type {ESTree, Rule} from "@oxlint/plugins"
