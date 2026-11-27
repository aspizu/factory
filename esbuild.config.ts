import {globSync} from "node:fs"

import {build} from "esbuild"

await build({
  entryPoints: globSync("src/**/*.ts", {exclude: ["**/*.d.ts"]}),
  outbase: "src",
  outdir: ".",
  platform: "node",
  format: "esm",
  bundle: true,
  minify: true,
  sourcemap: true,
  sourcesContent: false,
  packages: "external",
})
