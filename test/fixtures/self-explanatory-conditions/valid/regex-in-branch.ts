export function matches(enabled: boolean, value: string) {
  return enabled ? /key/.test(value) : false
}
