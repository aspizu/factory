export function read(enabled: boolean, value: string) {
  if (enabled && /key/.test(value)) {
    return value
  }
  return ""
}
