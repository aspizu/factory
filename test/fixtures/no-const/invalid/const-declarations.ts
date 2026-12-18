export const name = "factory"
export const prerender = true
const {length} = name
for (const letter of name) {
  console.log(letter, length)
}
