declare function Box(props: {className: string}): null
declare function cn(...classes: string[]): string

export let quoted = <Box className="one two" />
export let braced = <Box className={"one two"} />
export let template = <Box className={`one\ttwo`} />
export let joined = <Box className={cn("one two")} />
