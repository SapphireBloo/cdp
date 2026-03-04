// app/page.tsx
import Image from 'next/image'
import Link from 'next/link'
import { client } from '@/sanity/lib/client'
import { featuredGalleryQuery, featuredReviewsQuery } from '@/sanity/lib/queries'
import type { GalleryItem, Review } from '@/types/sanity'
import FadeIn from '@/components/FadeIn'
import MobileNav from '@/components/MobileNav'
import FeaturedBuildsClient from './FeaturedBuildsClient'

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

export default async function HomePage() {
  const [featuredGallery, featuredReviews] = await Promise.all([
    client.fetch<GalleryItem[]>(featuredGalleryQuery),
    client.fetch<Review[]>(featuredReviewsQuery),
  ])

  return (
    <main className="min-h-screen bg-[#0E0504] text-[#EEEAE7]">
      {/* Top Nav */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0E0504]/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <Link href="/" className="flex items-center gap-3">
            <div className="relative h-10 w-10 overflow-hidden rounded-full border border-white/10 bg-black/40">
              <Image
                src="/logo.png"
                alt="Crawford Diesel Performance"
                fill
                className="object-contain p-1"
                priority
              />
            </div>
            <div className="leading-tight">
              <div className="text-sm font-semibold tracking-wide">Crawford Diesel Performance</div>
              <div className="text-xs text-white/60">Northport, AL • “From Mild To Wild”</div>
            </div>
          </Link>

          {/* Desktop nav + Mobile menu */}
          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-6 md:flex">
              <Link className="text-sm text-white/80 hover:text-white" href="/services">
                Services
              </Link>
              <Link className="text-sm text-white/80 hover:text-white" href="/gallery">
                Gallery
              </Link>
              <Link className="text-sm text-white/80 hover:text-white" href="/reviews">
                Reviews
              </Link>
              <Link className="text-sm text-white/80 hover:text-white" href="/contact">
                Contact
              </Link>
              <a
                href="tel:+12057526325"
                className="rounded-full bg-[#980D11] px-4 py-2 text-sm font-semibold text-white shadow-[0_0_0_1px_rgba(255,255,255,0.10)] hover:brightness-110"
              >
                Call Now
              </a>
            </div>

            <MobileNav />
          </div>
        </div>
      </header>

      {/* Cinematic Hero (place image at public/images/hero.jpg) */}
      <section className="relative h-[640px] w-full overflow-hidden sm:h-[680px]">
        {/* Background image */}
        <div className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/hero.jpg" alt="Diesel shop hero" className="h-full w-full object-cover" />
        </div>

        {/* Overlays */}
        <div className="absolute inset-0 bg-black/70" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/70 to-[#0E0504]" />
        <div className="absolute -top-24 left-1/2 h-[640px] w-[640px] -translate-x-1/2 rounded-full bg-[#980D11] blur-[190px] opacity-35" />

        {/* Content */}
        <div className="relative mx-auto flex h-full max-w-6xl flex-col justify-center px-5">
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-white/75">
            Diesel Repair • Performance Installs • Transmission
          </div>

          {/* Mobile-tuned sizes */}
          <h1 className="mt-5 max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl md:text-6xl">
            Diesel performance <span className="text-[#980D11]">done right</span> — built to last.
          </h1>

          <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base md:text-lg">
            From diagnostics to upgrades, we keep your truck reliable, powerful, and road-ready. Clean installs.
            Clear communication. No guesswork.
          </p>

          {/* Better tap targets + active feedback */}
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="tel:+12057526325"
              className="rounded-full bg-[#980D11] px-7 py-3 text-sm font-semibold text-white transition hover:brightness-110 active:scale-[0.98]"
            >
              Call for Availability
            </a>
            <Link
              href="/contact"
              className="rounded-full border border-white/20 bg-white/5 px-7 py-3 text-sm font-semibold text-white transition hover:bg-white/10 active:scale-[0.98]"
            >
              Request a Quote
            </Link>
            <Link
              href="/gallery"
              className="rounded-full border border-white/10 px-7 py-3 text-sm font-semibold text-white/85 transition hover:text-white hover:bg-white/5 active:scale-[0.98]"
            >
              View Builds
            </Link>
          </div>

          {/* Info chips */}
          <div className="mt-10 grid max-w-2xl grid-cols-2 gap-4 text-sm text-white/75 md:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="text-white">Mon–Sat</div>
              <div className="text-white/60">9:00 AM – 7:00 PM</div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="text-white">Location</div>
              <div className="text-white/60">Northport, AL</div>
            </div>
            <div className="hidden rounded-2xl border border-white/10 bg-white/5 p-4 md:block">
              <div className="text-white">Specialty</div>
              <div className="text-white/60">Repair + Performance</div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bar (Fade in) */}
      <FadeIn>
        <section className="border-y border-white/10 bg-black/30">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-5 py-10 text-center md:grid-cols-4 md:gap-6">
            {[
              { big: '10+', small: 'Years Experience' },
              { big: '1000+', small: 'Repairs Completed' },
              { big: '5★', small: 'Customer Focus' },
              { big: 'Fast', small: 'Turnaround' },
            ].map((x) => (
              <div key={x.small} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <p className="text-3xl font-semibold text-[#980D11]">{x.big}</p>
                <p className="mt-1 text-sm text-white/70">{x.small}</p>
              </div>
            ))}
          </div>
        </section>
      </FadeIn>

      {/* Services + Process (Fade in) */}
      <FadeIn>
        <section className="mx-auto max-w-6xl px-5 py-14 md:py-20">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/10 to-white/5 p-7 shadow-[0_20px_80px_rgba(0,0,0,0.55)]">
              <h2 className="text-2xl font-semibold">What we do</h2>
              <p className="mt-3 text-sm text-white/65">
                Built around quality work and clean installs — whether it’s daily reliability or a full performance setup.
              </p>

              <div className="mt-6 grid gap-3">
                {[
                  { t: 'Diesel Diagnostics & Repair', d: 'Accurate troubleshooting and dependable repairs.' },
                  { t: 'Performance Part Installs', d: 'From mild builds to wild setups — done clean.' },
                  { t: 'Transmission Repairs', d: 'Service and repair support to keep power on the ground.' },
                  { t: 'Fleet Service (Optional)', d: 'Keep work trucks moving with consistent maintenance.' },
                ].map((s) => (
                  <div key={s.t} className="rounded-2xl border border-white/10 bg-black/20 p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="font-semibold">{s.t}</div>
                        <div className="mt-1 text-sm text-white/65">{s.d}</div>
                      </div>
                      <div className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#980D11]" />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6">
                <Link
                  href="/services"
                  className="inline-flex rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 active:scale-[0.98] transition"
                >
                  Explore Services →
                </Link>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-7">
              <h3 className="text-xl font-semibold">How it works</h3>
              <div className="mt-5 grid gap-3">
                {[
                  { n: '01', t: 'Diagnose', d: 'We identify the root issue — not the symptoms.' },
                  { n: '02', t: 'Quote', d: 'Clear options and pricing before we start.' },
                  { n: '03', t: 'Repair / Upgrade', d: 'Clean workmanship with attention to detail.' },
                  { n: '04', t: 'Road Ready', d: 'Reliable results you can feel immediately.' },
                ].map((x) => (
                  <div key={x.n} className="flex gap-4 rounded-2xl border border-white/10 bg-black/20 p-4">
                    <div className="w-12 shrink-0 text-lg font-semibold text-[#980D11]">{x.n}</div>
                    <div>
                      <div className="font-semibold">{x.t}</div>
                      <div className="mt-1 text-sm text-white/65">{x.d}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="rounded-full bg-[#980D11] px-6 py-3 text-sm font-semibold text-white hover:brightness-110 active:scale-[0.98] transition"
                >
                  Get a Quote
                </Link>
                <a
                  href="tel:+12057526325"
                  className="rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 active:scale-[0.98] transition"
                >
                  Call Now
                </a>
              </div>
            </div>
          </div>
        </section>
      </FadeIn>

      {/* Featured Builds (Fade in + clickable lightbox) */}
      <FadeIn>
        <section className="mx-auto max-w-6xl px-5 pb-10">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold">Featured Builds</h2>
              <p className="mt-2 text-sm text-white/65">Click any build to view full-screen.</p>
            </div>
            <Link href="/gallery" className="text-sm text-white/80 hover:text-white">
              View all →
            </Link>
          </div>

          <div className="mt-6">
            <FeaturedBuildsClient items={featuredGallery} />
          </div>
        </section>
      </FadeIn>

      {/* Reviews (Fade in) */}
      <FadeIn>
        <section className="mx-auto max-w-6xl px-5 pb-24">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold">Customer Reviews</h2>
              <p className="mt-2 text-sm text-white/65">Managed in Studio.</p>
            </div>
            <Link href="/reviews" className="text-sm text-white/80 hover:text-white">
              Read all →
            </Link>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featuredReviews?.map((r) => (
              <div
                key={r._id}
                className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_16px_60px_rgba(0,0,0,0.35)]"
              >
                <Stars rating={r.rating ?? 5} />
                <p className="mt-4 text-sm leading-relaxed text-white/70">{r.reviewText}</p>
                <div className="mt-5 text-sm font-semibold text-white">{r.customerName ?? 'Customer'}</div>
              </div>
            ))}
          </div>

          {/* Final CTA */}
          <div className="mt-10 rounded-3xl border border-white/10 bg-gradient-to-b from-white/10 to-white/5 p-8">
            <div className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-center">
              <div>
                <h3 className="text-xl font-semibold">Ready to get it handled?</h3>
                <p className="mt-2 text-sm text-white/65">
                  Call now or request a quote — we’ll get you road-ready.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href="tel:+12057526325"
                  className="rounded-full bg-[#980D11] px-6 py-3 text-sm font-semibold text-white hover:brightness-110 active:scale-[0.98] transition"
                >
                  Call Now
                </a>
                <Link
                  href="/contact"
                  className="rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 active:scale-[0.98] transition"
                >
                  Request a Quote
                </Link>
              </div>
            </div>
          </div>

          {/* Mobile sticky bar (safe-area aware) */}
          <div className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] left-0 right-0 z-50 mx-auto w-full max-w-md px-4 md:hidden">
            <div className="flex gap-3 rounded-2xl border border-white/10 bg-[#0E0504]/85 p-3 backdrop-blur">
              <a
                href="tel:+12057526325"
                className="flex-1 rounded-xl bg-[#980D11] py-3 text-center text-sm font-semibold text-white active:scale-[0.98] transition"
              >
                Call
              </a>
              <Link
                href="/contact"
                className="flex-1 rounded-xl border border-white/15 bg-white/5 py-3 text-center text-sm font-semibold text-white hover:bg-white/10 active:scale-[0.98] transition"
              >
                Quote
              </Link>
            </div>
          </div>
        </section>
      </FadeIn>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-black/30">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 md:flex-row md:items-center md:justify-between">
          <div className="text-sm text-white/60">
            © {new Date().getFullYear()} Crawford Diesel Performance. All rights reserved.
          </div>
          <div className="flex flex-wrap gap-5 text-sm">
            <Link className="text-white/70 hover:text-white" href="/services">
              Services
            </Link>
            <Link className="text-white/70 hover:text-white" href="/gallery">
              Gallery
            </Link>
            <Link className="text-white/70 hover:text-white" href="/reviews">
              Reviews
            </Link>
            <Link className="text-white/70 hover:text-white" href="/contact">
              Contact
            </Link>
          </div>
        </div>
      </footer>
    </main>
  )
}