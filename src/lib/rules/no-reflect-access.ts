let noReflectAccess: Rule = {
  createOnce(context) {
    return {
      MemberExpression(node) {
        let {object, property} = node
        if (object.type !== "Identifier" || object.name !== "Reflect") return
        let method = node.computed
          ? property.type === "Literal" && property.value
          : property.type === "Identifier" && property.name
        if (method !== "get" && method !== "set") return
        let sourceCode = context.sourceCode
        if (
          !sourceCode.isGlobalReference(object) &&
          !sourceCode
            .getScope(object)
            .through.some(
              (reference) =>
                reference.identifier === object && reference.resolved === null,
            )
        )
          return
        context.report({node, message: `Do not use Reflect.${method}.`})
      },
    }
  },
}

export default noReflectAccess

import type {Rule} from "@oxlint/plugins"
