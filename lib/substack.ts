import { getAllPosts } from "@/lib/blog"

const SUBSTACK_URL = "https://avnisharyanjha.substack.com"
const SUBSTACK_FEED_URL = `${SUBSTACK_URL}/feed`

export interface WritingPost {
  title: string
  description: string
  date: string
  url: string
  tags: string[]
}

function decodeXml(value: string) {
  return value
    .replace(/^<!\[CDATA\[|\]\]>$/g, "")
    .replace(/<[^>]*>/g, " ")
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([\da-f]+);/gi, (_, code) =>
      String.fromCodePoint(Number.parseInt(code, 16)),
    )
    .replace(/&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&gt;/g, ">")
    .replace(/&lt;/g, "<")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim()
}

function readTag(item: string, tag: string) {
  const escapedTag = tag.replace(":", "\\:")
  const match = item.match(
    new RegExp(`<${escapedTag}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${escapedTag}>`, "i"),
  )

  return match ? decodeXml(match[1]) : ""
}

function parseFeed(xml: string): WritingPost[] {
  const items = xml.match(/<item>[\s\S]*?<\/item>/gi) ?? []

  return items
    .map((item) => ({
      title: readTag(item, "title"),
      description: readTag(item, "description"),
      date: readTag(item, "pubDate"),
      url: readTag(item, "link"),
      tags: [...item.matchAll(/<category(?:\s[^>]*)?>([\s\S]*?)<\/category>/gi)]
        .map((match) => decodeXml(match[1]))
        .filter(Boolean),
    }))
    .filter((post) => post.title && post.url && post.date)
}

function localFallback(): WritingPost[] {
  return getAllPosts().map((post) => ({
    title: post.title,
    description: post.description,
    date: post.date,
    url: `/blog/${post.slug}`,
    tags: post.tags,
  }))
}

export async function getWritingPosts(): Promise<WritingPost[]> {
  try {
    const response = await fetch(SUBSTACK_FEED_URL, {
      next: { revalidate: 3600 },
      headers: { "User-Agent": "avnisharyanjha.com writing feed" },
      signal: AbortSignal.timeout(5000),
    })

    if (!response.ok) throw new Error(`Substack feed returned ${response.status}`)

    const posts = parseFeed(await response.text())
    return posts.length > 0 ? posts : localFallback()
  } catch {
    return localFallback()
  }
}

export { SUBSTACK_URL }
