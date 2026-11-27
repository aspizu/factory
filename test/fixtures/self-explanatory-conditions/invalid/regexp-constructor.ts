export function read(pattern: string, value: string) {
  if (new RegExp(pattern).test(value)) {
    return value
  }
  return ""
}
