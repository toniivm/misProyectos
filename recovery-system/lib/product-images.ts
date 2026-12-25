/**
 * Auto-loading image system.
 * Scans product folders and returns available images.
 * When you add images to public/images/{slug}/{folder}/,
 * they appear automatically — no code changes needed.
 */

export type ImageCategory = 'gallery' | 'lifestyle' | 'details' | 'package';

export type ProductImage = {
  src: string;
  alt: string;
  category: ImageCategory;
  index: number;
};

// Map of product slugs to their folder names
const SLUG_TO_FOLDER: Record<string, string> = {
  vision: 'vision',
  'vision-duo': 'vision',
  'vision-trio': 'vision',
};

// Lifestyle context labels per product (for placeholder alt text)
const LIFESTYLE_CONTEXTS: Record<string, string[]> = {
  vision: ['Conduciendo de noche', 'Vista lateral ampliada', 'Sobre gafas graduadas', 'Filtro amarillo UV400', 'Detalle de las lentes laterales', 'En la carretera con lluvia'],
};

// Package contents per product
const PACKAGE_ITEMS: Record<string, string[]> = {
  vision: ['Gafas Noctip', 'Manual de usuario'],
};

/**
 * Generate all possible image paths for a product.
 * Returns an object with arrays of paths per category.
 * These are "virtual" paths — the component checks which ones actually exist.
 */
export function getProductImagePaths(slug: string): Record<ImageCategory, string[]> {
  const folder = SLUG_TO_FOLDER[slug] ?? slug;

  return {
    gallery: Array.from({ length: 15 }, (_, i) => `/images/${folder}/gallery/${i + 1}.jpg`)
      .concat(Array.from({ length: 15 }, (_, i) => `/images/${folder}/gallery/${i + 1}.webp`))
      .concat(Array.from({ length: 15 }, (_, i) => `/images/${folder}/gallery/${i + 1}.png`)),
    lifestyle: Array.from({ length: 10 }, (_, i) => `/images/${folder}/lifestyle/${i + 1}.jpg`)
      .concat(Array.from({ length: 10 }, (_, i) => `/images/${folder}/lifestyle/${i + 1}.webp`))
      .concat(Array.from({ length: 10 }, (_, i) => `/images/${folder}/lifestyle/${i + 1}.png`)),
    details: Array.from({ length: 10 }, (_, i) => `/images/${folder}/details/${i + 1}.jpg`)
      .concat(Array.from({ length: 10 }, (_, i) => `/images/${folder}/details/${i + 1}.webp`))
      .concat(Array.from({ length: 10 }, (_, i) => `/images/${folder}/details/${i + 1}.png`)),
    package: Array.from({ length: 8 }, (_, i) => `/images/${folder}/package/${i + 1}.jpg`)
      .concat(Array.from({ length: 8 }, (_, i) => `/images/${folder}/package/${i + 1}.webp`))
      .concat(Array.from({ length: 8 }, (_, i) => `/images/${folder}/package/${i + 1}.png`)),
  };
}

/**
 * Get lifestyle context labels for a product.
 */
export function getLifestyleContexts(slug: string): string[] {
  return LIFESTYLE_CONTEXTS[slug] ?? LIFESTYLE_CONTEXTS.vision;
}

/**
 * Get package item labels for a product.
 */
export function getPackageItems(slug: string): string[] {
  return PACKAGE_ITEMS[slug] ?? PACKAGE_ITEMS.vision;
}

/**
 * Get the folder name for a product slug.
 */
export function getSlugFolder(slug: string): string {
  return SLUG_TO_FOLDER[slug] ?? slug;
}

/**
 * Legacy image paths from catalog (for backward compatibility).
 * Returns images from the old flat structure.
 */
export function getLegacyImages(slug: string): string[] {
  const legacyMap: Record<string, string[]> = {
    vision: [
      '/images/vision/vision-detail-night.jpg',
      '/images/vision/vision-detail-filter.jpg',
    ],
  };
  return legacyMap[slug] ?? [];
}
