import type {ESTree, Rule} from "@oxlint/plugins"

function _endsWithLoopControl(node: ESTree.Statement): boolean {
  switch (node.type) {
    case "BlockStatement": {
      let last = node.body.at(-1)
      return last != null && _endsWithLoopControl(last)
    }

    case "IfStatement": {
      return (
        node.alternate !== null &&
        _endsWithLoopControl(node.consequent) &&
        _endsWithLoopControl(node.alternate)
      )
    }

    default: {
      return node.type === "BreakStatement" || node.type === "ContinueStatement"
    }
  }
}

export default {
  createOnce(context) {
    return {
      IfStatement(node) {
        if (!node.alternate || !_endsWithLoopControl(node.consequent)) return
        context.report({
          node: context.sourceCode.getTokenAfter(node.consequent)!,
          message: "Remove the redundant else after break or continue.",
        })
      },
    }
  },
} satisfies Rule
