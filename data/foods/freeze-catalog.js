/** Freeze catalog-owned JSON data, including nested nutrients and conversions. */
export function freezeCatalog(value, seen = new WeakSet()) {
  if (value === null || typeof value !== "object" || seen.has(value)) return value;
  seen.add(value);
  for (const child of Object.values(value)) freezeCatalog(child, seen);
  return Object.freeze(value);
}
