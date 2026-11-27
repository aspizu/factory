export function build(enabled: boolean) {
  return {...(enabled ? {a: 1} : {})}
}
