/**
 * Counts the number of elements for each category.
 */
export function countBy<T, K extends string | number>(
  items: T[],
  getCategory: (item: T) => K
): Record<K, number> {
  return items.reduce((result, item) => {
    const category = getCategory(item);
    result[category] = (result[category] || 0) + 1;
    return result;
  }, {} as Record<K, number>);
}

/**
 * Calculates the sum of numeric values.
 */
export function sumValues(items: number[]): number {
  return items.reduce((total, value) => total + value, 0);
}

/**
 * Returns the maximum numeric value.
 */
export function getMaximum(items: number[]): number | undefined {
  return items.length === 0 ? undefined : Math.max(...items);
}

/**
 * Returns the minimum numeric value.
 */
export function getMinimum(items: number[]): number | undefined {
  return items.length === 0 ? undefined : Math.min(...items);
}

/**
 * Calculates the average of numeric values.
 */
export function calculateAverage(items: number[]): number | undefined {
  if (items.length === 0) return undefined;
  return sumValues(items) / items.length;
}
