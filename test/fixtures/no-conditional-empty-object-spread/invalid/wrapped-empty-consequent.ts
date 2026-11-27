type Options = {a?: number}

export function build(enabled: boolean, opts: Options) {
  return {...((enabled ? ({} as Options) : opts) satisfies Options)}
}
