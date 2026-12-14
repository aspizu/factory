declare function Box(props: {className: string | false}): null
declare function cn(...classes: unknown[]): string
declare let active: boolean
declare let classes: string | undefined

cn(active && "flex gap-2")
cn(active ? "flex gap-2" : "hidden")
cn(active ? "hidden" : "flex gap-2")
cn((active && "flex gap-2") || "hidden")
cn(classes ?? "flex gap-2")
cn("one" + (active ? " two" : ""))

export let conditional = <Box className={active ? "hidden" : "flex gap-2"} />
export let logical = <Box className={active && "flex gap-2"} />
export let fallback = <Box className={classes || "flex gap-2"} />
export let template = <Box className={`${active ? "flex gap-2" : "hidden"}`} />
export let concatenated = <Box className={"one " + (active ? "two" : "three")} />
