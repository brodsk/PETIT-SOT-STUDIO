/**
 * Serialize a value for embedding in <script type="application/ld+json">.
 * Escapes characters that could break out of the script element
 * (e.g. a title containing "</script>") while staying valid JSON:
 * parsers decode \u003c etc. back to the original characters.
 */
export function safeJsonLd(value: unknown): string {
  return JSON.stringify(value)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}
