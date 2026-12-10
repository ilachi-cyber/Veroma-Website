// Finds an image in src/assets by its file name, so Astro can resize and compress it at build time.
import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/**/*.{jpg,jpeg,png,webp,avif}', { eager: true });

export function asset(name?: string): ImageMetadata | undefined {
  if (!name) return undefined;
  const key = Object.keys(files).find((k) => k.endsWith('/' + name));
  return key ? files[key].default : undefined;
}
