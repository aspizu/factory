declare function Box(props: {className: string; title?: string}): null
declare function cn(...classes: string[]): string
declare let classes: string

export let quoted = <Box className="one" title="one two" />
export let braced = <Box className={"one"} />
export let dynamic = <Box className={classes} />
export let joined = <Box className={cn("one", "two")} />
export let conditional = <Box className={classes === "one two" ? "one" : "two"} />
