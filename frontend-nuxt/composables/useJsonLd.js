/** Scripts JSON-LD legibles por Google (innerHTML, no children). */
export function jsonLdScript (data, key) {
  return {
    type: 'application/ld+json',
    key: key || undefined,
    innerHTML: typeof data === 'string' ? data : JSON.stringify(data)
  }
}

export function jsonLdScripts (schemas) {
  return schemas.map((schema, i) => jsonLdScript(schema, `ldjson-${i}`))
}
