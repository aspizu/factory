export const read = () =>
  function inner(this: {value: number}) {
    return this.value
  }
