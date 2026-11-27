export class Store {
  constructor(private key: string) {}

  read() {
    return this.key
  }
}
