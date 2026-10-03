/**
 * Media discovery and asset resolution utility using Vite's glob import facility.
 * Supports jpg, jpeg, png, webp and svg formats.
 * Automatically sorts by filename (01-, 02-, 03-).
 *
 * In production: only real images in src/assets/galleries and src/assets/project-media are included.
 * Preview mode: activated ONLY when VITE_GALLERY_PREVIEW === 'true'.
 * Real media always overrides preview media.
 */

import {
  galleryConfigs,
  imageMetadataRegistry,
  GalleryItem
} from '../data/galleries';

// Glob imports for real media
const realGalleryModules = import.meta.glob<{ default: string }>(
  '/src/assets/galleries/**/*.{jpg,jpeg,png,webp,svg,JPG,JPEG,PNG,WEBP,SVG}',
  { eager: true }
);

const realProjectModules = import.meta.glob<{ default: string }>(
  '/src/assets/project-media/**/*.{jpg,jpeg,png,webp,svg,JPG,JPEG,PNG,WEBP,SVG}',
  { eager: true }
);

// Glob imports for preview stock media
const previewGalleryModules = import.meta.glob<{ default: string }>(
  '/src/assets/preview-media/galleries/**/*.{jpg,jpeg,png,webp,svg,JPG,JPEG,PNG,WEBP,SVG}',
  { eager: true }
);

const previewProjectModules = import.meta.glob<{ default: string }>(
  '/src/assets/preview-media/projects/**/*.{jpg,jpeg,png,webp,svg,JPG,JPEG,PNG,WEBP,SVG}',
  { eager: true }
);

// Explicitly parse preview mode flag (must strictly equal string 'true')
export const isPreviewEnabled: boolean = import.meta.env.VITE_GALLERY_PREVIEW === 'true';

const SUPPORTED_EXT_REGEX = /\.(jpe?g|png|webp|svg)$/i;

function parseFolderAndFilename(path: string): { folder: string; filename: string } {
  const parts = path.split('/');
  const filename = parts[parts.length - 1];
  const folder = parts[parts.length - 2];
  return { folder, filename };
}

function humaniseFilename(filename: string): string {
  const withoutExt = filename.replace(/\.[^/.]+$/, '');
  const withoutPrefix = withoutExt.replace(/^\d+[-_]?\s*/, '');
  const spaced = withoutPrefix.replace(/[-_]+/g, ' ').trim();
  if (!spaced) return 'Visual item';
  return spaced.charAt(0).toUpperCase() + spaced.slice(1);
}

function processModules(
  modules: Record<string, { default: string }>,
  type: 'activity' | 'project',
  isPreview: boolean
): Map<string, GalleryItem[]> {
  const map = new Map<string, GalleryItem[]>();

  for (const [path, mod] of Object.entries(modules)) {
    const { folder, filename } = parseFolderAndFilename(path);

    // Skip non-image files such as .gitkeep or README.md
    if (!SUPPORTED_EXT_REGEX.test(filename)) {
      continue;
    }

    const src = typeof mod === 'string' ? mod : mod.default;
    const folderMetadata = imageMetadataRegistry[folder] || {};
    const itemMeta = folderMetadata[filename] || {};

    let alt = itemMeta.alt;
    if (!alt) {
      const fallbackName = humaniseFilename(filename);
      alt = isPreview ? `Preview visual: ${fallbackName}` : fallbackName;
    }

    const caption = itemMeta.caption;

    const item: GalleryItem = {
      src,
      filename,
      alt,
      caption,
      isPreview,
      type
    };

    if (!map.has(folder)) {
      map.set(folder, []);
    }
    map.get(folder)!.push(item);
  }

  // Sort each list naturally by filename
  for (const items of map.values()) {
    items.sort((a, b) =>
      a.filename.localeCompare(b.filename, undefined, { numeric: true, sensitivity: 'base' })
    );
  }

  return map;
}

// Pre-process media maps
const realGalleriesMap = processModules(realGalleryModules, 'activity', false);
const realProjectsMap = processModules(realProjectModules, 'project', false);
const previewGalleriesMap = processModules(previewGalleryModules, 'activity', true);
const previewProjectsMap = processModules(previewProjectModules, 'project', true);

/**
 * Get images for a specific gallery or project identifier.
 * Returns an empty array if no images exist (or if preview mode is disabled and no real images exist).
 */
export function getGalleryItems(galleryId: string): GalleryItem[] {
  const config = galleryConfigs[galleryId];
  if (!config) {
    return [];
  }

  const isActivity = config.type === 'activity';
  const realMap = isActivity ? realGalleriesMap : realProjectsMap;
  const realItems = realMap.get(galleryId) || [];

  // Real items always take precedence
  if (realItems.length > 0) {
    return realItems;
  }

  // If preview is active and no real images exist, use preview items
  if (isPreviewEnabled) {
    const previewMap = isActivity ? previewGalleriesMap : previewProjectsMap;
    return previewMap.get(galleryId) || [];
  }

  return [];
}
