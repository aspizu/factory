function _isAstroPrerenderExport(node: ESTree.VariableDeclaration, filename: string) {
  if (!filename.endsWith(".astro")) return false
  let parent = node.parent
  if (parent.type !== "ExportNamedDeclaration") return false
  if (parent.parent.type !== "Program") return false
  if (node.declarations.length !== 1) return false
  let [{id, init}] = node.declarations
  if (id.type !== "Identifier" || id.name !== "prerender") return false
  return init?.type === "Literal" && typeof init.value === "boolean"
}

let noConst: Rule = {
  createOnce(context) {
    return {
      VariableDeclaration(node) {
        if (_isAstroPrerenderExport(node, context.filename)) {
          if (node.kind !== "let" && node.kind !== "var") return
          context.report({
            node,
            message:
              "Use const for prerender. Astro does not recognize let or var for this export.",
          })
          return
        }
        if (node.kind !== "const") return
        context.report({node, message: "Use let for variable declarations."})
      },
    }
  },
}

export default noConst

import type {ESTree, Rule} from "@oxlint/plugins"
