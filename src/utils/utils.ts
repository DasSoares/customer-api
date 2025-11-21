// export function getKeyValuesStrings<T>(obj: T): string[] {
//   const arr: string[] = [];
//   obj.forEach(element => {

//   });
//   for (const key in obj) {
//     arr.push(`${key}=${(obj as any)[key]}`);
//   }
//   return arr;
// }

export function getKeyValuesStrings<Object>(obj: Object): string[] {
  return Object.entries(obj).map(
    ([key, value]) => `${key}=${value as string}`,
  );
}

export const getEvenNumbersUpTo10 = (): number[] =>
  Array.from({ length: 5 }, (_, i) => (i + 1) * 2);

/**
 * Método que retorna um array de números ímpares
 * @param length número de elementos no array
 * @example
 * getOddNumbersUpTo10(5) // retorna [1, 3, 5, 7, 9]
 * @returns array de números ímpares
 */
export const getOddNumbersUpTo10 = (length: number): number[] =>
  Array.from({ length: length }, (_, i) => i * 2 + 1);
