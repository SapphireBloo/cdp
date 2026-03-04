import Link from 'next/link'
import { client } from '@/sanity/lib/client'
import { galleryQuery } from '@/sanity/lib/queries'
import type { GalleryItem } from '@/types/sanity'
import GalleryClient from './GalleryClient'

export default async function GalleryPage() {
  const items = await client.fetch<GalleryItem[]>(galleryQuery)

  return (
    <main className="min-h-screen bg-[#0E0504] text-[#EEEAE7]">
      <div className="mx-auto max-w-6xl px-5 py-12">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-semibold">Gallery</h1>
            <p className="mt-2 text-sm text-white/65">
              Filter builds by category. Click any photo to view full-screen.
            </p>
          </div>
          <Link href="/" className="text-sm text-white/80 hover:text-white">
            ← Back home
          </Link>
        </div>

        <div className="mt-8">
          <GalleryClient items={items} />
        </div>
      </div>
    </main>
  )
}