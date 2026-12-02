// Site settings (src/data/site.json, edited as "Site settings" in the CMS).
// The CMS omits empty optional fields (output.omit_empty_optional_fields in
// src/cms/config.ts), so email, shareImage, twitter and links may be missing
// from the JSON. Import settings from here, never from site.json directly, so
// those keys are always typed as optional and `links` is always an array.
import raw from '@/data/site.json'

export interface SiteLink {
  label: string
  url: string
}

export interface SiteSettings {
  title: string
  description: string
  author: string
  /** Relative to src/data/site.json; resolve with resolveSiteImage(). */
  favicon: string
  email?: string
  /** Relative to src/data/site.json; resolve with resolveSiteImage(). */
  shareImage?: string
  twitter?: string
  links: SiteLink[]
}

const data: Partial<SiteSettings> = raw

const site: SiteSettings = {
  title: data.title ?? '',
  description: data.description ?? '',
  author: data.author ?? '',
  favicon: data.favicon ?? '',
  email: data.email || undefined,
  shareImage: data.shareImage || undefined,
  twitter: data.twitter || undefined,
  links: data.links ?? [],
}

export default site
