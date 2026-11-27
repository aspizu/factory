export function read(value: string) {
  const matches = /key/.test(value)
  if (matches) {
    return value
  }
  return ""
}
