// eslint-disable-next-line @typescript-eslint/no-loss-of-precision
const MAX_JAVA_LONG_MAXIM = 9223372036854775807;

export const isInt = (v: string): boolean => /^-?[0-9]+$/.test(v);
export const isLong = (v: string): boolean => /^-?\d+$/.test(v);
export const isBoolean = (v: string): boolean => /^(true|false)$/.test(v);
export const isDouble = (v: string): boolean => /^\d*\.?\d+$/.test(v);
export const isString = (v: string): boolean =>
  (!isLong(v) && !isDouble(v) && !isBoolean(v)) || (isLong(v) && parseInt(v) > MAX_JAVA_LONG_MAXIM); // java long maxim,

export function sortAlphabeticallyAscending<T>(
  sortElement: Array<T>,
  sortParameter: string
): Array<T> {
  return sortElement.sort((firstElement, secondElement) =>
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    firstElement[sortParameter]?.localeCompare(secondElement[sortParameter])
  );
}

export function sanitizeGroupName(group: string) {
  return group.startsWith('/') ? group.substring(1) : group;
}

export function formatNumberWithSeparator(
  numberToFormat: number,
  separator = ',',
  limit = 3
): string {
  return numberToFormat
    .toString()
    .replace(new RegExp(`\\B(?<!\\.\\d*)(?=(\\d{${limit}})+(?!\\d))`, 'g'), separator);
}
