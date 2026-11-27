export function run(done: () => boolean, skip: () => boolean, visit: () => void) {
  for (;;) {
    if (done()) break
    if (skip()) continue
    visit()
  }
}
