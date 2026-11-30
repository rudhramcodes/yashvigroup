import { useRef, useState } from 'react'
import { motion, useScroll, useTransform, useInView } from 'motion/react'
import { ArrowUpRight } from '@phosphor-icons/react'
import { financials, growth, foundation, structure, closing, contact, ease } from './data'
import { Reveal, Photo, Stat, CountUp, Section, Head } from './ui'
import { Mark } from './Top'

const fmt = (n) => `₹${n.toFixed(2)} B`
const pct = (a, b) => `${b > a ? '+' : ''}${(((b - a) / a) * 100).toFixed(1)}%`

export function Financials() {
  const t = financials.turnover
  const max = Math.max(...t.map((x) => x.value))
  const first = t[0].value, last = t.at(-1).value
  const cagr = ((last / first) ** (1 / (t.length - 1)) - 1) * 100

  return (
    <Section id="financials" className="py-20 md:py-28">
      <Head title="Consistent scale. Expanding business portfolio." text="Reported consolidated group turnover over the last three financial years." />

      <div className="mt-14 grid gap-4 lg:grid-cols-[3fr_2fr]">
        {/* 3-year turnover growth */}
        <Reveal className="rounded-xl border border-line bg-surface p-6 sm:p-8 md:p-12">
          <div className="text-sm text-muted">Consolidated group turnover, ₹ billion</div>
          <div className="mt-10 grid h-64 grid-cols-3 items-end gap-4 sm:h-80 sm:gap-6 md:gap-10" role="img" aria-label={t.map((x) => `${x.year} ${fmt(x.value)}`).join(', ')}>
            {t.map((x, i) => (
              <div key={x.year} className="flex h-full flex-col justify-end">
                <div className="mb-3 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                  <span className="num text-xl font-medium md:text-2xl"><CountUp value={x.value.toFixed(2)} /></span>
                  {i > 0 && <span className="num rounded-full bg-accent/10 px-2 py-0.5 text-xs font-medium text-accent">{pct(t[i - 1].value, x.value)}</span>}
                </div>
                <motion.div
                  className={`origin-bottom rounded-t-lg ${i === t.length - 1 ? 'bg-accent' : 'bg-ink/15'}`}
                  style={{ height: `${(x.value / max) * 78}%` }}
                  initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: i * 0.12, ease }}
                />
              </div>
            ))}
          </div>
          <div className="mt-4 grid grid-cols-3 gap-4 border-t border-line pt-4 text-xs text-muted sm:gap-6 md:gap-10 md:text-sm">
            {t.map((x, i) => (
              <div key={x.year} className={i === t.length - 1 ? 'font-medium text-ink' : ''}>{x.year}</div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1} className="grid gap-8 rounded-xl border border-line bg-surface p-6 sm:grid-cols-3 sm:p-8 md:p-12 lg:flex lg:flex-col lg:justify-between lg:gap-12">
          <Stat big value={`${cagr.toFixed(1)}%`} label={`Two-year turnover CAGR, ${t[0].year.slice(3)} to ${t.at(-1).year.slice(3)}`} />
          <Stat value={`${(last / first).toFixed(2)}x`} label="Turnover in FY 2025-26 versus FY 2023-24" />
          <Stat value={fmt(last)} label="FY 2025-26 consolidated group turnover" />
        </Reveal>
      </div>

      {/* Company-wise contribution */}
      <Reveal className="mt-4 rounded-xl border border-line bg-surface p-6 sm:p-8 md:p-12">
        <CompanySplit />
        <p className="mt-8 max-w-[80ch] text-xs leading-relaxed text-muted">{financials.note}</p>
      </Reveal>
    </Section>
  )
}

// Brand navy first, then lighter blues and the logo's gold, so small slices stay tellable apart.
const sliceColours = ['#20396a', '#5677ab', '#9db6d8', '#c9a14a', '#7d8799', '#c3cad6']

// Company split: a donut for share of the whole, linked to a list for exact figures.
// Hovering, focusing or tapping a row (or a slice) lights it and puts its figures in the centre.
function CompanySplit() {
  const [on, setOn] = useState(null)
  const ring = useRef(null)
  const seen = useInView(ring, { once: true, amount: 0.4 })
  const list = financials.byCompany
  const total = financials.companyTotal
  const share = (v) => (v / total) * 100
  const core = list.filter((c) => ['Coal', 'Industrial Salt'].includes(c.business)).reduce((s, c) => s + c.value, 0)
  const active = on === null ? null : list[on]
  // shortcut: slices keep a 0.6% floor so the 0.4% company stays visible; the list carries the exact share.
  const lens = list.map((c) => Math.max(share(c.value), 0.6))
  const arcs = lens.map((len, i) => ({ len, start: lens.slice(0, i).reduce((s, l) => s + l, 0) }))
  const scale = 100 / lens.reduce((s, l) => s + l, 0)
  const gap = 0.5

  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <div className="text-sm text-muted">FY 2025-26 turnover by company</div>
        <div className="text-sm">
          <span className="num font-medium text-accent">{share(core).toFixed(1)}%</span>
          <span className="ml-1.5 text-muted">from coal and industrial salt</span>
        </div>
      </div>

      <div className="mt-10 grid items-center gap-10 md:grid-cols-[minmax(0,18rem)_1fr] lg:grid-cols-[minmax(0,22rem)_1fr] lg:gap-16">
        <div className="relative mx-auto aspect-square w-full max-w-[18rem] lg:max-w-[22rem]" onMouseLeave={() => setOn(null)}>
          <svg ref={ring} viewBox="0 0 120 120" className="size-full -rotate-90" role="img" aria-label={list.map((c) => `${c.name} ${share(c.value).toFixed(1)}%`).join(', ')}>
            <circle cx="60" cy="60" r="48" fill="none" stroke="var(--line)" strokeWidth="14" opacity="0.5" />
            {list.map((c, i) => {
              const len = Math.max(arcs[i].len * scale - gap, 0.6)
              const lit = on === null || on === i
              return (
                <circle
                  key={c.name}
                  cx="60" cy="60" r="48" fill="none" pathLength="100"
                  stroke={sliceColours[i]}
                  strokeWidth={on === i ? 18 : 14}
                  strokeDasharray={seen ? `${len} ${100 - len}` : '0 100'}
                  strokeDashoffset={-arcs[i].start * scale}
                  style={{ opacity: lit ? 1 : 0.25, transition: `stroke-dasharray 900ms cubic-bezier(0.22,1,0.36,1) ${100 + i * 80}ms, stroke-width 250ms, opacity 250ms` }}
                  className="cursor-pointer"
                  onMouseEnter={() => setOn(i)}
                  onClick={() => setOn(on === i ? null : i)}
                />
              )
            })}
          </svg>
          <div className="pointer-events-none absolute inset-0 grid place-items-center text-center" aria-live="polite">
            <div className="max-w-[60%]">
              <div className="num text-3xl font-medium tracking-tight md:text-4xl">{fmt(active ? active.value : total)}</div>
              <div className="mt-1 text-xs leading-snug text-muted md:text-sm">
                {active ? <><span className="num font-medium text-ink">{share(active.value).toFixed(1)}%</span> · {active.name}</> : 'Company-wise total'}
              </div>
            </div>
          </div>
        </div>

        <ul className="divide-y divide-line" onMouseLeave={() => setOn(null)}>
          {list.map((c, i) => (
            <li key={c.name}>
              <button
                type="button"
                onMouseEnter={() => setOn(i)}
                onFocus={() => setOn(i)}
                onBlur={() => setOn(null)}
                onClick={() => setOn(on === i ? null : i)}
                aria-pressed={on === i}
                className={`grid w-full grid-cols-[auto_1fr_auto] items-center gap-4 rounded-lg px-3 py-3.5 text-left transition-[background-color,opacity] duration-200 ${on === i ? 'bg-bg' : ''} ${on !== null && on !== i ? 'opacity-50' : ''}`}
              >
                <span className="size-3 rounded-sm" style={{ background: sliceColours[i] }} />
                <span className="min-w-0">
                  <span className="block font-medium">{c.name}</span>
                  {c.label && <span className="block text-sm text-muted">{c.label}</span>}
                </span>
                <span className="num text-right text-sm">
                  <span className="block font-medium">{fmt(c.value)}</span>
                  <span className="block text-muted">{share(c.value).toFixed(1)}%</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

// Growth roadmap: initiatives from the profile with their stated status. The spine draws itself as you scroll.
export function Growth() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] })
  const draw = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section id="growth" className="bg-surface py-20 md:py-28">
      <div className="mx-auto grid max-w-[1320px] gap-14 px-4 md:px-8 lg:grid-cols-[5fr_7fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Head eyebrow="Growth strategy" title={growth.title} text={growth.text} />
          <Reveal delay={0.1} className="mt-12">
            <div className="text-sm font-medium">{growth.reachTitle}</div>
            <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-line pt-6 sm:grid-cols-4 lg:grid-cols-2">
              {growth.reach.map((r) => <Stat key={r.label} value={r.value} label={r.label} />)}
            </div>
          </Reveal>
        </div>

        <ol ref={ref} className="relative space-y-4 pl-7 md:pl-10">
          <span className="absolute bottom-2 left-[7px] top-2 w-px bg-line md:left-[9px]" aria-hidden />
          <motion.span style={{ scaleY: draw }} className="absolute bottom-2 left-[7px] top-2 w-px origin-top bg-accent md:left-[9px]" aria-hidden />
          {growth.items.map((g, i) => (
            <Reveal as="li" key={g.title} delay={i * 0.05} className="relative">
              <span className="absolute -left-7 top-8 grid size-4 place-items-center rounded-full border-2 border-accent bg-surface md:-left-10 md:size-5" aria-hidden />
              <a href={`/businesses/#${g.id}`} className="group block rounded-xl bg-bg p-6 transition-shadow duration-500 hover:shadow-[0_18px_40px_-22px_rgba(32,57,106,0.35)] md:p-9">
                <div className="flex flex-wrap items-center gap-3 text-sm">
                  <span className="rounded-full bg-accent px-3 py-0.5 text-on-accent">{g.status}</span>
                  <span className="text-muted">{g.area}</span>
                  <ArrowUpRight size={16} className="ml-auto text-muted opacity-0 transition duration-300 group-hover:opacity-100" />
                </div>
                <div className="mt-5 text-xl font-medium tracking-tight sm:text-2xl">{g.title}</div>
                <p className="mt-2 max-w-[52ch] leading-relaxed text-muted">{g.text}</p>
              </a>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function Foundation() {
  return (
    <section id="foundation" className="bg-surface py-20 md:py-28">
      <div className="mx-auto max-w-[1320px] px-4 md:px-8">
        <Head title={foundation.title} text={foundation.text} />
        <ul className="-mx-4 mt-14 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] md:-mx-8 md:px-8 lg:mx-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-0 lg:pb-0">
          {foundation.pillars.map((p, i) => (
            <Reveal as="li" key={p.name} delay={i * 0.06} className="w-[70%] shrink-0 snap-start sm:w-[42%] md:w-[30%] lg:w-auto">
              <Photo src={p.img} alt="Yashvi Foundation community activity" className="aspect-[4/5] w-full" />
              <div className="mt-4 font-medium">{p.name}</div>
              <p className="mt-1 text-sm leading-relaxed text-muted">{p.text}</p>
            </Reveal>
          ))}
        </ul>
        <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-line pt-10 sm:grid-cols-3 lg:grid-cols-5">
          {foundation.stats.map((s, i) => <Reveal key={s.label} delay={i * 0.05}><Stat {...s} /></Reveal>)}
        </div>
      </div>
    </section>
  )
}

// Group entities and partners: the due-diligence view of who is behind the numbers.
export function Structure() {
  return (
    <Section id="structure" className="py-20 md:py-28">
      <Head title={structure.title} />
      <div className="mt-14 grid gap-4 lg:grid-cols-[7fr_5fr]">
        <Reveal className="rounded-xl border border-line bg-surface p-6 sm:p-8 md:p-10">
          <div className="text-sm text-muted">Group entities named in the profile</div>
          <ul className="mt-6 divide-y divide-line">
            {structure.entities.map((e) => (
              <li key={e.name} className="grid gap-1 py-4 sm:grid-cols-[1fr_1fr] sm:gap-6">
                <span className="font-medium">{e.name}</span>
                <span className="text-sm text-muted sm:text-right">{e.role}</span>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.08} className="grid gap-4 sm:grid-cols-2 lg:flex lg:flex-col">
          {structure.partners.map((g) => (
            <div key={g.label} className="rounded-xl border border-line bg-surface p-6 md:p-7">
              <div className="text-sm text-muted">{g.label}</div>
              <ul className="mt-4 flex flex-wrap gap-2">
                {g.items.map((x) => <li key={x} className="rounded-full bg-accent/[0.07] px-4 py-2 text-sm font-medium">{x}</li>)}
              </ul>
            </div>
          ))}
        </Reveal>
      </div>
    </Section>
  )
}

// Vision, the businesses in one moving line (the page's only marquee), and the contact.
export function Closing() {
  const row = [...closing.businesses, ...closing.businesses]
  return (
    <footer id="contact" className="border-t border-line">
      <Section className="pb-12 pt-20 md:pt-28">
        <Reveal>
          <div className="mb-6 text-xs font-medium uppercase tracking-[0.16em] text-accent">Our vision</div>
          <p className="max-w-[30ch] text-[1.75rem] font-medium leading-[1.2] tracking-tight sm:text-4xl md:text-5xl">{closing.vision}</p>
          <p className="mt-6 max-w-[58ch] text-lg leading-relaxed text-muted">{closing.text}</p>
        </Reveal>
      </Section>

      <div className="overflow-hidden bg-accent py-6" aria-label={`Our businesses: ${closing.businesses.join(', ')}`}>
        <motion.ul
          className="flex w-max gap-14 whitespace-nowrap text-2xl font-medium tracking-tight text-on-accent md:gap-20 md:text-4xl"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 40, ease: 'linear', repeat: Infinity }}
          aria-hidden
        >
          {row.map((b, i) => (
            <li key={i}>{b}</li>
          ))}
        </motion.ul>
      </div>

      <Section className="py-14">
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 md:gap-10">
          <div className="flex items-center gap-4">
            <Mark className="h-12" />
            <div>
              <div className="text-lg font-semibold">Yashvi Group of Companies</div>
              <div className="mt-1 text-sm text-muted">{closing.tagline}</div>
            </div>
          </div>
          <div className="text-sm text-muted">{contact.location}</div>
          <div className="md:justify-self-end">
            {contact.email ? (
              <a href={`mailto:${contact.email}`} className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-[15px] font-medium text-on-accent transition active:scale-[0.98]">
                Get in touch <ArrowUpRight size={16} />
              </a>
            ) : (
              <p className="max-w-[32ch] text-sm text-muted">Contact details will be published here.</p>
            )}
          </div>
        </div>
        <div className="mt-14 space-y-2 border-t border-line pt-8 text-xs leading-relaxed text-muted">
          <p>{financials.note}</p>
          <p>© 2026 Yashvi Group of Companies</p>
        </div>
      </Section>
    </footer>
  )
}
