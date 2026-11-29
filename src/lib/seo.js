// Helpers shared by Seo.astro and the pages that add JSON-LD.
import { getImage } from 'astro:assets'
import site from '@/data/site.json'
import { resolveSiteImage } from '@/lib/site-images'

/** Absolute URL of a resized/cropped image, for meta tags and JSON-LD. */
export async function absoluteImageUrl(src, base, options) {
  const image = await getImage({ src, fit: 'cover', format: 'jpg', ...options })
  return new URL(image.src, base).href
}

/** The 1200x630 social-preview crop (centred; use Home "Share image" for a custom crop). */
export const shareImageUrl = (src, base) => absoluteImageUrl(src, base, { width: 1200, height: 630 })

/** Site settings "Default share image", or undefined when not set. */
export const defaultShareImage = () => (site.shareImage ? resolveSiteImage(site.shareImage) : undefined)

/** Site settings X handle as "@name", or undefined when not set. */
export function twitterHandle() {
  const handle = site.twitter?.trim().replace(/^@?/, '@')
  return handle && handle !== '@' ? handle : undefined
}

/** schema.org Person for the site author, linked to the footer profiles. */
export const authorPerson = (homeUrl) => ({
  '@type': 'Person',
  name: site.author,
  url: homeUrl,
  sameAs: site.links.map((link) => link.url),
})
