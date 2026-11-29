function _getConstantInitializer(variable: Variable | undefined) {
  if (variable?.defs.length !== 1) return null
  let {node, parent} = variable.defs[0]
  if (node.type !== "VariableDeclarator" || node.id.type !== "Identifier") return null
  if (parent?.type !== "VariableDeclaration" || parent.kind !== "const") return null
  if (node.init === null) return null
  if (variable.references.some((reference) => reference.isWrite() && !reference.init))
    return null
  return node.init
}

function _resolveKey(node: ESTree.Node, sourceCode: SourceCode): ESTree.Node | null {
  let seen = new Set<ESTree.Node>()
  while (!seen.has(node)) {
    seen.add(node)
    switch (node.type) {
      case "TSAsExpression":
      case "TSSatisfiesExpression":
      case "TSTypeAssertion":
      case "TSNonNullExpression":
      case "ParenthesizedExpression": {
        node = node.expression
        break
      }
      case "Identifier": {
        let scope: Scope | null = sourceCode.getScope(node)
        while (scope && !scope.set.has(node.name)) scope = scope.upper
        let initializer = _getConstantInitializer(scope?.set.get(node.name))
        if (initializer === null) return null
        node = initializer
        break
      }
      default: {
        return node
      }
    }
  }
  return node
}

function _getMemberName(key: ESTree.Node, computed: boolean, sourceCode: SourceCode) {
  let resolved = computed ? _resolveKey(key, sourceCode) : key
  if (resolved === null) return null
  if (!computed && resolved.type === "Identifier") {
    return resolved.name
  }
  if (resolved.type === "Literal" && typeof resolved.value === "string") {
    return resolved.value
  }
  if (resolved.type === "TemplateLiteral" && resolved.expressions.length === 0) {
    return resolved.quasis[0].value.cooked
  }
  return null
}

function _isExportReference(parent: ESTree.Node): boolean {
  for (;;) {
    switch (parent.type) {
      case "TSAsExpression":
      case "TSSatisfiesExpression":
      case "TSTypeAssertion":
      case "TSNonNullExpression":
      case "TSInstantiationExpression":
      case "ParenthesizedExpression": {
        parent = parent.parent
        break
      }
      case "ExportSpecifier": {
        if (parent.exportKind === "type") return false
        let declaration = parent.parent
        if (declaration.type !== "ExportNamedDeclaration") return false
        return declaration.exportKind !== "type" && declaration.source === null
      }
      case "ExportDefaultDeclaration":
      case "TSExportAssignment": {
        return true
      }
      default: {
        return false
      }
    }
  }
}

export default {
  createOnce(context) {
    return {
      "FunctionDeclaration, TSDeclareFunction"(node: ESTree.Function) {
        if (node.id === null) return
        let id = node.id
        let variable = context.sourceCode
          .getDeclaredVariables(node)
          .find((candidate) => candidate.identifiers.includes(id))
        if (node.type === "TSDeclareFunction") {
          let hasImplementation = variable?.defs.some(
            (definition) => definition.node.type === "FunctionDeclaration",
          )
          if (hasImplementation) return
        }
        let {type: parentType} = node.parent
        let isExported =
          parentType === "ExportNamedDeclaration" ||
          parentType === "ExportDefaultDeclaration"
        if (!isExported) {
          isExported =
            variable?.references.some((reference) =>
              _isExportReference(reference.identifier.parent),
            ) ?? false
        }
        if (isExported) {
          if (!node.id.name.startsWith("_")) return
          context.report({
            node: node.id,
            message: "Exported function should not start with an underscore.",
          })
          return
        }
        if (node.id.name.startsWith("_")) return
        let startsWithUppercase = /^[A-Z]/.test(node.id.name)
        if (startsWithUppercase) return
        context.report({
          node: node.id,
          message: "Private function should start with an underscore.",
        })
      },
      "MethodDefinition, TSAbstractMethodDefinition, PropertyDefinition, TSAbstractPropertyDefinition, AccessorProperty, TSAbstractAccessorProperty, TSParameterProperty"(
        node:
          | ESTree.MethodDefinition
          | ESTree.PropertyDefinition
          | ESTree.AccessorProperty
          | ESTree.TSParameterProperty,
      ) {
        if ("kind" in node && node.kind === "constructor") return
        if (node.accessibility === "protected") return
        let key: ESTree.Node
        if (node.type === "TSParameterProperty") {
          key = node.parameter
          if (key.type === "AssignmentPattern") {
            key = key.left
          }
        } else {
          key = node.key
        }
        let computed = "computed" in node && node.computed
        let name = _getMemberName(key, computed, context.sourceCode)
        if (name == null) return
        let privateMember = node.accessibility === "private"
        if (name.startsWith("_") === privateMember) return
        context.report({
          node: key,
          message:
            (privateMember ? "Private" : "Public") +
            ("kind" in node ? " method" : " property") +
            (privateMember
              ? " should start with an underscore."
              : " should not start with an underscore."),
        })
      },
    }
  },
} satisfies Rule

import type {ESTree, Rule, Scope, SourceCode, Variable} from "@oxlint/plugins"
