// RSS feed at /blog/rss.xml (same URL as the old Django feed): latest 20 posts.
import rss from '@astrojs/rss'
import site from '@/data/site.json'
import { getPublishedPosts } from '@/lib/posts'
import { getFaviconSet } from '@/lib/site-images'
import { postUrl, url } from '@/lib/urls'

const FEED_LIMIT = 20

const escapeXml = (s) =>
  s.replace(/[<>&'"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' })[c])

export async function GET(context) {
  const posts = (await getPublishedPosts()).slice(0, FEED_LIMIT)
  const siteUrl = new URL(url('/'), context.site).href
  // Channel <image>: the icon feed readers show next to the feed.
  const { icon512 } = await getFaviconSet()
  const image = `<image><url>${escapeXml(new URL(icon512.src, context.site).href)}</url><title>${escapeXml(site.title)}</title><link>${escapeXml(siteUrl)}</link></image>`
  return rss({
    title: site.title,
    description: site.description,
    site: siteUrl,
    customData: image,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.excerpt,
      link: postUrl(post),
      pubDate: post.data.date,
      author: site.author,
      categories: post.data.tags,
    })),
  })
}
