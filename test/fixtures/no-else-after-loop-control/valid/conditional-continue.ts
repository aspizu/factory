export function run(values: number[], skip: boolean, visit: (value: number) => void) {
  for (const value of values) {
    if (value < 0) {
      if (skip) continue
    } else {
      visit(value)
    }
  }
}
