import { prisma } from '@/lib/db'
import Link from 'next/link'
import { Calendar, Tag } from 'lucide-react'

export const dynamic = 'force-dynamic'

async function getNews() {
  try {
    const news = await prisma.newsPost.findMany({
      orderBy: [
        { isPinned: 'desc' },
        { publishedAt: 'desc' },
      ],
      take: 20,
    })
    return news
  } catch (error) {
    console.error('Failed to fetch news:', error)
    return []
  }
}

export default async function NewsPage() {
  const news = await getNews()

  return (
    <div className="pt-20">
      <section className="py-16 bg-gradient-to-br from-forest to-forest-light text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">
            News & Announcements
          </h1>
          <p className="text-xl text-cream-light max-w-3xl mx-auto">
            Stay updated with the latest news from Hyperflora SACCO
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {news.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {news.map((post) => (
                <article
                  key={post.id}
                  className="bg-cream rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow"
                >
                  {post.isPinned && (
                    <div className="bg-gold px-4 py-2 text-ink text-sm font-semibold">
                      📌 Pinned Announcement
                    </div>
                  )}
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-3 text-sm text-muted">
                      <span className="flex items-center gap-1">
                        <Tag className="h-4 w-4" />
                        {post.category}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {new Date(post.publishedAt).toLocaleDateString('en-KE', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                        })}
                      </span>
                    </div>
                    <h2 className="text-xl font-sub font-semibold text-forest mb-2">
                      {post.title}
                    </h2>
                    <p className="text-muted mb-4 line-clamp-3">{post.excerpt}</p>
                    <Link
                      href={`/news/${post.slug}`}
                      className="text-gold font-medium hover:underline"
                    >
                      Read More →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted text-lg">No news articles available at the moment.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
