// Web app manifest at /site.webmanifest: name and icons for "Add to Home
// Screen" on Android. Icons are generated from the Site settings favicon.
import site from '@/data/site.json'
import { getFaviconSet } from '@/lib/site-images'
import { url } from '@/lib/urls'

export async function GET() {
  const { icon192, icon512 } = await getFaviconSet()
  const manifest = {
    name: site.title,
    short_name: 'hryshchenko',
    start_url: url('/'),
    scope: url('/'),
    display: 'browser',
    theme_color: '#ffffff',
    background_color: '#ffffff',
    icons: [
      { src: icon192.src, sizes: '192x192', type: 'image/png' },
      { src: icon512.src, sizes: '512x512', type: 'image/png' },
    ],
  }
  return new Response(JSON.stringify(manifest, null, 2), {
    headers: { 'Content-Type': 'application/manifest+json' },
  })
}
