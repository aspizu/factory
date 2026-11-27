export function run(skip: boolean, visit: () => void) {
  guard: {
    if (skip) {
      break guard
    } else {
      visit()
    }
  }
}
