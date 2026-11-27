export function run(done: boolean, ready: boolean, value: number) {
  if (done) return
  if (ready) {
    return value
  }
  return 0
}
