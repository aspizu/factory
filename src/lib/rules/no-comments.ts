import type {Rule} from "@oxlint/plugins"

let noComments: Rule = {
  createOnce(context) {
    return {
      Program(node) {
        for (let comment of node.comments) {
          let trimmed = comment.value.trim()
          if (comment.type !== "Line" && comment.type !== "Block") continue
          let isTypeScriptDirective =
            comment.type === "Line" &&
            /^\/\s*<(?:reference|amd-module|amd-dependency)\s/.test(comment.value)
          if (
            (comment.type === "Block" && trimmed.startsWith("*")) ||
            isTypeScriptDirective ||
            trimmed.startsWith("@ts-") ||
            trimmed.startsWith("eslint-") ||
            trimmed.startsWith("oxlint-") ||
            trimmed.startsWith("oxfmt-ignore") ||
            trimmed.startsWith("prettier-ignore") ||
            trimmed.startsWith("#region") ||
            trimmed.startsWith("#endregion") ||
            trimmed.toLowerCase().startsWith("todo") ||
            trimmed.toLowerCase().startsWith("fixme")
          )
            continue
          context.report({
            node: comment,
            message: "Comments are not allowed.",
          })
        }
      },
    }
  },
}

export default noComments
