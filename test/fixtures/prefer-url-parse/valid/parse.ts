URL.parse("https://example.com")
URL.parse("/path", "https://example.com")
new URLSearchParams()

export function create(URL: new () => object) {
  return new URL()
}
