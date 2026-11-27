const key = "_read"
export class Store {
  private [key]() {}

  read() {
    this[key]()
  }
}
