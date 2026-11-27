export function read(RegExp: (pattern: string) => boolean, pattern: string) {
  if (RegExp(pattern)) {
    return pattern
  }
  return ""
}
