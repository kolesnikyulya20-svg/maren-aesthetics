// content files name images by their path inside src/assets ("hero/hero-face.png"); this turns that into an import <Image /> can use
import type { ImageMetadata } from 'astro';

const assets = import.meta.glob<{ default: ImageMetadata }>('/src/assets/**/*.{png,jpg,jpeg,webp,avif}', { eager: true });

export function asset(path: string): ImageMetadata {
  const found = assets[`/src/assets/${path}`];
  if (!found) throw new Error(`Image not found in src/assets: ${path}`);
  return found.default;
}
