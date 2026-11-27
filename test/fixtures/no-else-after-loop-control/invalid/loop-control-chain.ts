export function run(values: number[], visit: (value: number) => void) {
  for (const value of values) {
    if (value < 0) {
      break
    } else if (value === 0) {
      continue
    } else {
      visit(value)
    }
  }
}
