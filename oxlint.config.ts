import {defineConfig} from "./src/oxlint-config.ts"

export default defineConfig({
  ignorePatterns: ["test/fixtures/**"],
  jsPlugins: [{name: "aspizuism", specifier: "./src/lib/rules/index.ts"}],
})
