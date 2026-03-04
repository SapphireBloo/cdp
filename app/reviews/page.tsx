import { client } from '@/sanity/lib/client'
import { reviewsQuery } from '@/sanity/lib/queries'
import type { Review } from '@/types/sanity'
import Link from 'next/link'

function Stars({ rating = 5 }: { rating?: number }) {
  const r = Math.max(1, Math.min(5, Math.round(rating)))
  return (
    <div className="flex gap-1" aria-label={`${r} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className={i < r ? 'text-[#980D11]' : 'text-white/20'}>
          ★
        </span>
      ))}
    </div>
  )
}

export default async function ReviewsPage() {
  const items = await client.fetch<Review[]>(reviewsQuery)

  return (
    <main className="min-h-screen bg-[#0E0504] text-[#EEEAE7]">
      <div className="mx-auto max-w-4xl px-5 py-12">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-semibold">Reviews</h1>
            <p className="mt-2 text-sm text-white/65">Testimonials published from Studio.</p>
          </div>
          <Link href="/" className="text-sm text-white/80 hover:text-white">
            ← Back home
          </Link>
        </div>

        <div className="mt-8 grid gap-4">
          {items.map((r) => (
            <div key={r._id} className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <Stars rating={r.rating ?? 5} />
              <p className="mt-4 text-sm leading-relaxed text-white/70">{r.reviewText}</p>
              <div className="mt-5 text-sm font-semibold text-white">{r.customerName ?? 'Customer'}</div>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}