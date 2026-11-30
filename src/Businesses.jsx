import { useEffect, useRef, useState } from 'react'
import { MotionConfig, motion } from 'motion/react'
import { ArrowLeft } from '@phosphor-icons/react'
import { Nav } from './Top'
import Ventures from './Ventures'
import { Closing } from './Bottom'
import { pillars, financials, highlights, ease } from './data'

// /businesses/: every business chapter in full, moved off the overview page.
// A sticky sector bar jumps between chapters and follows the one being read.
const ventures = pillars.flatMap((p) => p.ventures)

export default function Businesses() {
  return (
    <MotionConfig reducedMotion="never">
      <Nav />
      <main id="businesses">
        <PageHero />
        <SectorBar />
        <Ventures />
      </main>
      <Closing />
    </MotionConfig>
  )
}

function PageHero() {
  const latest = financials.turnover.at(-1)
  const figures = [
    { value: `₹${latest.value.toFixed(2)} B`, label: `${latest.year} group turnover` },
    ...highlights.stats,
  ]
  return (
    <section className="bg-accent pb-14 pt-32 text-on-accent md:pb-20 md:pt-40">
      <motion.div
        initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}
        className="mx-auto max-w-[1320px] px-4 md:px-8"
      >
        <a href="/" className="group inline-flex min-h-11 items-center gap-2 text-sm opacity-75 transition-opacity hover:opacity-100">
          <ArrowLeft size={16} className="transition-transform duration-300 group-hover:-translate-x-0.5" />
          Group overview
        </a>
        <h1 className="mt-6 max-w-[16ch] text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
          Our businesses, in detail.
        </h1>
        <p className="mt-6 max-w-[56ch] text-lg leading-relaxed opacity-75">
          From sourcing coal and salt to building, hosting, entertaining and connecting.
          Pick a business below or read straight through.
        </p>
        <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-white/20 pt-8 md:grid-cols-4">
          {figures.map((f) => (
            <div key={f.label}>
              <dt className="sr-only">{f.label}</dt>
              <dd className="num text-3xl font-medium tracking-tight md:text-4xl">{f.value}</dd>
              <dd className="mt-1 text-sm opacity-70">{f.label}</dd>
            </div>
          ))}
        </dl>
      </motion.div>
    </section>
  )
}

function SectorBar() {
  const [active, setActive] = useState(null)
  const bar = useRef(null)

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-40% 0px -55% 0px' },
    )
    ventures.forEach((v) => { const el = document.getElementById(v.id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [])

  // Keep the live chip in view on narrow screens, without moving the page.
  useEffect(() => {
    const chip = bar.current?.querySelector(`[data-id="${active}"]`)
    if (chip) bar.current.scrollTo({ left: chip.offsetLeft - (bar.current.clientWidth - chip.offsetWidth) / 2, behavior: 'smooth' })
  }, [active])

  return (
    <nav aria-label="Businesses" className="sticky top-[72px] z-30 border-b border-line bg-bg/90 backdrop-blur-xl">
      <ul ref={bar} className="mx-auto flex max-w-[1320px] gap-1 overflow-x-auto px-4 py-2 text-sm [scrollbar-width:none] md:px-8">
        {ventures.map((v) => (
          <li key={v.id} data-id={v.id} className="relative shrink-0">
            {active === v.id && (
              <motion.span layoutId="sector-pill" className="absolute inset-0 rounded-full bg-accent" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
            )}
            <a
              href={`#${v.id}`}
              aria-current={active === v.id ? 'true' : undefined}
              className={`relative flex min-h-11 items-center whitespace-nowrap rounded-full px-4 transition-colors ${active === v.id ? 'text-on-accent' : 'text-muted hover:bg-surface hover:text-ink'}`}
            >
              {v.tab ?? v.name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
