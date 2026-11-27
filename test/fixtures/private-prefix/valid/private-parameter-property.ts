export class Store {
  constructor(private _key: string) {}

  get key() {
    return this._key
  }
}
