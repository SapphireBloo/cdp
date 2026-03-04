import Link from 'next/link'

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#0E0504] text-[#EEEAE7]">
      <div className="mx-auto max-w-6xl px-5 py-12">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-semibold">Request a Quote</h1>
            <p className="mt-2 text-sm text-white/65">
              Tell us what you need — we’ll follow up ASAP.
            </p>
          </div>
          <Link href="/" className="text-sm text-white/80 hover:text-white">
            ← Back home
          </Link>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {/* Form */}
          <div className="rounded-3xl border border-white/10 bg-white/5 p-7">
            <form action="/api/quote" method="post" className="grid gap-4">
              <div className="grid gap-2">
                <label className="text-sm text-white/80">Name</label>
                <input
                  name="name"
                  required
                  className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm outline-none focus:border-white/25"
                  placeholder="Your name"
                />
              </div>

              <div className="grid gap-2 md:grid-cols-2">
                <div className="grid gap-2">
                  <label className="text-sm text-white/80">Phone</label>
                  <input
                    name="phone"
                    required
                    className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm outline-none focus:border-white/25"
                    placeholder="(205) 555-1234"
                  />
                </div>
                <div className="grid gap-2">
                  <label className="text-sm text-white/80">Email</label>
                  <input
                    name="email"
                    type="email"
                    className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm outline-none focus:border-white/25"
                    placeholder="you@email.com"
                  />
                </div>
              </div>

              <div className="grid gap-2 md:grid-cols-2">
                <div className="grid gap-2">
                  <label className="text-sm text-white/80">Truck</label>
                  <input
                    name="vehicle"
                    className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm outline-none focus:border-white/25"
                    placeholder="Year / Make / Model"
                  />
                </div>

                <div className="grid gap-2">
                  <label className="text-sm text-white/80">Service Type</label>
                  <select
                    name="service"
                    className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm outline-none focus:border-white/25"
                    defaultValue="diagnostics"
                  >
                    <option value="diagnostics">Diagnostics / Repair</option>
                    <option value="performance">Performance Install</option>
                    <option value="transmission">Transmission</option>
                    <option value="fleet">Fleet Service</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div className="grid gap-2">
                <label className="text-sm text-white/80">Details</label>
                <textarea
                  name="message"
                  required
                  rows={6}
                  className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm outline-none focus:border-white/25"
                  placeholder="Describe the issue or what you want installed…"
                />
              </div>

              <button
                type="submit"
                className="mt-2 rounded-full bg-[#980D11] px-7 py-3 text-sm font-semibold text-white hover:brightness-110"
              >
                Send Request
              </button>

              <p className="text-xs text-white/50">
                By submitting, you agree to be contacted by phone/text/email about your request.
              </p>
            </form>
          </div>

          {/* Info Card */}
          <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/10 to-white/5 p-7">
            <h2 className="text-xl font-semibold">Contact</h2>

            <div className="mt-5 grid gap-3 text-sm">
              <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                <div className="text-white/70">Phone</div>
                <a className="mt-1 block text-white hover:text-[#980D11]" href="tel:+12057526325">
                  (205) 752-6325
                </a>
              </div>

              <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                <div className="text-white/70">Hours</div>
                <div className="mt-1 text-white">Mon–Sat • 9:00 AM – 7:00 PM</div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                <div className="text-white/70">Location</div>
                <div className="mt-1 text-white">Northport, Alabama</div>
              </div>
            </div>

            <div className="mt-6 overflow-hidden rounded-3xl border border-white/10">
              <iframe
                title="Map"
                className="h-[320px] w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps?q=Crawford%20Diesel%20Performance%20Northport%20AL&output=embed"
              />
            </div>

            <div className="mt-6 flex gap-3">
              <a
                href="tel:+12057526325"
                className="flex-1 rounded-full bg-[#980D11] px-6 py-3 text-center text-sm font-semibold text-white hover:brightness-110"
              >
                Call Now
              </a>
              <a
                href="https://www.google.com/maps?q=Crawford%20Diesel%20Performance%20Northport%20AL"
                target="_blank"
                rel="noreferrer"
                className="flex-1 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-center text-sm font-semibold text-white hover:bg-white/10"
              >
                Directions
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}