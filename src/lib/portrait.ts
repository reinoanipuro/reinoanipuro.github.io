import type { ImageMetadata } from 'astro';

/**
 * Optional profile photo: drop a file named `portrait.jpg` (or .jpeg/.png/.webp/.avif) into
 * src/assets/profile/ and it appears on the home page and About page. Without a file, the
 * pages render without a photo.
 */
const files = import.meta.glob<ImageMetadata>(
  '../assets/profile/portrait.{jpg,jpeg,png,webp,avif}',
  {
    eager: true,
    import: 'default',
  },
);

export const portrait: ImageMetadata | undefined = Object.values(files)[0];
