declare function cn(...classes: string[]): string
declare let size: number
cn("p-2", "flex gap-2", "text-sm\tfont-bold")
// oxfmt-ignore
cn(" flex", "gap-2 ")
cn("flex\ngap-2")
cn(`flex gap-2`)
cn(`p-${size} text-sm`)
cn("flex gap-2" as const)

export {cn}
