export function score(pattern: string, value: string) {
  return RegExp(pattern).test(value) ? 1 : 0
}
