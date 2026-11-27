export class Reader {
  value = 1

  read() {
    const get = () => this.value
    return get()
  }
}
