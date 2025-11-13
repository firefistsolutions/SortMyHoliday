/**
 * Utility function to merge class names
 * Similar to clsx or classnames
 */

type ClassValue = string | number | boolean | undefined | null;

export function cn(...classes: (ClassValue | ClassValue[])[]): string {
  return classes
    .flat()
    .filter((cls): cls is string => Boolean(cls))
    .join(' ');
}

