import type {ExternalPluginEntry} from "oxlint"

export function mergeUnique<T>(
  defaults: readonly T[] = [],
  overrides: readonly T[] = [],
): T[] {
  return [...new Set([...defaults, ...overrides])]
}

export function mergeIgnorePatterns(
  defaults: readonly string[] = [],
  overrides: readonly string[] = [],
): string[] {
  let patterns = new Set<string>()
  for (let pattern of [...defaults, ...overrides]) {
    patterns.delete(pattern)
    patterns.add(pattern)
  }
  return [...patterns]
}

export function mergeJsPlugins(
  defaults: readonly ExternalPluginEntry[] | null = [],
  overrides: readonly ExternalPluginEntry[] | null = [],
): ExternalPluginEntry[] | null {
  if (overrides === null) return null
  let plugins = new Map<string, ExternalPluginEntry>()
  for (let plugin of [...(defaults ?? []), ...overrides]) {
    plugins.set(typeof plugin === "string" ? plugin : plugin.name, plugin)
  }
  return [...plugins.values()]
}
