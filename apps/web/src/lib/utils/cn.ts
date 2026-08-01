import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Merge Tailwind classes intelligently.
 * - clsx: handles conditional classes
 * - tailwind-merge: deduplicates conflicting Tailwind classes (later wins)
 *
 * Usage: cn('px-2', condition && 'px-4', 'bg-panel') → 'px-4 bg-panel'
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
