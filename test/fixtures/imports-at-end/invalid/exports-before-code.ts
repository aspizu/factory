export default "example"
export * from "../valid/imports-after-code.ts"
export function identity(value: string) {
  return value
}

identity("example")

export type Example = string
