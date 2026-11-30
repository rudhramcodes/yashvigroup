import { useEffect, useRef, useState } from 'react'
import { Terrain, Relay, Elevator, Hub, Plot } from '@lucasmarkes/hairline/react'
import { motion, animate, AnimatePresence, useMotionValue, useScroll, useTransform, useMotionValueEvent } from 'motion/react'
import { ArrowDown, ArrowLeft, ArrowRight, List, X } from '@phosphor-icons/react'
import { logo, hero, highlights, financials, founder, journey, ease } from './data'
import { Reveal, Photo, Stat, CountUp, Section, Head } from './ui'

// Off the overview page (on /businesses/) section links go back to "/#id"; a link whose target is on
// this page scrolls to it, any other navigates normally.
const home = !location.pathname.startsWith('/businesses')
const hrefOf = (id, to) => to ?? `${home ? '' : '/'}#${id}`

// Nav follows the group's growth story: overview, numbers, portfolio, growth, people, impact.
const links = [
  ['Overview', 'overview'],
  ['Financials', 'financials'],
  ['Portfolio', 'portfolio'],
  ['Businesses', 'businesses', '/businesses/'],
  ['Growth', 'growth'],
  ['Leadership', 'leadership'],
  ['Impact', 'foundation'],
]

// Smooth, eased scroll to a section (offset for the fixed header).
function go(id) {
  const el = document.getElementById(id)
  if (!el) return
  const to = id === 'top' ? 0 : el.getBoundingClientRect().top + window.scrollY - 72
  animate(window.scrollY, to, {
    duration: 1.1,
    ease,
    onUpdate: (v) => window.scrollTo({ top: v, behavior: 'instant' }),
  })
}

const onNav = (id, after) => (e) => {
  after?.()
  if (!document.getElementById(id)) return
  e.preventDefault()
  go(id)
}

// Y mark cropped out of the Drive logo PNG (the file has wide transparent padding).
export function Mark({ light, className = 'h-9' }) {
  return (
    <span className={`relative block shrink-0 overflow-hidden ${className}`} style={{ aspectRatio: '980 / 940' }}>
      <img
        src={logo} alt="" referrerPolicy="no-referrer"
        className={`absolute max-w-none transition-[filter] duration-500 ${light ? 'brightness-0 invert' : ''}`}
        style={{ width: '275.1%', left: '-86.73%', top: '-31.6%' }}
      />
    </span>
  )
}

// Transparent over the hero, frosted white once scrolled. Always pinned to the top.
// The active section gets a sliding pill (shared layoutId).
export function Nav() {
  const { scrollY, scrollYProgress } = useScroll()
  const [solid, setSolid] = useState(false)
  const [active, setActive] = useState(null)
  const [hover, setHover] = useState(null)
  const [open, setOpen] = useState(false)

  useMotionValueEvent(scrollY, 'change', (y) => {
    if ((y > 40) !== solid) setSolid(y > 40)
  })

  // Arriving from the other page with a #section: the browser looked for it before React rendered it.
  useEffect(() => {
    const id = decodeURIComponent(location.hash.slice(1))
    if (id) requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView())
  }, [])

  useEffect(() => {
    const alias = { top: null }
    const io = new IntersectionObserver(
      // The hero clears the pill.
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id in alias ? alias[e.target.id] : e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
      ;[...links.map(([, id]) => id), 'top'].forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [])

  const light = !solid && !open
  const pill = hover ?? active

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: '0%', opacity: 1 }}
      transition={{ duration: 0.6, ease }}
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,border-color,box-shadow] duration-500 ${light ? 'border-b border-transparent bg-transparent' : 'border-b border-line/80 bg-bg/90 shadow-[0_8px_30px_-12px_rgba(21,24,30,0.12)] backdrop-blur-xl'
        }`}
    >
      <nav className="mx-auto flex h-[72px] max-w-[1320px] items-center justify-between px-4 md:px-8">
        <a href={home ? '#top' : '/'} onClick={onNav('top', () => setOpen(false))} aria-label="Yashvi Group home" className="flex items-center gap-3">
          <Mark light={light} />
          <span className={`leading-tight transition-colors duration-500 ${light ? 'text-[#f4f4f2]' : 'text-ink'}`}>
            <span className="block text-[17px] font-semibold tracking-tight">Yashvi Group</span>
            <span className={`block text-[11px] tracking-wide ${light ? 'text-[#f4f4f2]/70' : 'text-muted'}`}>of Companies</span>
          </span>
        </a>

        <ul
          onMouseLeave={() => setHover(null)}
          className={`hidden items-center gap-0.5 rounded-full p-1 text-sm transition-colors duration-500 lg:flex ${light ? 'bg-white/10 backdrop-blur-md' : 'bg-surface'}`}
        >
          {links.map(([label, id, to]) => (
            <li key={id} className="relative">
              {pill === id && (
                <motion.span
                  layoutId="nav-pill"
                  className={`absolute inset-0 rounded-full ${light ? 'bg-white/20' : 'bg-bg shadow-sm'}`}
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
              <a
                href={hrefOf(id, to)}
                onClick={onNav(id)}
                onMouseEnter={() => setHover(id)}
                className={`relative block rounded-full px-3.5 py-2 transition-colors ${light ? 'text-[#f4f4f2]/85 hover:text-[#f4f4f2]' : pill === id ? 'text-ink' : 'text-muted hover:text-ink'
                  }`}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <motion.a
            href="#contact" onClick={onNav('contact')}
            whileHover={{ y: -1 }} whileTap={{ scale: 0.97 }}
            className="hidden rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-on-accent sm:block"
          >
            Contact us
          </motion.a>
          <button
            type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className={`grid size-11 cursor-pointer place-items-center rounded-full lg:hidden ${light ? 'bg-white/15 text-[#f4f4f2]' : 'bg-surface text-ink'}`}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={open ? 'x' : 'm'} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                {open ? <X size={20} /> : <List size={20} />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </nav>
      {/* Reading progress through the story. */}
      <motion.div style={{ scaleX: scrollYProgress }} className={`absolute inset-x-0 bottom-0 h-0.5 origin-left bg-accent transition-opacity duration-500 ${light ? 'opacity-0' : 'opacity-100'}`} />

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease }}
            className="overflow-hidden border-t border-line bg-bg lg:hidden"
          >
            <ul className="px-4 py-4">
              {[...links, ['Contact us', 'contact']].map(([label, id, to], i) => (
                <motion.li key={id} initial={{ x: -16, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.05 + i * 0.05, ease }}>
                  <a href={hrefOf(id, to)} onClick={onNav(id, () => setOpen(false))} className="block border-b border-line py-4 text-2xl font-medium tracking-tight last:border-0">
                    {label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}

const SLIDE_MS = 6500
// Portrait screens (phones, upright tablets) get a slide's imgTall when it has one.
const TALL = '(max-aspect-ratio: 1/1)', WIDE = '(min-aspect-ratio: 1/1)'
// Same rule as Photo in ui.jsx: stock stand-ins are labelled so they are never mistaken for Group assets.

// Rotating photo backdrop (crossfade + slow Ken Burns zoom), word-by-word headline reveal,
// scroll parallax, and slide tabs whose bars fill as each photo plays.
export function Hero() {
  const ref = useRef(null)
  const [i, setI] = useState(0)
  const swipe = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '22%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-18%'])
  const fade = useTransform(scrollYProgress, [0, 0.55], [1, 0])
  const slides = hero.slides
  const next = slides[(i + 1) % slides.length]

  useEffect(() => {
    const t = setTimeout(() => setI((n) => (n + 1) % slides.length), SLIDE_MS)
    return () => clearTimeout(t)
  }, [i, slides.length])

  return (
    <section
      ref={ref} id="top"
      // Swipe: right-to-left shows the next slide, left-to-right the previous. pan-y keeps vertical page scroll.
      onPointerDown={(e) => { swipe.current = { x: e.clientX, y: e.clientY } }}
      onPointerUp={(e) => {
        if (!swipe.current) return
        const x = e.clientX - swipe.current.x, y = e.clientY - swipe.current.y
        swipe.current = null
        if (Math.abs(x) > 50 && Math.abs(x) > Math.abs(y)) setI((n) => (n + (x < 0 ? 1 : -1) + slides.length) % slides.length)
      }}
      onPointerCancel={() => { swipe.current = null }}
      className="relative flex min-h-[100dvh] touch-pan-y items-end overflow-hidden bg-[#0e0f11]"
    >
      <motion.div style={{ y: bgY }} className="absolute inset-0">
        <AnimatePresence initial={false}>
          <motion.picture
            key={i}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.14 }}
            animate={{ opacity: 1, scale: 1.02 }}
            exit={{ opacity: 0 }}
            transition={{ opacity: { duration: 1.4, ease }, scale: { duration: SLIDE_MS / 1000 + 1.4, ease: 'linear' } }}
          >
            {slides[i].imgTall && <source media={TALL} srcSet={slides[i].imgTall} />}
            <img
              draggable={false}
              src={slides[i].img} alt={slides[i].alt} referrerPolicy="no-referrer" fetchPriority={i === 0 ? 'high' : undefined}
              className="h-full w-full object-cover object-center"
            />
          </motion.picture>
        </AnimatePresence>
        {/* Preload the next slide so the crossfade never shows a blank frame. */}
        {next.imgTall && <link rel="preload" as="image" href={next.imgTall} media={TALL} />}
        <link rel="preload" as="image" href={next.img} media={next.imgTall ? WIDE : undefined} />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-[#0e0f11]/90 via-[#0e0f11]/40 to-transparent" />
      <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[#0e0f11]/60 to-transparent" />

      <motion.div style={{ opacity: fade, y: textY }} className="relative mx-auto w-full max-w-[1320px] px-4 pb-8 pt-32 md:px-8 md:pb-10">
        <h1 className="max-w-[14ch] text-4xl font-medium leading-[1.05] tracking-tight text-[#f4f4f2] md:text-6xl lg:text-7xl">
          {hero.title.split(' ').map((w, n) => (
            <span key={n} className="-mb-[0.15em] inline-block overflow-hidden pb-[0.15em] align-bottom">
              <motion.span
                className="inline-block"
                initial={{ y: '110%', rotate: 4 }} animate={{ y: '0%', rotate: 0 }}
                transition={{ duration: 1.1, delay: 0.3 + n * 0.09, ease }}
              >
                {w}&nbsp;
              </motion.span>
            </span>
          ))}
        </h1>

        <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <motion.p
            initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 1, delay: 0.85, ease }}
            className="max-w-[40ch] text-base leading-relaxed text-[#f4f4f2]/80"
          >
            {hero.sub}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 1, ease }}
            className="flex flex-wrap gap-3"
          >
            <motion.a
              href="#overview" onClick={onNav('overview')} whileHover={{ y: -1 }} whileTap={{ y: 1, scale: 0.985 }}
              className="group inline-flex items-center gap-3 rounded-full bg-[#f4f4f2] py-1.5 pl-5 pr-1.5 text-sm font-medium text-[#15181e]"
            >
              Explore the group
              {/* Arrow swap on hover: one slides out the bottom, a twin drops in from the top. */}
              <span className="relative grid size-7 place-items-center overflow-hidden rounded-full bg-accent text-[#f4f4f2]">
                <ArrowDown size={14} weight="bold" className="transition-transform duration-300 ease-out group-hover:translate-y-[200%]" />
                <ArrowDown size={14} weight="bold" aria-hidden className="absolute -translate-y-[200%] transition-transform duration-300 ease-out group-hover:translate-y-0" />
              </span>
            </motion.a>
            <motion.a
              href="#financials" onClick={onNav('financials')} whileHover={{ y: -1 }} whileTap={{ y: 1, scale: 0.985 }}
              className="inline-flex items-center rounded-full border border-white/30 bg-white/5 px-5 py-2.5 text-sm font-medium text-[#f4f4f2] backdrop-blur-md transition-colors hover:bg-white/15"
            >
              View financials
            </motion.a>
          </motion.div>
        </div>

        {/* Slide tabs: click to jump; the active bar fills over the slide's duration. */}
        <div className="mt-10 h-4 text-[11px] text-[#f4f4f2]/60 md:hidden">{slides[i].label}: {slides[i].stat}</div>
        <motion.ol
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1.2 }}
          className="mt-3 grid gap-3 md:mt-10 md:gap-6"
          style={{ gridTemplateColumns: `repeat(${slides.length}, minmax(0, 1fr))` }}
        >
          {slides.map((sl, n) => (
            <li key={sl.id}>
              <button type="button" onClick={() => setI(n)} className="group w-full text-left" aria-label={`Show ${sl.label}`} aria-current={n === i}>
                <span className="block h-0.5 overflow-hidden rounded-full bg-white/20">
                  {n === i && (
                    <motion.span
                      key={`${i}-bar`}
                      className="block h-full origin-left bg-[#f4f4f2]"
                      initial={{ scaleX: 0 }} animate={{ scaleX: 1 }}
                      transition={{ duration: SLIDE_MS / 1000, ease: 'linear' }}
                    />
                  )}
                </span>
                <span className={`mt-3 hidden transition-colors duration-500 md:block ${n === i ? 'text-[#f4f4f2]' : 'text-[#f4f4f2]/50 group-hover:text-[#f4f4f2]/80'}`}>
                  <span className="block truncate text-sm">{sl.label}</span>
                  <span className="num mt-1 block truncate text-xs opacity-70">{sl.stat}</span>
                </span>
              </button>
            </li>
          ))}
        </motion.ol>
      </motion.div>
    </section>
  )
}

// One hairline figure per highlight card, in card order: terrain (commodity piles), relay (ports and customers),
// elevator (buildings), hub (community). Plays on its own until a pointer arrives.
const pointFigures = [Terrain, Relay, Elevator, Hub]
const figureColours = {
  '--hairline-plate': 'var(--bg)', '--hairline-hi': 'var(--accent)', '--hairline-edge': 'var(--ink)',
  '--hairline-mid': 'var(--muted)', '--hairline-lo': 'var(--line)',
}
// Plot sits on the navy turnover banner: plates take the navy, lines go white.
const bannerColours = {
  '--hairline-plate': 'var(--accent)', '--hairline-hi': '#fff', '--hairline-edge': 'rgb(255 255 255 / 0.7)',
  '--hairline-mid': 'rgb(255 255 255 / 0.45)', '--hairline-lo': 'rgb(255 255 255 / 0.2)',
}
function PointFigure({ i, label }) {
  const F = pointFigures[i]
  return (
    <div className="rounded-lg bg-bg px-6 py-2" style={figureColours}>
      <F play intensity={0.65} label={label} className="mx-auto max-w-[260px]" />
    </div>
  )
}

// Growth highlights: the group at a glance on one screen.
// Derived figures (CAGR, coal and salt share) are computed from financials so they always match the chart below.
export function Highlights() {
  const t = financials.turnover
  const cagr = ((t.at(-1).value / t[0].value) ** (1 / (t.length - 1)) - 1) * 100
  const core = financials.byCompany.filter((c) => ['Coal', 'Industrial Salt'].includes(c.business)).reduce((s, c) => s + c.value, 0)
  const coreShare = (core / financials.companyTotal) * 100
  const latest = t.at(-1)

  return (
    <section id="overview" className="py-20 md:py-28">
      <div className="mx-auto max-w-[1320px] px-4 md:px-8">
        <Head eyebrow="Growth highlights" title={highlights.title} />

        <div className="mt-14 grid gap-4 lg:grid-cols-[1.15fr_1fr]">
          <Reveal className="flex flex-col justify-between gap-10 rounded-xl bg-accent p-6 text-on-accent sm:p-8 md:p-12">
            <div className="flex items-start justify-between gap-6">
              <div className="text-sm opacity-80">Consolidated group turnover, {latest.year}</div>
              <Plot play theme="dark" intensity={0.65} label="A bar chart whose bars lift in turn" className="-mr-2 -mt-4 w-36 shrink-0 sm:w-48 md:-mr-4 md:w-60" style={bannerColours} />
            </div>
            <div>
              <div className="num whitespace-nowrap text-5xl font-medium leading-none tracking-tighter sm:text-6xl md:text-8xl">
                <CountUp value={`₹${latest.value.toFixed(2)} B`} />
              </div>
              <div className="mt-6 flex flex-wrap gap-x-10 gap-y-4 text-sm">
                <span><span className="num text-2xl font-medium"><CountUp value={`${cagr.toFixed(1)}%`} /></span><span className="ml-2 opacity-80">two-year turnover CAGR</span></span>
                <span><span className="num text-2xl font-medium">{t[0].year.slice(3)}</span><span className="ml-2 opacity-80">to</span><span className="num ml-2 text-2xl font-medium">{latest.year.slice(3)}</span></span>
              </div>
            </div>
          </Reveal>
          <div className="grid grid-cols-3 gap-2 sm:gap-4 lg:grid-cols-1">
            {highlights.stats.map((s, i) => (
              <Reveal key={s.label} delay={0.06 * i} className="flex flex-col justify-center rounded-xl border border-line bg-surface p-4 sm:p-6 md:p-8">
                <Stat {...s} size="sm" />
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {highlights.points.map((p, i) => (
            <Reveal key={p.title} delay={0.06 * i} className="flex flex-col rounded-xl border border-line bg-surface p-3">
              <PointFigure i={i} label={p.figure} />
              <div className="flex flex-1 flex-col px-4 pb-4 pt-6">
                <div className="text-sm font-medium text-accent">{p.title}</div>
                <div className="num mt-4 text-3xl font-medium tracking-tight sm:text-4xl">
                  <CountUp value={p.share ? `${coreShare.toFixed(1)}%` : p.value} />
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {p.share ? 'of FY 2025-26 company-wise turnover came from the coal and industrial salt companies.' : p.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Founder() {
  return (
    <Section id="leadership" className="py-20 md:py-28">
      <div className="grid items-center gap-10 md:grid-cols-[5fr_7fr] md:gap-20">
        <Reveal>
          {founder.img ? <Photo src={founder.img} alt={founder.name} className="aspect-[4/5] w-full" /> : (
            // TODO: founder portrait. Brand panel until it arrives.
            <div className="grid aspect-[4/5] w-full place-items-center rounded-xl bg-accent">
              <img src={logo} alt="" referrerPolicy="no-referrer" className="w-2/5 brightness-0 invert" />
            </div>
          )}
        </Reveal>
        <div>
          <Head title={founder.title} />
          <Reveal delay={0.1}>
            <div className="mt-8 max-w-[58ch] space-y-5 text-lg leading-relaxed text-muted">
              {founder.story.map((p) => <p key={p}>{p}</p>)}
            </div>
            <ul className="mt-8 flex flex-wrap gap-2">
              {founder.experience.map((e) => <li key={e} className="rounded-full border border-line bg-surface px-3.5 py-1.5 text-sm">{e}</li>)}
            </ul>
            <div className="mt-10 border-t border-line pt-6">
              <div className="font-medium">{founder.name}</div>
              <div className="text-sm text-muted">{founder.role}</div>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  )
}

// Draggable Motion slider, contained to the page width. Arrows step one card; the bar shows progress.
export function Journey() {
  const view = useRef(null)
  const track = useRef(null)
  const x = useMotionValue(0)
  const [min, setMin] = useState(0)
  const progress = useTransform(x, [0, min || -1], [0, 1])

  useEffect(() => {
    const measure = () => setMin(Math.min(0, view.current.offsetWidth - track.current.scrollWidth))
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(view.current)
    return () => ro.disconnect()
  }, [])

  const cardW = () => track.current.firstElementChild.offsetWidth + 16
  const snap = (v) => Math.max(min, Math.min(0, Math.round(v / cardW()) * cardW()))
  const step = (dir) => {
    animate(x, snap(x.get() - dir * cardW()), { type: 'spring', stiffness: 260, damping: 34 })
  }

  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-[1320px] px-4 md:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <Head title={journey.title} text={journey.text} />
          <div className="flex gap-2">
            {[[-1, ArrowLeft, 'Previous'], [1, ArrowRight, 'Next']].map(([d, Icon, label]) => (
              <button
                key={label} type="button" aria-label={label} onClick={() => step(d)}
                className="grid size-12 place-items-center rounded-full border border-line bg-bg text-ink transition hover:border-accent hover:text-accent active:scale-95"
              >
                <Icon size={18} />
              </button>
            ))}
          </div>
        </div>

        <div ref={view} className="mt-10 cursor-grab overflow-hidden active:cursor-grabbing">
          <motion.ol
            ref={track}
            drag="x"
            dragConstraints={{ left: min, right: 0 }}
            dragElastic={0.08}
            dragTransition={{ bounceStiffness: 300, bounceDamping: 30, modifyTarget: snap }}
            style={{ x }}
            className="flex gap-4"
          >
            {journey.items.map((j, i) => (
              <motion.li
                key={j.title}
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: Math.min(i, 5) * 0.06, ease }}
                className="shrink-0 basis-[85%] select-none rounded-xl border border-line bg-surface p-6 sm:basis-[calc((100%-1rem)/2)] lg:basis-[calc((100%-3rem)/4)]"
              >
                <div className="num h-5 text-sm font-medium text-accent">{j.year}</div>
                <div className="mt-6 text-lg font-medium">{j.title}</div>
                <p className="mt-2 text-sm leading-relaxed text-muted">{j.text}</p>
              </motion.li>
            ))}
          </motion.ol>
        </div>

        <div className="mt-6 h-px bg-line">
          <motion.div style={{ scaleX: progress }} className="h-px origin-left bg-accent" />
        </div>
      </div>
    </section>
  )
}
