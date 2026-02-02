import {cva, type VariantProps} from 'class-variance-authority';
import {clsx, type ClassValue} from 'clsx';
import type {CSSProperties as ReactCSSProperties} from 'react';
import {twMerge as merge} from 'tw-merge';

/**
 * A helper function to merge class names.
 *
 * ```ts
 * cn('bg-blue-500 text-black', 'text-white'); // 'bg-blue-500 text-white'
 * ```
 */
export function cn(...inputs: ClassValue[]): string {
  return merge(clsx(inputs));
}

/**
 * A helper function to create a variant class name.
 *
 * ```ts
 * const button = variants({
 *   variant: {
 *     primary: 'bg-blue-500 text-white',
 *     secondary: 'bg-gray-500 text-white',
 *   },
 * });
 * button({ variant: 'primary' }); // 'bg-blue-500 text-white'
 * ```
 */
export const variants = cva;

export type {VariantProps};

// overrides the CSSProperties interface to include custom CSS variables.
declare module 'react' {
  interface CSSProperties extends ReactCSSProperties {
    [key: `--${string}`]: string | number | undefined;
  }
}
