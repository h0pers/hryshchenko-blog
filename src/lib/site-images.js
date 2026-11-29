// Images referenced from src/data/site.json (edited as "Site settings" in the
// CMS). site.json is a plain JSON import, not a content collection, so Astro's
// image() schema can't resolve its paths; this module does it by globbing
// src/assets/site/ and matching the stored path, which is relative to site.json.
import { getImage } from 'astro:assets'
import site from '@/data/site.json'

const images = import.meta.glob('/src/assets/site/*.{png,jpg,jpeg,webp}', { eager: true, import: 'default' })

/** "../assets/site/x.png" (relative to src/data/site.json) -> ImageMetadata. */
export function resolveSiteImage(path) {
  const key = decodeURI(new URL(path, 'file:///src/data/site.json').pathname)
  const image = images[key]
  if (!image) {
    throw new Error(`site.json references "${path}", but ${key} does not exist (PNG, JPEG or WebP expected).`)
  }
  return image
}

const pngSquare = (src, size) => getImage({ src, width: size, height: size, fit: 'cover', format: 'png' })

let faviconSet

/** Favicon sizes generated from the single uploaded site.favicon image. */
export function getFaviconSet() {
  faviconSet ??= (async () => {
    const src = resolveSiteImage(site.favicon)
    const [icon, appleTouch, icon192, icon512] = await Promise.all([32, 180, 192, 512].map((s) => pngSquare(src, s)))
    return { icon, appleTouch, icon192, icon512 }
  })()
  return faviconSet
}
