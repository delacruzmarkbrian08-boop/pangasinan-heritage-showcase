/** Joins class names, skipping empty values: cx('a', false && 'b', 'c') → 'a c'. */
export function cx(...classNames: Array<string | false | null | undefined>): string {
  return classNames.filter(Boolean).join(' ');
}
