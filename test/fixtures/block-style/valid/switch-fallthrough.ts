export function dispatch(key: number, run: () => void) {
  switch (key) {
    case 1:
    case 2: {
      run()
      break
    }
  }
}
