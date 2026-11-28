import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { ArrowUpRight } from '@phosphor-icons/react'
import { financials, growth, foundation, structure, closing, contact, ease } from './data'
import { Reveal, Photo, Stat, CountUp, Section, Head } from './ui'

const fmt = (n) => `₹${n.toFixed(2)} B`
const pct = (a, b) => `${b > a ? '+' : ''}${(((b - a) / a) * 100).toFixed(1)}%`

export function Financials() {
  const t = financials.turnover
  const max = Math.max(...t.map((x) => x.value))
  const first = t[0].value, last = t.at(-1).value
  const cagr = ((last / first) ** (1 / (t.length - 1)) - 1) * 100
  const total = financials.companyTotal
  const cmax = financials.byCompany[0].value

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
                <div className="num mb-3 text-xl font-medium md:text-2xl"><CountUp value={x.value.toFixed(2)} /></div>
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
              <div key={x.year}>
                {x.year}
                {i > 0 && <span className="num block text-accent xl:ml-2 xl:inline">{pct(t[i - 1].value, x.value)}</span>}
              </div>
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
        <div className="text-sm text-muted">FY 2025-26 turnover by company</div>
        <div className="mt-6 flex h-3 overflow-hidden rounded-full" aria-hidden>
          {financials.byCompany.map((c, i) => (
            <div key={c.name} style={{ width: `${(c.value / total) * 100}%`, opacity: 1 - i * 0.14 }} className="bg-accent" />
          ))}
        </div>
        <ul className="mt-10 space-y-6">
          {financials.byCompany.map((c, i) => (
            <li key={c.name} className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-2 md:grid-cols-[16rem_1fr_8rem] md:items-center md:gap-8 lg:grid-cols-[19rem_1fr_8rem]">
              <div>
                <div className="font-medium">{c.name}</div>
                {c.label && <div className="text-sm text-muted">{c.label}</div>}
              </div>
              <div className="col-span-2 h-2.5 md:order-none md:col-span-1">
                <motion.div
                  className="h-full origin-left rounded-full bg-accent"
                  style={{ width: `${Math.max((c.value / cmax) * 100, 0.6)}%`, opacity: 1 - i * 0.14 }}
                  initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: i * 0.06, ease }}
                />
              </div>
              <div className="num row-start-1 col-start-2 whitespace-nowrap text-right text-sm md:col-start-auto md:row-start-auto">
                <span className="font-medium">{fmt(c.value)}</span>
                <span className="ml-2 text-muted">{((c.value / total) * 100).toFixed(1)}%</span>
              </div>
            </li>
          ))}
          <li className="grid grid-cols-[1fr_auto] gap-4 border-t border-line pt-6 md:grid-cols-[16rem_1fr_8rem] md:gap-8 lg:grid-cols-[19rem_1fr_8rem]">
            <div className="font-medium">Company-wise total</div>
            <div className="hidden md:block" />
            <div className="num text-right text-sm font-medium">{fmt(total)}</div>
          </li>
        </ul>
        <p className="mt-8 max-w-[80ch] text-xs leading-relaxed text-muted">{financials.note}</p>
      </Reveal>
    </Section>
  )
}

// Growth roadmap: initiatives from the profile with their stated status. The spine draws itself as you scroll.
export function Growth() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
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
          <motion.span style={{ scaleY: reduce ? 1 : draw }} className="absolute bottom-2 left-[7px] top-2 w-px origin-top bg-accent md:left-[9px]" aria-hidden />
          {growth.items.map((g, i) => (
            <Reveal as="li" key={g.title} delay={i * 0.05} className="relative">
              <span className="absolute -left-7 top-8 grid size-4 place-items-center rounded-full border-2 border-accent bg-surface md:-left-10 md:size-5" aria-hidden />
              <a href={`#${g.id}`} className="group block rounded-xl bg-bg p-6 transition-shadow duration-500 hover:shadow-[0_18px_40px_-22px_rgba(32,57,106,0.35)] md:p-9">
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

// Vision, the businesses in one moving line (the page's only marquee), and the investor contact.
export function Closing() {
  const reduce = useReducedMotion()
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

      <div className="overflow-hidden border-y border-line py-6" aria-label={`Our businesses: ${closing.businesses.join(', ')}`}>
        <motion.ul
          className="flex w-max gap-14 whitespace-nowrap text-2xl font-medium tracking-tight text-muted md:gap-20 md:text-4xl"
          animate={reduce ? undefined : { x: ['0%', '-50%'] }}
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
          <div>
            <div className="text-lg font-semibold">Yashvi Group of Companies</div>
            <div className="mt-1 text-sm text-muted">{closing.tagline}</div>
          </div>
          <div className="text-sm text-muted">{contact.location}</div>
          <div className="md:justify-self-end">
            {contact.email ? (
              <a href={`mailto:${contact.email}`} className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-[15px] font-medium text-on-accent transition active:scale-[0.98]">
                Contact investor relations <ArrowUpRight size={16} />
              </a>
            ) : (
              <p className="max-w-[32ch] text-sm text-muted">Investor relations contact details will be published here.</p>
            )}
          </div>
        </div>
        <div className="mt-14 space-y-2 border-t border-line pt-8 text-xs leading-relaxed text-muted">
          <p>{financials.note}</p>
          <p>Images marked “Representative image” are illustrative and do not depict Group assets.</p>
          <p>© 2026 Yashvi Group of Companies</p>
        </div>
      </Section>
    </footer>
  )
}
