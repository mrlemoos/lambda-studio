import {type DeepPartial, merge} from '@lambda-studio/isomorphic-helpers';
import type {Metadata, Viewport} from 'next';
import scale from 'tailwindcss/colors';

/** The primary colour of the application - takes from the Tailwind CSS orange scale. */
export const PRIMARY_COLOUR = scale.orange[500];
/** The primary colour of the application in dark mode - takes from the Tailwind CSS orange scale. */
export const PRIMARY_COLOUR_DARK = scale.orange[800];
/** The primary colour of the application in light mode - takes from the Tailwind CSS orange scale. */
export const PRIMARY_COLOUR_LIGHT = scale.orange[200];
/** The primary colour of the application in light mode - takes from the Tailwind CSS orange scale. */
export const PRIMARY_COLOUR_FOREGROUND = '#121212';

/** The title of the application - used in the SEO meta tags. */
export const TITLE = 'ƛ Studio';

/** The description of the application - used in the SEO meta tags. */
export const DESCRIPTION =
  'Big production companies close their doors for real indie filmmakers. ƛ (lambda) Studio goes from screenwriting to post-production.';

export const DEFAULT_METADATA: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
} as const;

export const DEFAULT_VIEWPORT: Viewport = {
  themeColor: PRIMARY_COLOUR,
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
} as const;

/**
 * A helper function to create a metadata object by merging the default metadata with the provided metadata.
 * See an example below:
 *
 * ```ts
 * // app/page.tsx
 * export const metadata = createMetadata({
 *   title: 'My Website',
 *   description: 'My website description',
 * });
 * ```
 */
export function createMetadata(metadata: DeepPartial<Metadata> = {}): Metadata {
  return merge(DEFAULT_METADATA, metadata);
}

/**
 * A helper function to create a viewport object by merging the default viewport with the provided viewport.
 * See an example below:
 *
 * ```ts
 * // app/page.tsx
 * export const viewport = createViewport({
 *   themeColor: 'blue',
 * });
 * ```
 */
export function createViewport(viewport: DeepPartial<Viewport> = {}): Viewport {
  return merge(DEFAULT_VIEWPORT, viewport);
}
