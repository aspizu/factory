declare function cn(...classes: unknown[]): string
declare function clsx(...classes: unknown[]): string
declare let styles: {cn: typeof cn}
declare let size: number
declare let active: boolean

cn("flex", "gap-2", `p-${size}`, "", false, null)
cn(clsx("flex gap-2"), {"text-sm font-bold": true})
cn(active && "flex", active ? "gap-2" : "gap-4")
cn("p-" + size, "text-" + (active ? "blue" : "gray"))
cn((active ? "guard only" : "") && "flex")
styles.cn("flex gap-2")

export {cn, clsx}
