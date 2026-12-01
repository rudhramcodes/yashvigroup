import { useRef, useState } from 'react'
import { motion, useInView } from 'motion/react'
import { ArrowRight, ArrowUp, ArrowUpRight, MapPin } from '@phosphor-icons/react'
import { financials, growth, foundation, structure, closing, contact, pillars, highlights, ease } from './data'
import { Reveal, Photo, Stat, CountUp, Section, Head } from './ui'
import { Mark } from './Top'
import { home, hrefOf, links, onNav, go } from './nav'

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

// Growth pipeline: each initiative sits on a four-step maturity track (Planned to Active), most mature first.
// Hovering or focusing a card lights its step in the key; each card's track fills once in view.
const maturity = ['Planned', 'In development', 'Project', 'Active']

export function Growth() {
  const [on, setOn] = useState(null)
  const items = [...growth.items].sort((a, b) => maturity.indexOf(b.status) - maturity.indexOf(a.status))

  return (
    <section id="growth" className="bg-surface py-20 md:py-28">
      <div className="mx-auto grid max-w-[1320px] gap-14 px-4 md:px-8 xl:grid-cols-[5fr_7fr] xl:gap-20">
        <div className="xl:sticky xl:top-28 xl:self-start">
          <Head eyebrow="Growth strategy" title={growth.title} text={growth.text} />
          <Reveal delay={0.1} className="mt-12 rounded-xl border border-line bg-bg p-6 md:p-8">
            <div className="flex items-center gap-2 text-sm font-medium">
              <MapPin size={18} weight="duotone" className="text-accent" />
              {growth.reachTitle}
            </div>
            <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-6 md:grid-cols-4 xl:grid-cols-2">
              {growth.reach.map((r) => (
                <div key={r.label}>
                  <dt className="sr-only">{r.label}</dt>
                  <dd className="num text-2xl font-medium tracking-tight md:text-3xl">{r.value}</dd>
                  <dd className="mt-1 text-sm text-muted">{r.label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <div>
          {/* Key: the four steps every card's track is measured against; the hovered card's step lights up. */}
          <Reveal>
            <div className="font-medium">Growth pipeline</div>
            <p className="mt-1 text-sm text-muted">Each initiative is marked by how far it has come.</p>
            <ol className="mt-5 grid grid-cols-2 gap-2 text-sm sm:flex sm:flex-wrap sm:items-center sm:gap-x-2 sm:gap-y-2.5">
              {maturity.map((m, i) => (
                <li key={m} className="flex items-center gap-2">
                  <span className={`inline-flex items-center gap-2 rounded-full py-1.5 pl-1.5 pr-3.5 transition-colors duration-300 ${on === m ? 'bg-accent text-on-accent' : 'bg-accent/[0.07]'}`}>
                    <span className={`num grid size-5 place-items-center rounded-full text-xs transition-colors duration-300 ${on === m ? 'bg-white/20' : 'bg-accent text-on-accent'}`}>{i + 1}</span>
                    {m}
                  </span>
                  {i < maturity.length - 1 && <ArrowRight size={14} className="hidden text-muted sm:block" aria-hidden />}
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal delay={0.1} className="mt-8">
            <ul className="grid gap-4 md:grid-cols-2">
              {items.map((g) => {
                const step = maturity.indexOf(g.status)
                return (
                  <li key={g.title}>
                    <a
                      href={`/businesses/#${g.id}`}
                      onMouseEnter={() => setOn(g.status)} onMouseLeave={() => setOn(null)}
                      onFocus={() => setOn(g.status)} onBlur={() => setOn(null)}
                      className="group flex h-full flex-col rounded-xl border border-line bg-bg p-6 transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-0.5 hover:border-accent/30 hover:shadow-[0_14px_30px_-18px_rgba(32,57,106,0.45)] focus-visible:-translate-y-0.5 active:translate-y-0 md:p-7"
                    >
                      <span className="flex items-center justify-between gap-3 text-sm">
                        <span className="text-muted">{g.area}</span>
                        <ArrowUpRight size={18} className="shrink-0 text-muted transition-[transform,color] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                      </span>
                      <span className="mt-4 text-xl font-medium leading-snug tracking-tight">
                        <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]">{g.title}</span>
                      </span>
                      <span className="mt-2 leading-relaxed text-muted">{g.text}</span>

                      <span className="mt-auto pt-6">
                        <span className="flex items-center justify-between text-sm">
                          <span className="font-medium text-accent">{g.status}</span>
                          <span className="num text-muted">Stage {step + 1} of {maturity.length}</span>
                        </span>
                        <span className="mt-2.5 grid grid-cols-4 gap-1" aria-hidden>
                          {maturity.map((m, i) => (
                            <span key={m} className="h-1.5 overflow-hidden rounded-full bg-accent/10">
                              {i <= step && (
                                <motion.span
                                  className="block h-full origin-left rounded-full bg-accent"
                                  initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }}
                                  transition={{ duration: 0.45, delay: 0.4 + i * 0.18, ease }}
                                />
                              )}
                            </span>
                          ))}
                        </span>
                      </span>
                    </a>
                  </li>
                )
              })}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export function Foundation() {
  return (
    <section id="foundation" className="bg-surface py-20 md:py-28">
      <div className="mx-auto max-w-[1320px] px-4 md:px-8">
        <Head title={foundation.title} text={foundation.text} />
        <ul className="-mx-4 mt-14 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:-mx-8 md:scroll-px-8 md:px-8 lg:mx-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-0 lg:pb-0">
          {foundation.pillars.map((p, i) => (
            <Reveal as="li" key={p.name} delay={i * 0.06} className="w-[80%] shrink-0 snap-start sm:w-[42%] md:w-[30%] lg:w-auto">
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

// Footer links: every overview section the header lists (bar the businesses page, which gets its own
// column) plus the group structure, and every business chapter on /businesses/.
const groupLinks = [...links.filter(([, , to]) => !to), ['Group structure', 'structure']]
const ventures = pillars.flatMap((p) => p.ventures)
// At a glance: the same figures the overview shows (latest turnover, then the highlight stats).
const latest = financials.turnover.at(-1)
const glance = [{ value: `₹${latest.value.toFixed(2)} B`, label: `${latest.year} turnover` }, ...highlights.stats]
const focusRing = 'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold'

function ColHead({ children }) {
  return (
    <h2 className="flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.16em] text-on-accent/60">
      <span className="size-1.5 rounded-full bg-gold" aria-hidden />
      {children}
    </h2>
  )
}

// A footer link: 44px to tap; on hover it brightens and a gold arrow slides in.
function FootLink({ children, ...props }) {
  return (
    <a {...props} className={`group/l inline-flex min-h-11 items-center gap-1.5 rounded-sm text-[15px] text-on-accent/75 transition-[color] duration-200 hover:text-on-accent ${focusRing}`}>
      {children}
      <ArrowUpRight size={13} weight="bold" aria-hidden className="-translate-x-1 text-gold opacity-0 transition duration-200 group-hover/l:translate-x-0 group-hover/l:opacity-100" />
    </a>
  )
}

// Vision, the businesses in one moving line (the page's only marquee), and the footer.
export function Closing() {
  const row = [...closing.businesses, ...closing.businesses]
  return (
    <footer className="border-t border-line">
      <Section className="pb-12 pt-20 md:pt-28">
        <Reveal>
          <div className="mb-6 text-xs font-medium uppercase tracking-[0.16em] text-accent">Our vision</div>
          <p className="max-w-[30ch] text-[1.75rem] font-medium leading-[1.2] tracking-tight sm:text-4xl md:text-5xl">{closing.vision}</p>
          <p className="mt-6 max-w-[58ch] text-lg leading-relaxed text-muted">{closing.text}</p>
        </Reveal>
      </Section>

      {/* One navy closing block: the moving business line is its top band, the footer sits under it.
          "Contact us" lands here, with the head office in view, rather than on the vision above. */}
      <div id="contact" className="relative overflow-hidden bg-accent text-on-accent selection:bg-gold selection:text-accent">
        {/* Depth: a lift of light at the top left, a trace of the logo's gold at the right. */}
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_55%_at_10%_0%,rgb(255_255_255/0.09),transparent_70%),radial-gradient(45%_45%_at_100%_35%,color-mix(in_oklab,var(--gold)_14%,transparent),transparent_70%)]" />

        <div className="relative overflow-hidden border-b border-on-accent/10 py-6" aria-label={`Our businesses: ${closing.businesses.join(', ')}`}>
          <motion.ul
            className="flex w-max gap-14 whitespace-nowrap text-2xl font-medium tracking-tight md:gap-20 md:text-4xl"
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 40, ease: 'linear', repeat: Infinity }}
            aria-hidden
          >
            {row.map((b, i) => (
              <li key={i}>{b}</li>
            ))}
          </motion.ul>
        </div>

        <Section className="relative pt-16 md:pt-24">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-8">
            <div className="lg:col-span-8">
              <a href={home ? '#top' : '/'} onClick={onNav('top')} aria-label="Yashvi Group home" className={`inline-flex items-center gap-4 rounded-sm ${focusRing}`}>
                <Mark light className="h-12" />
                <span className="leading-tight">
                  <span className="block text-xl font-semibold tracking-tight">Yashvi Group</span>
                  <span className="block text-sm tracking-wide text-on-accent/65">of Companies</span>
                </span>
              </a>
              {/* Fluid so each sentence keeps its own line from phone to desktop. */}
              <p className="mt-10 text-[clamp(2.25rem,4.7vw,3.75rem)] font-medium leading-[1.05] tracking-tight">
                {closing.tagline.split(/(?<=\.)\s+/).map((line, i) => (
                  <span key={line} className={`block ${i === 2 ? 'text-on-accent/55' : ''}`}>
                    {line.slice(0, -1)}<span className="text-gold">.</span>
                  </span>
                ))}
              </p>
            </div>

            <div className="rounded-2xl border border-on-accent/10 bg-on-accent/[0.04] p-6 md:p-8 lg:col-span-4 lg:col-start-9">
              <ColHead>Head office</ColHead>
              <p className="mt-5 flex items-start gap-3 text-lg font-medium leading-snug">
                <MapPin size={20} weight="fill" className="mt-0.5 shrink-0 text-gold" aria-hidden />
                {contact.location}
              </p>
              {contact.email ? (
                <a href={`mailto:${contact.email}`} className={`mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-gold px-6 text-[15px] font-medium text-accent transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] ${focusRing}`}>
                  Get in touch <ArrowUpRight size={16} weight="bold" aria-hidden />
                </a>
              ) : (
                <p className="mt-3 pl-8 text-sm text-on-accent/60">Contact details will be published here.</p>
              )}
            </div>
          </div>

          <div className="mt-16 grid grid-cols-2 gap-x-6 gap-y-12 border-t border-on-accent/10 pt-12 md:mt-20 lg:grid-cols-12 lg:gap-x-8">
            <nav aria-label="The Group" className="lg:col-span-3">
              <ColHead>The Group</ColHead>
              <ul className="mt-4">
                {groupLinks.map(([label, id]) => (
                  <li key={id}>
                    <FootLink href={hrefOf(id)} onClick={onNav(id)}>{label}</FootLink>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Businesses" className="lg:col-span-5">
              <ColHead>Businesses</ColHead>
              <ul className="mt-4 lg:columns-2 lg:gap-x-8">
                {ventures.map((v) => (
                  <li key={v.id}>
                    <FootLink href={`/businesses/#${v.id}`} onClick={onNav(v.id)}>{v.tab ?? v.name}</FootLink>
                  </li>
                ))}
              </ul>
              <a href="/businesses/" className={`group mt-5 inline-flex min-h-11 items-center gap-2 rounded-full border border-on-accent/25 pl-5 pr-4 text-sm font-medium transition-[color,background-color,border-color] duration-200 hover:border-gold hover:bg-gold hover:text-accent ${focusRing}`}>
                All businesses
                <ArrowRight size={14} weight="bold" className="transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden />
              </a>
            </nav>

            {/* Lines up under the head office card; two-up on a tablet so the rows do not stretch. */}
            <div className="col-span-2 lg:col-span-4 lg:col-start-9">
              <ColHead>At a glance</ColHead>
              <dl className="mt-4 grid md:grid-cols-2 md:gap-x-10 lg:grid-cols-1">
                {glance.map((s) => (
                  <div key={s.label} className="flex items-baseline justify-between gap-4 border-t border-on-accent/10 py-3.5">
                    <dt className="text-sm text-on-accent/60">{s.label}</dt>
                    <dd className="num text-2xl font-medium tracking-tight">{s.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="mt-16 flex flex-col-reverse gap-6 border-t border-on-accent/10 pt-8 md:flex-row md:items-center md:justify-between md:gap-12">
            <div className="max-w-[80ch] space-y-1.5 text-xs leading-relaxed text-on-accent/55">
              <p className="text-on-accent/85">© 2026 Yashvi Group of Companies</p>
              <p>{financials.note}</p>
            </div>
            <button
              type="button" onClick={() => go('top')}
              className={`group inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-2 self-start rounded-full border border-on-accent/25 py-1.5 pl-5 pr-1.5 text-sm font-medium transition-[color,background-color,border-color] duration-200 hover:border-gold hover:bg-gold hover:text-accent md:self-auto ${focusRing}`}
            >
              Back to top
              {/* Arrow swap on hover, as on the hero's Explore button: one leaves out the top, a twin rises in. */}
              <span className="relative grid size-8 place-items-center overflow-hidden rounded-full bg-on-accent text-accent">
                <ArrowUp size={14} weight="bold" aria-hidden className="transition-transform duration-300 ease-out group-hover:-translate-y-[200%]" />
                <ArrowUp size={14} weight="bold" aria-hidden className="absolute translate-y-[200%] transition-transform duration-300 ease-out group-hover:translate-y-0" />
              </span>
            </button>
          </div>
        </Section>

        {/* Signature: the name across the full width, rising once into view and clipped by the page's foot. */}
        <div aria-hidden className="relative mx-auto mt-8 max-w-[1320px] select-none overflow-hidden px-4 md:px-8">
          <motion.div
            initial={{ y: '35%', opacity: 0 }} whileInView={{ y: '18%', opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }} transition={{ duration: 1.2, ease }}
            className="whitespace-nowrap text-center text-[15.2vw] font-semibold leading-[0.9] tracking-[-0.055em] text-on-accent/[0.09] [mask-image:linear-gradient(to_bottom,black_40%,transparent)] min-[1320px]:text-[12.4rem]"
          >
            Yashvi Group
          </motion.div>
        </div>
      </div>
    </footer>
  )
}
