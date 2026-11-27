export function run(skip: boolean, visit: () => void) {
  guard: if (skip) {
    break guard
  } else {
    visit()
  }
}

export function stacked(skip: boolean, stop: boolean, visit: () => void) {
  outer: inner: if (skip) {
    if (stop) break inner
    break outer
  } else {
    visit()
  }
}
