/**
 * Filters an array using a condition.
 */
export function filterCollection<T>(
  items: T[],
  predicate: (item: T) => boolean
): T[] {
  return items.filter(predicate);
}

/**
 * Sorts an array by a selected property.
 */
export function sortCollection<T>(
  items: T[],
  key: keyof T,
  direction: "asc" | "desc" = "asc"
): T[] {
  return [...items].sort((a, b) => {
    const first = a[key];
    const second = b[key];

    if (first === second) return 0;

    const result = first < second ? -1 : 1;

    return direction === "asc" ? result : -result;
  });
}
