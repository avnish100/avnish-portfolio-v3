import { getWritingPosts } from "@/lib/substack"
import { BlogPreviewClient } from "./blog-preview-client"

export async function BlogPreview() {
  const posts = await getWritingPosts()

  return <BlogPreviewClient posts={posts} />
}
