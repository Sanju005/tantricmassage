import type { ImageMetadata } from 'astro';

/** Images copied from the WordPress uploads and converted to WebP (src/assets/uploads/<year>/<month>/<name>.webp). */
const IMAGES = import.meta.glob<{ default: ImageMetadata }>('/src/assets/uploads/**/*.webp', { eager: true });

export function uploadImage(key: string): ImageMetadata {
  const path = '/src/assets/uploads/' + key.replace(/\.(jpe?g|png|webp|gif)$/i, '') + '.webp';
  const mod = IMAGES[path];
  if (!mod) throw new Error(`Image not found: ${path}`);
  return mod.default;
}
