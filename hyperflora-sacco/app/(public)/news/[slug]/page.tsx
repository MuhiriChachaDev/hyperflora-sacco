import { prisma } from '@/lib/db'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Calendar, Tag, ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'

export const dynamic = 'force-dynamic'

async function getNewsPost(slug: string) {
  try {
    const post = await prisma.newsPost.findUnique({
      where: { slug },
    })
    return post
  } catch (error) {
    return null
  }
}

export default async function NewsPostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = await getNewsPost(slug)

  if (!post) {
    notFound()
  }

  return (
    <div className="pt-20">
      <article className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Button variant="ghost" asChild className="mb-6">
            <Link href="/news">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to News
            </Link>
          </Button>

          <div className="flex items-center gap-4 mb-4 text-sm text-muted">
            <span className="flex items-center gap-1 px-3 py-1 bg-gold/20 text-gold rounded-full font-semibold">
              <Tag className="h-4 w-4" />
              {post.category}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              {new Date(post.publishedAt).toLocaleDateString('en-KE', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl font-heading font-bold text-forest mb-6">
            {post.title}
          </h1>

          <div className="prose prose-lg max-w-none">
            <div className="text-xl text-muted mb-8 italic border-l-4 border-gold pl-4">
              {post.excerpt}
            </div>

            <div
              className="text-muted leading-relaxed whitespace-pre-wrap"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          </div>
        </div>
      </article>
    </div>
  )
}
