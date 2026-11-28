let importsAtEnd: Rule = {
  createOnce(context) {
    return {
      Program(node) {
        let hasLaterCode = false
        let hasLaterNonImport = false

        for (let index = node.body.length - 1; index >= 0; index--) {
          let statement = node.body[index]
          if (_isImportDeclaration(statement)) {
            if (hasLaterNonImport) {
              context.report({
                node: statement,
                message: "Move imports to the end of the file.",
              })
            }
            continue
          }

          hasLaterNonImport = true
          if (_isExportDeclaration(statement)) {
            if (hasLaterCode) {
              context.report({
                node: statement,
                message: "Move exports below the other code and above imports.",
              })
            }
            continue
          }

          hasLaterCode = true
        }
      },
    }
  },
}

function _isImportDeclaration(statement: ESTree.Program["body"][number]) {
  return (
    statement.type === "ImportDeclaration" ||
    statement.type === "TSImportEqualsDeclaration" ||
    (statement.type === "ExportNamedDeclaration" &&
      statement.declaration?.type === "TSImportEqualsDeclaration")
  )
}

function _isExportDeclaration(statement: ESTree.Program["body"][number]) {
  return (
    statement.type === "ExportNamedDeclaration" ||
    statement.type === "ExportDefaultDeclaration" ||
    statement.type === "ExportAllDeclaration" ||
    statement.type === "TSExportAssignment" ||
    statement.type === "TSNamespaceExportDeclaration"
  )
}

export default importsAtEnd

import type {ESTree, Rule} from "@oxlint/plugins"
