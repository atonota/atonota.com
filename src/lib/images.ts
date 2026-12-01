// Build-time access to the photo registry: id -> imported image (for astro:assets) and its data.
// Unknown ids and registry entries without a file stop the build.
import type { ImageMetadata } from 'astro';
import registryText from '../data/images.yaml?raw';
import { parseRegistry } from './image-registry.mjs';

const files = import.meta.glob<ImageMetadata>('../assets/images/**/*.{jpg,jpeg,png,webp}', { eager: true, import: 'default' });

export interface Photo {
  id: string;
  src: ImageMetadata;
  alt: Record<string, string>;
  /** sharp crop position or strategy for cover crops (for example "attention", "north", "centre"). */
  crop: string;
}

const byId = new Map<string, Photo>();
for (const entry of parseRegistry(registryText)) {
  const src = files[`../assets/images/${entry.file}`];
  if (!src) throw new Error(`src/data/images.yaml: ${entry.id} names ${entry.file}, but the file is missing`);
  byId.set(entry.id, { id: entry.id, src, alt: entry.alt ?? {}, crop: entry.crop ?? 'attention' });
}

export function photo(id: string, where: string): Photo {
  const found = byId.get(id);
  if (!found) throw new Error(`${where}: unknown image id "${id}" (see src/data/images.yaml)`);
  return found;
}
