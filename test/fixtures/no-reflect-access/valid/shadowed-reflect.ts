export function readAndWrite(Reflect: {get(): number; set(value: number): void}) {
  Reflect.set(Reflect.get())
}
