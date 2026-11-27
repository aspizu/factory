export function run(enabled: boolean, disabled: boolean) {
  if (enabled) {
    return true
  }
  if (disabled) {
    return false
  }
  return null
}
