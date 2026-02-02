/**
 * A helper function to merge two arrays whose elements are of T type.
 * In case of nested arrays, the function will merge the arrays as per the `mergeArrays` function.
 * Given an array of objects, the function will merge the objects with the natural merge logic,
 * taking the left object as the base and the right object as the overrides, as per the `merge` function.
 *
 * ```ts
 * const left = [1, 2, { a: 1, b: 2 }];
 * const right = [3, 4, { b: 3, c: 4 }];
 * const result = mergeArrays(left, right);
 * // result is [1, 2, { a: 1, b: 3, c: 4 }]
 * ```
 *
 * This function works as a deep merge, merging the arrays _recursively_.
 * See the example below for a more detailed explanation.
 *
 * ```ts
 * const left = [1, 2, { a: 1, b: { c: 2, d: 3 } }];
 * const right = [3, 4, { b: { c: 4, e: 5 }, f: 6 }];
 * const result = mergeArrays(left, right);
 * // result is [1, 2, { a: 1, b: { c: 4, d: 3, e: 5 }, f: 6 }]
 * ```
 */
export function mergeArrays<T>(left: T[], right: T[]): T[] {
  const result: T[] = [];
  for (const item of left) {
    if (typeof item === 'object' && item !== null) {
      if (Array.isArray(item)) {
        result.push(
          ...mergeArrays(
            item,
            right.filter((i) => Array.isArray(i) && item.length === i.length)
          )
        );
      } else if (typeof item === 'object' && item !== null) {
        const matchingItem = right.find(
          (i): i is typeof item => typeof i === 'object' && i !== null && !Array.isArray(i)
        );
        if (matchingItem) {
          result.push(merge(item as T & object, matchingItem as T & object) as T);
        } else {
          result.push(item);
        }
      }
    } else {
      result.push(item);
    }
  }
  return result;
}

/**
 * A helper function to merge two objects of T type.
 * If the objects are arrays, the function will merge the arrays as per the `mergeArrays` function.
 * Given non-null objects, the function will merge the objects with the natural merge logic,
 * taking the left object as the base and the right object as the overrides.
 *
 * ```ts
 * const left = { a: 1, b: 2 };
 * const right = { b: 3, c: 4 };
 * const result = merge(left, right);
 * // result is { a: 1, b: 3, c: 4 }
 * ```
 *
 * This function works as a deep merge, merging the objects _recursively_.
 * See the example below for a more detailed explanation.
 *
 * ```ts
 * const left = { a: 1, b: { c: 2, d: 3 } };
 * const right = { b: { c: 4, e: 5 }, f: 6 };
 * const result = merge(left, right);
 * // result is { a: 1, b: { c: 4, d: 3, e: 5 }, f: 6 }
 * ```
 */
export function merge<L extends object, R extends object>(left: L, right: R): L {
  if (Array.isArray(left) && Array.isArray(right)) {
    return mergeArrays(left, right) as L;
  }
  if (typeof left !== 'object' || left === null || typeof right !== 'object' || right === null) {
    return right as unknown as L;
  }
  const result: Record<string, unknown> = {};
  for (const key of Object.keys(left)) {
    if (typeof left[key as keyof L] === 'object' && left[key as keyof L] !== null) {
      if (Array.isArray(left[key as keyof L])) {
        result[key] = mergeArrays(left[key as keyof L] as unknown[], right[key as keyof R] as unknown[]) as unknown[];
      } else {
        result[key] = merge(left[key as keyof L] as L & object, right[key as keyof R] as R & object) as L & object;
      }
    } else {
      result[key] = left[key as keyof L];
    }
  }
  for (const key in right) {
    if (typeof right[key as keyof R] === 'object' && right[key as keyof R] !== null) {
      if (Array.isArray(right[key as keyof R])) {
        result[key] = mergeArrays(
          right[key as keyof R] as unknown[],
          left[key as unknown as keyof L] as unknown[]
        ) as unknown[];
      } else {
        result[key] = merge(right[key as keyof R] as L & object, left[key as unknown as keyof L] as L & object) as L &
          object;
      }
    } else {
      result[key] = right[key];
    }
  }
  return result as L;
}
