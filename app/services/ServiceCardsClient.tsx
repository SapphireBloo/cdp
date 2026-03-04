'use client'

import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

type Service = {
  key: string
  title: string
  subtitle: string
  bullets: string[]
  note?: string
}

const services: Service[] = [
  {
    key: 'diagnostics',
    title: 'Diesel Diagnostics & Repair',
    subtitle: 'Accurate troubleshooting. Dependable fixes.',
    bullets: [
      'Check engine / drivability diagnostics',
      'Fuel system + air system troubleshooting',
      'Cooling system repairs',
      'Electrical and sensor issues',
      'Leak checks + reliability fixes',
    ],
    note: 'We focus on root-cause diagnosis — not parts-cannon guessing.',
  },
  {
    key: 'performance',
    title: 'Performance Installs',
    subtitle: 'From mild to wild — done clean.',
    bullets: [
      'Turbo / intercooler / piping installs',
      'Intake / exhaust / emissions-compliant upgrades (as applicable)',
      'Lift pumps and supporting mods',
      'Boost / EGT gauges and monitoring',
      'Build planning for your goals',
    ],
  },
  {
    key: 'transmission',
    title: 'Transmission Service & Repair',
    subtitle: 'Keep power on the ground.',
    bullets: [
      'Transmission diagnostics',
      'Service and repairs',
      'Supporting upgrades for power builds',
      'Drivetrain checks (as needed)',
      'Clear recommendations before work begins',
    ],
  },
  {
    key: 'fleet',
    title: 'Fleet Maintenance (Optional)',
    subtitle: 'Keep work trucks moving.',
    bullets: [
      'Maintenance planning',
      'Reliability inspections',
      'Downtime-focused scheduling',
      'Consistent communication',
      'Priority service options (if offered)',
    ],
  },
]

function Icon({ kind }: { kind: string }) {
  // Minimal “premium” icon treatment without extra libraries
  const label =
    kind === 'diagnostics' ? 'D' :
    kind === 'performance' ? 'P' :
    kind === 'transmission' ? 'T' :
    'F'
  return (
    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-black/30 text-lg font-semibold text-[#980D11]">
      {label}
    </div>
  )
}

export default function ServiceCardsClient() {
  const [openKey, setOpenKey] = useState<string | null>(services[0]?.key ?? null)

  const active = useMemo(() => services.find((s) => s.key === openKey) ?? null, [openKey])

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {/* Card grid */}
      <div className="grid gap-4 lg:col-span-2 md:grid-cols-2">
        {services.map((s, idx) => {
          const isActive = s.key === openKey
          return (
            <motion.button
              key={s.key}
              onClick={() => setOpenKey((k) => (k === s.key ? null : s.key))}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.35, delay: idx * 0.03 }}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.98 }}
              className={[
                'group text-left rounded-3xl border bg-white/5 p-6 transition',
                isActive ? 'border-white/25' : 'border-white/10 hover:border-white/20',
              ].join(' ')}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <Icon kind={s.key} />
                  <div>
                    <div className="text-lg font-semibold text-white">{s.title}</div>
                    <div className="mt-1 text-sm text-white/65">{s.subtitle}</div>
                  </div>
                </div>

                <div
                  className={[
                    'mt-1 h-2 w-2 rounded-full transition',
                    isActive ? 'bg-[#980D11]' : 'bg-white/20 group-hover:bg-white/35',
                  ].join(' ')}
                />
              </div>

              <div className="mt-5 flex items-center justify-between">
                <span className="text-xs text-white/55">Tap for details</span>
                <span className="text-xs font-semibold text-white/75">
                  {isActive ? 'Open' : 'Preview'}
                </span>
              </div>

              {/* subtle “metal” highlight */}
              <div className="pointer-events-none mt-5 h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent" />
            </motion.button>
          )
        })}
      </div>

      {/* Detail panel */}
      <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/10 to-white/5 p-6 lg:sticky lg:top-24 lg:h-fit">
        <AnimatePresence mode="wait">
          {active ? (
            <motion.div
              key={active.key}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.25 }}
            >
              <div className="flex items-start gap-4">
                <Icon kind={active.key} />
                <div>
                  <div className="text-xl font-semibold">{active.title}</div>
                  <div className="mt-1 text-sm text-white/65">{active.subtitle}</div>
                </div>
              </div>

              <ul className="mt-6 grid gap-2 text-sm text-white/70">
                {active.bullets.map((b) => (
                  <li key={b} className="flex gap-3">
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#980D11]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              {active.note ? (
                <div className="mt-6 rounded-2xl border border-white/10 bg-black/20 p-4 text-sm text-white/70">
                  <span className="font-semibold text-white">Note:</span> {active.note}
                </div>
              ) : null}

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="tel:+12057526325"
                  className="rounded-full bg-[#980D11] px-6 py-3 text-sm font-semibold text-white hover:brightness-110"
                >
                  Call Now
                </a>
                <a
                  href="/contact"
                  className="rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
                >
                  Request Quote
                </a>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-sm text-white/65"
            >
              Select a service to see what’s included.
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}