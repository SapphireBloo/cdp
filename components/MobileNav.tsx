'use client'

import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'

export default function MobileNav() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const NavLink = ({ href, label }: { href: string; label: string }) => (
    <Link
      href={href}
      onClick={() => setOpen(false)}
      className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-base font-semibold text-white hover:bg-white/10"
    >
      {label}
      <span className="text-white/50">→</span>
    </Link>
  )

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white hover:bg-white/10 md:hidden"
        aria-label="Open menu"
      >
        Menu
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[200] bg-black/70 p-4 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(e) => {
              if (e.currentTarget === e.target) setOpen(false)
            }}
          >
            <motion.div
              className="ml-auto h-full w-full max-w-sm overflow-hidden rounded-3xl border border-white/10 bg-[#0E0504]"
              initial={{ x: 40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 40, opacity: 0 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
            >
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                <div className="text-sm font-semibold text-white">Crawford Diesel</div>
                <button
                  onClick={() => setOpen(false)}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm font-semibold text-white hover:bg-white/10"
                >
                  Close
                </button>
              </div>

              <div className="grid gap-3 p-5">
                <NavLink href="/" label="Home" />
                <NavLink href="/services" label="Services" />
                <NavLink href="/gallery" label="Gallery" />
                <NavLink href="/reviews" label="Reviews" />
                <NavLink href="/contact" label="Request a Quote" />

                <a
                  href="tel:+12057526325"
                  className="mt-2 rounded-2xl bg-[#980D11] px-4 py-4 text-center text-base font-semibold text-white hover:brightness-110"
                >
                  Call Now
                </a>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-white/65">
                  Mon–Sat • 9:00 AM – 7:00 PM
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}