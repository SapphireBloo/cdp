'use client'

import { useMemo, useState, useCallback, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import type { GalleryItem } from '@/types/sanity'

type Cat = 'all' | 'repair' | 'performance' | 'transmission' | 'fleet'

const catLabel: Record<Cat, string> = {
  all: 'All',
  repair: 'Repair',
  performance: 'Performance',
  transmission: 'Transmission',
  fleet: 'Fleet',
}

function safeCat(c?: string): Cat {
  if (c === 'repair' || c === 'performance' || c === 'transmission' || c === 'fleet') return c
  return 'all'
}

function dateLabel(iso?: string) {
  if (!iso) return ''
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ''
  return d.toLocaleDateString(undefined, { year: 'numeric', month: 'short' })
}

export default function GalleryClient({ items }: { items: GalleryItem[] }) {
  const [cat, setCat] = useState<Cat>('all')

  // Lightbox state
  const [isOpen, setIsOpen] = useState(false)
  const [activeItemId, setActiveItemId] = useState<string | null>(null)
  const [activeImageIndex, setActiveImageIndex] = useState(0)

  const normalized = useMemo(() => {
    return items.map((it) => ({
      ...it,
      _cat: safeCat(it.category),
      _images: (it.images ?? []).map((img) => img.asset?.url).filter(Boolean) as string[],
    }))
  }, [items])

  const filtered = useMemo(() => {
    if (cat === 'all') return normalized
    return normalized.filter((x) => x._cat === cat)
  }, [normalized, cat])

  const openLightbox = useCallback((itemId: string, imgIndex = 0) => {
    setActiveItemId(itemId)
    setActiveImageIndex(imgIndex)
    setIsOpen(true)
  }, [])

  const closeLightbox = useCallback(() => {
    setIsOpen(false)
  }, [])

  const activeItem = useMemo(() => {
    return normalized.find((x) => x._id === activeItemId) ?? null
  }, [normalized, activeItemId])

  const activeUrl = useMemo(() => {
    if (!activeItem) return null
    return activeItem._images[activeImageIndex] ?? null
  }, [activeItem, activeImageIndex])

  const nextImage = useCallback(() => {
    if (!activeItem) return
    setActiveImageIndex((i) => (i + 1) % Math.max(1, activeItem._images.length))
  }, [activeItem])

  const prevImage = useCallback(() => {
    if (!activeItem) return
    setActiveImageIndex((i) => {
      const len = Math.max(1, activeItem._images.length)
      return (i - 1 + len) % len
    })
  }, [activeItem])

  // Keyboard controls
  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox()
      if (e.key === 'ArrowRight') nextImage()
      if (e.key === 'ArrowLeft') prevImage()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, closeLightbox, nextImage, prevImage])

  return (
    <>
      {/* Filter chips */}
      <div className="flex flex-wrap gap-2">
        {(Object.keys(catLabel) as Cat[]).map((k) => {
          const active = cat === k
          return (
            <button
              key={k}
              onClick={() => setCat(k)}
              className={[
                'rounded-full px-4 py-2 text-sm font-semibold transition',
                active
                  ? 'bg-[#980D11] text-white'
                  : 'border border-white/10 bg-white/5 text-white/80 hover:bg-white/10',
              ].join(' ')}
            >
              {catLabel[k]}
            </button>
          )
        })}
      </div>

      {/* Animated grid */}
      <motion.div
        layout
        className="mt-6 grid gap-4 md:grid-cols-3 lg:grid-cols-4"
        transition={{ duration: 0.35 }}
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((item) => {
            const first = item._images[0] ?? null
            return (
              <motion.button
                key={item._id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.25 }}
                onClick={() => openLightbox(item._id, 0)}
                className="group overflow-hidden rounded-3xl border border-white/10 bg-white/5 text-left transition hover:scale-[1.01] hover:border-white/20"
              >
                <div className="relative aspect-[16/10]">
                  {first ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={first}
                      alt={item.title ?? 'Build'}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-white/40">
                      No image
                    </div>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/80">
                      {catLabel[item._cat]}
                    </span>
                    <span className="text-xs text-white/65">{dateLabel(item.date)}</span>
                  </div>
                </div>

                <div className="p-4">
                  <div className="font-semibold text-white">{item.title ?? 'Build'}</div>
                  <div className="mt-1 line-clamp-2 text-sm text-white/65">
                    {item.description ?? 'Click to view photos.'}
                  </div>
                </div>
              </motion.button>
            )
          })}
        </AnimatePresence>
      </motion.div>

      {/* Lightbox */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(e) => {
              // click background closes
              if (e.currentTarget === e.target) closeLightbox()
            }}
          >
            <motion.div
              className="relative w-full max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-[#0E0504]"
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.98, opacity: 0 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
            >
              {/* Top bar */}
              <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3">
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold text-white">
                    {activeItem?.title ?? 'Build'}
                  </div>
                  <div className="text-xs text-white/60">
                    {activeItem ? catLabel[activeItem._cat] : ''}{' '}
                    {activeItem?.date ? `• ${dateLabel(activeItem.date)}` : ''}
                  </div>
                </div>

                <button
                  onClick={closeLightbox}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm font-semibold text-white hover:bg-white/10"
                >
                  Close
                </button>
              </div>

              {/* Image */}
              <div className="relative bg-black">
                <div className="relative aspect-[16/9]">
                  {activeUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={activeUrl}
                      alt="Build photo"
                      className="h-full w-full object-contain"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-white/40">
                      No image
                    </div>
                  )}
                </div>

                {/* Prev/Next */}
                <div className="absolute inset-y-0 left-0 flex items-center">
                  <button
                    onClick={prevImage}
                    className="m-3 rounded-full border border-white/10 bg-black/40 px-4 py-3 text-sm font-semibold text-white hover:bg-black/60"
                    aria-label="Previous image"
                  >
                    ←
                  </button>
                </div>
                <div className="absolute inset-y-0 right-0 flex items-center">
                  <button
                    onClick={nextImage}
                    className="m-3 rounded-full border border-white/10 bg-black/40 px-4 py-3 text-sm font-semibold text-white hover:bg-black/60"
                    aria-label="Next image"
                  >
                    →
                  </button>
                </div>
              </div>

              {/* Thumbnails (if multiple) */}
              {activeItem && activeItem._images.length > 1 && (
                <div className="border-t border-white/10 p-3">
                  <div className="flex gap-2 overflow-x-auto">
                    {activeItem._images.map((u, i) => {
                      const active = i === activeImageIndex
                      return (
                        <button
                          key={u}
                          onClick={() => setActiveImageIndex(i)}
                          className={[
                            'relative h-16 w-24 shrink-0 overflow-hidden rounded-xl border',
                            active ? 'border-white/40' : 'border-white/10',
                          ].join(' ')}
                          aria-label={`Image ${i + 1}`}
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={u} alt="" className="h-full w-full object-cover" />
                        </button>
                      )
                    })}
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}