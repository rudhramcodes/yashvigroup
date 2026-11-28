import { motion } from 'motion/react'
import { ArrowRight } from '@phosphor-icons/react'
import { financials, ecosystem, foundation, vision, contact } from './data'
import { Reveal, Photo, Stat, Section, H2, ease } from './ui'

const fmt = (n) => `₹${n.toFixed(2)} B`
const pct = (a, b) => `${b > a ? '+' : ''}${(((b - a) / a) * 100).toFixed(1)}%`

export function Financials() {
  const t = financials.turnover
  const max = Math.max(...t.map((x) => x.value))
  const first = t[0].value, last = t.at(-1).value
  const cagr = ((last / first) ** (1 / (t.length - 1)) - 1) * 100
  const total = financials.byCompany.reduce((s, c) => s + c.value, 0)
  const cmax = financials.byCompany[0].value

  return (
    <Section id="financials" className="py-24 md:py-36">
      <H2>Consistent scale, growing every year.</H2>
      <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-muted">Reported group turnover over the last three financial years.</p>

      <div className="mt-16 grid gap-4 md:grid-cols-[3fr_2fr]">
        {/* 3-year turnover growth */}
        <Reveal className="rounded-xl border border-line p-8 md:p-12">
          <div className="text-sm text-muted">Group turnover, ₹ billion</div>
          <div className="mt-10 grid h-80 grid-cols-3 items-end gap-6 md:gap-10" role="img" aria-label={t.map((x) => `${x.year} ${fmt(x.value)}`).join(', ')}>
            {t.map((x, i) => (
              <div key={x.year} className="flex h-full flex-col justify-end">
                <div className="num mb-3 text-xl font-medium md:text-2xl">{x.value.toFixed(2)}</div>
                <motion.div
                  className={`origin-bottom rounded-t-lg ${i === t.length - 1 ? 'bg-accent' : 'bg-ink/15'}`}
                  style={{ height: `${(x.value / max) * 78}%` }}
                  initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: i * 0.12, ease }}
                />
              </div>
            ))}
          </div>
          <div className="mt-4 grid grid-cols-3 gap-6 whitespace-nowrap border-t border-line pt-4 text-xs text-muted md:gap-10 md:text-sm">
            {t.map((x, i) => (
              <div key={x.year}>
                {x.year}
                {i > 0 && <span className="num block text-accent md:ml-2 md:inline">{pct(t[i - 1].value, x.value)}</span>}
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1} className="flex flex-col justify-between gap-12 rounded-xl bg-surface p-8 md:p-12">
          <Stat big value={`${cagr.toFixed(1)}%`} label={`Two-year turnover CAGR, ${t[0].year.slice(3)} to ${t.at(-1).year.slice(3)}`} />
          <Stat value={`${(last / first).toFixed(2)}x`} label="Turnover in FY 2025-26 versus FY 2023-24" />
          <Stat value={fmt(last)} label="FY 2025-26 group turnover" />
        </Reveal>
      </div>

      {/* Business and company-wise contribution */}
      <Reveal className="mt-4 rounded-xl border border-line p-8 md:p-12">
        <div className="text-sm text-muted">FY 2025-26 turnover by company and business</div>
        <div className="mt-6 flex h-3 overflow-hidden rounded-full" aria-hidden>
          {financials.byCompany.map((c, i) => (
            <div key={c.name} style={{ width: `${(c.value / total) * 100}%`, opacity: 1 - i * 0.14 }} className="bg-accent first:rounded-l-full" />
          ))}
        </div>
        <ul className="mt-10 space-y-6">
          {financials.byCompany.map((c, i) => (
            <li key={c.name} className="grid gap-2 md:grid-cols-[18rem_1fr_7rem] md:items-center md:gap-8">
              <div>
                <div className="font-medium">{c.business}</div>
                <div className="text-sm text-muted">{c.name}</div>
              </div>
              <div className="h-2.5">
                <motion.div
                  className="h-full origin-left rounded-full bg-accent"
                  style={{ width: `${Math.max((c.value / cmax) * 100, 0.8)}%`, opacity: 1 - i * 0.14 }}
                  initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: i * 0.06, ease }}
                />
              </div>
              <div className="num text-sm md:text-right">
                <span className="font-medium">{fmt(c.value)}</span>
                <span className="ml-2 text-muted">{((c.value / total) * 100).toFixed(1)}%</span>
              </div>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  )
}

export function Ecosystem() {
  return (
    <section className="bg-ink py-24 text-bg md:py-32">
      <div className="mx-auto max-w-[1320px] px-4 md:px-8">
        <H2>One connected business ecosystem.</H2>
        <ol className="mt-14 grid gap-3 md:grid-cols-7">
          {ecosystem.map((e, i) => (
            <Reveal as="li" key={e.verb} delay={i * 0.06} className="relative rounded-xl border border-bg/15 p-5">
              <div className="text-lg font-medium">{e.verb}</div>
              <div className="mt-2 text-sm opacity-60">{e.items}</div>
              {i < ecosystem.length - 1 && (
                <ArrowRight size={14} className="absolute -right-[11px] top-1/2 z-10 hidden -translate-y-1/2 rounded-full bg-ink md:block" />
              )}
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function Foundation() {
  return (
    <Section id="foundation" className="py-24 md:py-36">
      <H2>{foundation.title}</H2>
      <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-muted">{foundation.text}</p>
      <ul className="-mx-4 mt-14 flex snap-x gap-4 overflow-x-auto px-4 pb-4 md:mx-0 md:grid md:grid-cols-5 md:overflow-visible md:px-0">
        {foundation.pillars.map((p, i) => (
          <Reveal as="li" key={p.name} delay={i * 0.06} className="w-64 shrink-0 snap-start md:w-auto">
            <Photo src={p.img} alt={p.name} className="aspect-[4/5] w-full" />
            <div className="mt-4 font-medium">{p.name}</div>
            <p className="mt-1 text-sm leading-relaxed text-muted">{p.text}</p>
          </Reveal>
        ))}
      </ul>
      <div className="mt-20 grid grid-cols-2 gap-x-8 gap-y-12 border-t border-line pt-12 md:grid-cols-5">
        {foundation.stats.map((s, i) => <Reveal key={s.label} delay={i * 0.05}><Stat {...s} /></Reveal>)}
      </div>
    </Section>
  )
}

export function Closing() {
  return (
    <footer id="contact" className="border-t border-line">
      <Section className="py-24 md:py-36">
        <Reveal>
          <p className="max-w-[30ch] text-3xl font-medium leading-[1.2] tracking-tight md:text-5xl">{vision}</p>
        </Reveal>
        <div className="mt-20 grid gap-10 md:grid-cols-3">
          <div>
            <div className="text-lg font-semibold">Yashvi Group of Companies</div>
            <div className="mt-1 text-sm text-muted">Building businesses. Creating value. Growing together.</div>
          </div>
          <div className="text-sm text-muted">{contact.address}</div>
          <a href={`mailto:${contact.email}`} className="inline-flex w-fit items-center gap-2 self-start rounded-full bg-accent px-6 py-3 text-[15px] font-medium text-on-accent transition active:scale-[0.98] md:justify-self-end">
            Contact us <ArrowRight size={16} />
          </a>
        </div>
        <div className="mt-16 text-xs text-muted">© {new Date().getFullYear()} Yashvi Group of Companies</div>
      </Section>
    </footer>
  )
}
