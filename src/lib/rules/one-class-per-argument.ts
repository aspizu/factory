function _hasWhitespace(node: ESTree.Node): boolean {
  if (node.type === "Literal") {
    return typeof node.value === "string" && /\s/.test(node.value)
  }

  if (node.type === "TemplateLiteral") {
    return (
      node.quasis.some(({value}) => /\s/.test(value.cooked ?? "")) ||
      node.expressions.some(_hasWhitespace)
    )
  }

  if (node.type === "ConditionalExpression") {
    return _hasWhitespace(node.consequent) || _hasWhitespace(node.alternate)
  }

  if (node.type === "BinaryExpression" && node.operator === "+") {
    return _hasWhitespace(node.left) || _hasWhitespace(node.right)
  }

  if (node.type === "LogicalExpression") {
    if (node.operator !== "&&" && _hasWhitespace(node.left)) return true
    return _hasWhitespace(node.right)
  }

  let wrapperTypes: ESTree.Node["type"][] = [
    "JSXExpressionContainer",
    "ParenthesizedExpression",
    "TSAsExpression",
    "TSTypeAssertion",
    "TSSatisfiesExpression",
    "TSNonNullExpression",
  ]
  if (!wrapperTypes.includes(node.type)) return false
  if (!("expression" in node) || typeof node.expression === "boolean") return false
  return _hasWhitespace(node.expression)
}

export default {
  meta: {
    schema: [{type: "string", minLength: 1}],
    defaultOptions: ["cn"],
  },
  createOnce(context) {
    return {
      CallExpression(node: ESTree.CallExpression) {
        let {callee} = node
        if (callee.type !== "Identifier" || callee.name !== context.options[0]) return

        for (let argument of node.arguments) {
          if (!_hasWhitespace(argument)) continue
          context.report({
            node: argument,
            message: `Split the class name list into multiple arguments to ${callee.name}().`,
          })
        }
      },
      JSXAttribute(node: ESTree.JSXAttribute) {
        let {name, value} = node
        if (name.name !== "className" || !value || !_hasWhitespace(value)) return

        let [functionName] = context.options
        if (typeof functionName !== "string") return
        let message = `Use ${functionName}() for className and pass each class as a separate argument.`
        if (functionName === "cn") {
          message += ' If needed, run `pnpm add cn` and add `import {cn} from "cn"`.'
        }
        context.report({node: value, message})
      },
    }
  },
} satisfies Rule

import type {ESTree, Rule} from "@oxlint/plugins"
