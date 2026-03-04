import Link from 'next/link'
import FadeIn from '@/components/FadeIn'
import ServiceCardsClient from './ServiceCardsClient'

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-[#0E0504] text-[#EEEAE7]">
      {/* Header */}
      <section className="border-b border-white/10 bg-black/30">
        <div className="mx-auto max-w-6xl px-5 py-12">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
                Services <span className="text-[#980D11]">built to last</span>
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/70 md:text-base">
                Diesel diagnostics, repairs, performance installs, and transmission work — done clean,
                done right, with clear communication from start to finish.
              </p>
            </div>

            <Link href="/" className="hidden text-sm text-white/80 hover:text-white md:block">
              ← Back home
            </Link>
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="tel:+12057526325"
              className="rounded-full bg-[#980D11] px-7 py-3 text-sm font-semibold text-white hover:brightness-110"
            >
              Call Now
            </a>
            <Link
              href="/contact"
              className="rounded-full border border-white/15 bg-white/5 px-7 py-3 text-sm font-semibold text-white hover:bg-white/10"
            >
              Request a Quote
            </Link>
          </div>
        </div>
      </section>

      {/* Service cards */}
      <FadeIn>
        <section className="mx-auto max-w-6xl px-5 py-12 md:py-16">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold">What we handle</h2>
              <p className="mt-2 text-sm text-white/65">
                Tap a card to see what’s included. Hover feels “premium” on desktop.
              </p>
            </div>
            <Link href="/" className="text-sm text-white/80 hover:text-white md:hidden">
              ← Back home
            </Link>
          </div>

          <div className="mt-7">
            <ServiceCardsClient />
          </div>
        </section>
      </FadeIn>

      {/* Process */}
      <FadeIn>
        <section className="mx-auto max-w-6xl px-5 pb-14 md:pb-20">
          <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/10 to-white/5 p-7 md:p-9">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <h3 className="text-2xl font-semibold">Our process</h3>
                <p className="mt-2 max-w-2xl text-sm text-white/65">
                  You always know what’s happening — and why — before we move forward.
                </p>
              </div>

              <div className="flex gap-3">
                <a
                  href="tel:+12057526325"
                  className="rounded-full bg-[#980D11] px-6 py-3 text-sm font-semibold text-white hover:brightness-110"
                >
                  Call
                </a>
                <Link
                  href="/contact"
                  className="rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
                >
                  Quote
                </Link>
              </div>
            </div>

            <div className="mt-7 grid gap-3 md:grid-cols-2">
              {[
                { n: '01', t: 'Diagnose', d: 'We identify the root issue — not the symptoms.' },
                { n: '02', t: 'Quote', d: 'Clear options and pricing before work begins.' },
                { n: '03', t: 'Repair / Install', d: 'Clean workmanship with attention to detail.' },
                { n: '04', t: 'Road Ready', d: 'Reliable results you can feel immediately.' },
              ].map((x) => (
                <div key={x.n} className="flex gap-4 rounded-2xl border border-white/10 bg-black/20 p-5">
                  <div className="w-12 shrink-0 text-lg font-semibold text-[#980D11]">{x.n}</div>
                  <div>
                    <div className="font-semibold">{x.t}</div>
                    <div className="mt-1 text-sm text-white/65">{x.d}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </FadeIn>

      {/* CTA strip */}
      <FadeIn>
        <section className="border-t border-white/10 bg-black/30">
          <div className="mx-auto max-w-6xl px-5 py-12">
            <div className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-center">
              <div>
                <h3 className="text-xl font-semibold">Not sure what you need?</h3>
                <p className="mt-2 text-sm text-white/65">
                  Call us or request a quote — we’ll point you in the right direction.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href="tel:+12057526325"
                  className="rounded-full bg-[#980D11] px-7 py-3 text-sm font-semibold text-white hover:brightness-110"
                >
                  Call Now
                </a>
                <Link
                  href="/contact"
                  className="rounded-full border border-white/15 bg-white/5 px-7 py-3 text-sm font-semibold text-white hover:bg-white/10"
                >
                  Request a Quote
                </Link>
              </div>
            </div>
          </div>
        </section>
      </FadeIn>
    </main>
  )
}