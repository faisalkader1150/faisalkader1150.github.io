const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Prefix only local absolute paths. External links, mail, phone and anchors stay intact. */
export function sitePath(value: string): string {
  if (!value.startsWith("/") || value.startsWith("//")) return value;
  const path = /^\/(?:about|research|experience|contact)$/.test(value) ? `${value}/` : value;
  return `${basePath}${path}`;
}
