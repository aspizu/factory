let allowedPrefixes = [
  "@ts-",
  "eslint-",
  "oxlint-",
  "oxfmt-ignore",
  "prettier-ignore",
  "#region",
  "#endregion",
]

let noComments: Rule = {
  createOnce(context) {
    return {
      Program(node) {
        for (let comment of node.comments) {
          let trimmed = comment.value.trim()
          if (comment.type !== "Line" && comment.type !== "Block") continue
          if (comment.type === "Block" && trimmed.startsWith("*")) continue
          let isTypeScriptDirective =
            comment.type === "Line" &&
            /^\/\s*<(?:reference|amd-module|amd-dependency)\s/.test(comment.value)
          if (isTypeScriptDirective) continue
          if (allowedPrefixes.some((prefix) => trimmed.startsWith(prefix))) continue
          let lowercase = trimmed.toLowerCase()
          if (lowercase.startsWith("todo") || lowercase.startsWith("fixme")) continue
          context.report({node: comment, message: "Comments are not allowed."})
        }
      },
    }
  },
}

export default noComments

import type {Rule} from "@oxlint/plugins"
