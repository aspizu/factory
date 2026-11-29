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
  if (statement.type === "ExportNamedDeclaration") {
    return statement.declaration?.type === "TSImportEqualsDeclaration"
  }
  return (
    statement.type === "ImportDeclaration" ||
    statement.type === "TSImportEqualsDeclaration"
  )
}

function _isExportDeclaration(statement: ESTree.Program["body"][number]) {
  switch (statement.type) {
    case "ExportNamedDeclaration":
    case "ExportDefaultDeclaration":
    case "ExportAllDeclaration":
    case "TSExportAssignment":
    case "TSNamespaceExportDeclaration": {
      return true
    }
    default: {
      return false
    }
  }
}

export default importsAtEnd

import type {ESTree, Rule} from "@oxlint/plugins"
