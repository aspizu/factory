function _isDirectEval(node: ESTree.CallExpression): boolean {
  if (node.optional) return false
  let callee = node.callee
  for (;;) {
    switch (callee.type) {
      case "TSAsExpression":
      case "TSSatisfiesExpression":
      case "TSTypeAssertion":
      case "TSNonNullExpression":
      case "TSInstantiationExpression":
      case "ParenthesizedExpression": {
        callee = callee.expression
        break
      }
      case "Identifier": {
        return callee.name === "eval"
      }
      default: {
        return false
      }
    }
  }
}

function _hasRestParameterDecorator(node: ESTree.Function, sourceCode: SourceCode) {
  return node.params.some((parameter, index) => {
    if (parameter.type !== "RestElement") return false
    let previousEnd = node.params[index - 1]?.range[1] ?? node.range[0]
    return sourceCode.getTokens(node).some((token) => {
      if (token.value !== "@") return false
      return token.range[0] >= previousEnd && token.range[1] <= parameter.range[0]
    })
  })
}

export default {
  createOnce(context) {
    let candidates = new Map<
      ESTree.ArrowFunctionExpression,
      ESTree.BindingIdentifier | null
    >()

    function _markLexicalUse(
      node: ESTree.Node,
      captures?: (arrow: ESTree.ArrowFunctionExpression) => boolean,
    ) {
      if (candidates.size === 0) return
      let child = node
      let grandchild: ESTree.Node | undefined
      for (let parent = child.parent; parent; parent = child.parent) {
        switch (parent.type) {
          case "FunctionDeclaration":
          case "FunctionExpression":
          case "TSDeclareFunction":
          case "TSEmptyBodyFunctionExpression": {
            if (
              !parent.params.some(
                (parameter) =>
                  parameter === child &&
                  parameter.decorators?.some((decorator) => decorator === grandchild),
              )
            )
              return
            break
          }
          case "StaticBlock": {
            return
          }
          case "PropertyDefinition":
          case "TSAbstractPropertyDefinition":
          case "AccessorProperty":
          case "TSAbstractAccessorProperty": {
            if (child === parent.value) return
            break
          }
          case "ArrowFunctionExpression": {
            if (candidates.get(parent) && (captures?.(parent) ?? true)) {
              candidates.set(parent, null)
            }
            break
          }
          default: {
            break
          }
        }
        grandchild = child
        child = parent
      }
    }

    function _checkRestDecorator(node: ESTree.Function) {
      if (
        candidates.size === 0 ||
        !_hasRestParameterDecorator(node, context.sourceCode)
      )
        return
      _markLexicalUse(node)
    }

    return {
      ArrowFunctionExpression(node) {
        let {parent} = node
        if (parent.type !== "VariableDeclarator" || parent.init !== node) return
        let {id, parent: declaration} = parent
        if (declaration.type !== "VariableDeclaration") return
        let {kind, declarations} = declaration
        if (kind !== "const" || declarations.length !== 1) return
        if (id.type !== "Identifier" || id.typeAnnotation != null) return
        candidates.set(node, id)
      },
      "ArrowFunctionExpression:exit"(node) {
        let id = candidates.get(node)
        candidates.delete(node)
        if (!id) return
        context.report({
          node: id,
          message: "Arrow function should be declared as a function.",
        })
      },
      ThisExpression: _markLexicalUse,
      Super: _markLexicalUse,
      MetaProperty(node) {
        if (node.meta.name === "new") {
          _markLexicalUse(node)
        }
      },
      CallExpression(node) {
        if (candidates.size !== 0 && _isDirectEval(node)) {
          _markLexicalUse(node)
        }
      },
      Identifier(node) {
        if (candidates.size === 0 || node.name !== "arguments") return
        let reference = context.sourceCode
          .getScope(node)
          .references.find((candidate) => candidate.identifier === node)
        if (!reference) return
        let definitions = reference.resolved?.defs
        _markLexicalUse(node, (arrow) => {
          if (!definitions) return true
          let hasLocalDefinition = definitions.some((definition) => {
            let [start, end] = definition.name.range
            return start >= arrow.range[0] && end <= arrow.range[1]
          })
          if (!hasLocalDefinition) return true
          return definitions.some(({parent}) => {
            return parent?.type === "VariableDeclaration" && parent.kind === "var"
          })
        })
      },
      FunctionDeclaration: _checkRestDecorator,
      FunctionExpression: _checkRestDecorator,
      TSDeclareFunction: _checkRestDecorator,
      TSEmptyBodyFunctionExpression: _checkRestDecorator,
    }
  },
} satisfies Rule

import type {ESTree, Rule, SourceCode} from "@oxlint/plugins"
