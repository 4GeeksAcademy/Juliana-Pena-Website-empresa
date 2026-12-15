/**
 * Searches for an element in an unsorted array.
 * Returns its index or -1 if it is not found.
 */
export function linearSearch<T>(
  items: T[],
  target: T
): number {
  return items.findIndex(item => item === target);
}

/**
 * Searches for an element in a sorted array.
 * Returns its index or -1 if it is not found.
 */
export function binarySearch(
  items: number[],
  target: number
): number {
  let left = 0;
  let right = items.length - 1;

  while (left <= right) {
    const middle = Math.floor((left + right) / 2);

    if (items[middle] === target) {
      return middle;
    }

    if (items[middle] < target) {
      left = middle + 1;
    } else {
      right = middle - 1;
    }
  }

  return -1;
}
