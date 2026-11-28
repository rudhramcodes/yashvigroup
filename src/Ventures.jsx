import { motion } from 'motion/react'
import { ArrowRight, ArrowUpRight, Confetti, MicrophoneStage, Ticket, Handshake, Megaphone } from '@phosphor-icons/react'
import { portfolio, financials, pillars, coal, salt, rmc, realestate, umbrella, ease } from './data'
import { Reveal, Photo, Stat, CountUp, Section, Head } from './ui'

// Group Portfolio at a Glance: every sector on one screen, each tile jumping to its chapter, then the ecosystem flow.
export function Portfolio() {
  const coalSalt = financials.byCompany.filter((c) => ['Coal', 'Industrial Salt'].includes(c.business)).reduce((s, c) => s + c.value, 0)
  const metric = (m) => (m === 'coalSalt' ? `₹${coalSalt.toFixed(2)} B FY 2025-26 turnover, coal and salt companies` : m)

  return (
    <section id="portfolio" className="bg-surface py-20 md:py-28">
      <div className="mx-auto max-w-[1320px] px-4 md:px-8">
        <Head title={portfolio.title} text={portfolio.text} />

        <ul className="mt-14 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {portfolio.sectors.map((s, i) => (
            <motion.li
              key={s.sector}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: (i % 4) * 0.06, ease }}
              // 10 sectors in a 4-column grid: the first and last tiles span two columns so every row is full.
              className={i === 0 || i === portfolio.sectors.length - 1 ? 'sm:col-span-2' : ''}
            >
              <a
                href={`#${s.id}`}
                className={`group flex h-full flex-col rounded-xl p-6 transition-shadow duration-500 hover:shadow-[0_18px_40px_-20px_rgba(32,57,106,0.35)] ${
                  i === 0 ? 'bg-accent text-on-accent lg:p-10' : 'bg-bg'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className={`text-sm ${i === 0 ? 'opacity-80' : 'text-muted'}`}>{s.interests}</div>
                  <ArrowUpRight size={18} className="shrink-0 opacity-50 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
                </div>
                <div className={`mt-auto pt-10 font-medium tracking-tight ${i === 0 ? 'text-3xl md:text-4xl' : 'text-lg'}`}>{s.sector}</div>
                <div className={`num mt-2 text-sm ${i === 0 ? 'opacity-90' : 'text-accent'}`}>{metric(s.metric)}</div>
              </a>
            </motion.li>
          ))}
        </ul>

        {/* The Yashvi business ecosystem, as the profile describes it. */}
        <ol className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
          {portfolio.flow.map((e, i) => (
            <Reveal as="li" key={e.verb} delay={i * 0.06} className={`relative rounded-xl border border-line bg-bg p-5 ${i === portfolio.flow.length - 1 ? 'sm:col-span-2 xl:col-span-1' : ''}`}>
              <div className="font-medium">{e.verb}</div>
              <div className="mt-1.5 text-sm text-muted">{e.items}</div>
              {i < portfolio.flow.length - 1 && (
                <ArrowRight size={14} className="absolute -right-[11px] top-1/2 z-10 hidden -translate-y-1/2 rounded-full bg-surface text-accent xl:block" />
              )}
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default function Ventures() {
  return (
    <div id="ventures" className="pb-20 pt-4 md:pb-28">
      {pillars.map((p) => (
        <div key={p.verb} className="mt-16 md:mt-24">
          <Section>
            <Reveal>
              <div className="border-t border-line pt-6 text-5xl font-medium tracking-tighter text-muted/40 md:text-7xl">{p.verb}</div>
            </Reveal>
          </Section>
          {p.ventures.map((v) => <Venture key={v.id} v={v} />)}
        </div>
      ))}
    </div>
  )
}

function ChapterHead({ v }) {
  return (
    <>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted">
        <span className="font-medium text-ink">{v.name}</span>
        <span>{v.entity}</span>
        {v.status && <span className="rounded-full border border-accent px-3 py-0.5 text-accent">{v.status}</span>}
      </div>
      <h3 className="mt-5 max-w-[22ch] text-3xl font-medium leading-[1.1] tracking-tight md:text-4xl">{v.title}</h3>
      <p className="mt-5 max-w-[56ch] text-lg leading-relaxed text-muted">{v.text}</p>
      {v.revenue && (
        <div className="mt-6 inline-flex flex-wrap items-baseline gap-x-3 gap-y-1 rounded-xl bg-accent/[0.07] px-4 py-2.5">
          <span className="num shrink-0 whitespace-nowrap font-medium text-accent"><CountUp value={v.revenue} /></span>
          <span className="text-sm text-muted">FY 2025-26 turnover, {v.entity}</span>
        </div>
      )}
      {v.tags && (
        <div className="mt-6">
          {v.tagsLabel && <div className="mb-3 text-sm text-muted">{v.tagsLabel}</div>}
          <ul className="flex flex-wrap gap-2">
            {v.tags.map((t) => <li key={t} className="rounded-full bg-accent/[0.07] px-4 py-1.5 text-sm">{t}</li>)}
          </ul>
        </div>
      )}
    </>
  )
}

const Stats = ({ stats, cols = 'grid-cols-2 sm:grid-cols-2' }) =>
  stats.length > 0 && (
    <div className={`mt-10 grid gap-x-6 gap-y-8 sm:gap-x-8 sm:gap-y-10 ${cols}`}>
      {stats.map((s) => <Stat key={s.label} {...s} />)}
    </div>
  )

const extras = { coal: Coal, salt: Salt, rmc: Rmc, realestate: RealEstate, umbrella: Umbrella }

function Venture({ v }) {
  const Extra = extras[v.extra]
  // No photo supplied yet: drop the photo column instead of showing an empty box.
  const layout = !v.img && ['full', 'split', 'split-r'].includes(v.layout) ? 'text' : v.layout
  const alt = v.alt ?? v.name
  let body

  if (layout === 'full' || layout === 'text')
    body = (
      <>
        {v.img && <Reveal className="mb-8 md:mb-12"><Photo src={v.img} alt={alt} className="aspect-[4/3] w-full sm:aspect-[16/9] lg:aspect-[21/9]" /></Reveal>}
        <div className={`grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-20 ${v.img ? '' : 'border-t border-line pt-12'}`}>
          <Reveal><ChapterHead v={v} /></Reveal>
          <Reveal delay={0.1}><Stats stats={v.stats} /></Reveal>
        </div>
      </>
    )
  else if (layout === 'bento')
    body = (
      <div className="grid gap-4 sm:grid-cols-6">
        <Reveal className={`rounded-xl border border-line bg-surface p-6 sm:col-span-6 sm:p-8 md:p-12 ${v.img ? 'lg:col-span-3' : ''}`}><ChapterHead v={v} /></Reveal>
        {v.img && <Reveal delay={0.05} className="sm:col-span-6 lg:col-span-3"><Photo src={v.img} alt={alt} className="aspect-[16/10] h-full w-full lg:aspect-auto lg:min-h-72" /></Reveal>}
        {v.stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.05} className="rounded-xl border border-line bg-surface p-6 sm:col-span-2 md:p-8">
            <Stat {...s} />
          </Reveal>
        ))}
      </div>
    )
  else if (layout === 'media')
    body = (
      <>
        <Reveal className="max-w-3xl"><ChapterHead v={v} /></Reveal>
        <div className="mt-12 grid gap-4 lg:grid-cols-2">
          {v.channels.map((c, i) => (
            <Reveal key={c.name} delay={i * 0.08} className="rounded-xl border border-line bg-surface p-6 sm:p-8 md:p-12">
              <img src={c.logo} alt={c.name} referrerPolicy="no-referrer" className="h-12 w-auto sm:h-16" />
              <div className="num mt-8 whitespace-nowrap text-4xl font-medium tracking-tight sm:mt-10 sm:text-5xl xl:text-6xl"><CountUp value={c.reach} /></div>
              <div className="mt-2 text-sm text-muted">{c.reachLabel}</div>
              <div className="mt-8 grid grid-cols-2 gap-6 border-t border-line pt-8 sm:mt-10 sm:gap-8">
                <Stat value={c.followers} label="Followers" />
                <Stat value={c.pieces} label={c.piecesLabel} />
              </div>
            </Reveal>
          ))}
        </div>
      </>
    )
  else {
    const flip = layout === 'split-r'
    body = (
      <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-20">
        <Reveal className={flip ? 'lg:order-2' : ''}><Photo src={v.img} alt={alt} className="aspect-[4/3] w-full sm:aspect-[16/10] lg:aspect-[4/5]" /></Reveal>
        <Reveal delay={0.1}>
          <ChapterHead v={v} />
          <Stats stats={v.stats} />
        </Reveal>
      </div>
    )
  }

  return (
    <Section id={v.id} className="mt-12 md:mt-16">
      {body}
      {v.gallery && (
        <div className={`mt-4 grid gap-4 ${v.gallery.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
          {v.gallery.map((g, i) => (
            <Reveal key={g.src} delay={i * 0.05}><Photo src={g.src} alt={g.alt} className="aspect-[3/2] w-full" /></Reveal>
          ))}
        </div>
      )}
      {Extra && <Extra />}
    </Section>
  )
}

function Coal() {
  return (
    <Reveal className="mt-12 grid gap-8 rounded-xl border border-line bg-surface p-6 sm:p-8 md:grid-cols-[1fr_2fr] md:gap-10 md:p-12">
      <div>
        <div className="text-sm text-muted">Sourcing network</div>
        <ul className="mt-5 grid grid-cols-2 gap-2 text-xl font-medium tracking-tight sm:text-2xl md:grid-cols-1">
          {coal.origins.map((o) => <li key={o}>{o}</li>)}
        </ul>
      </div>
      <div>
        <div className="text-sm text-muted">Integrated operating model</div>
        <ol className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-3">
          {coal.chain.map((c, i) => (
            <li key={c} className="flex items-center gap-2">
              <span className="rounded-full bg-accent/[0.07] px-4 py-2 text-sm">{c}</span>
              {i < coal.chain.length - 1 && <ArrowRight size={14} className="text-muted" />}
            </li>
          ))}
        </ol>
      </div>
    </Reveal>
  )
}

function Salt() {
  return (
    <Reveal className="mt-12 grid gap-4 sm:grid-cols-3">
      {salt.map((s) => (
        <div key={s.label} className="rounded-xl border border-line bg-surface p-6 md:p-8">
          <div className="num text-2xl font-medium">{s.value}</div>
          <div className="mt-2 text-sm text-muted">{s.label}</div>
        </div>
      ))}
    </Reveal>
  )
}

function Rmc() {
  return (
    <Reveal className="mt-12 grid gap-8 border-t border-line pt-10 md:grid-cols-2 xl:grid-cols-3">
      {[['Projects served', rmc.projects], ['Clients', rmc.clients]].map(([label, items]) => (
        <div key={label}>
          <div className="text-sm text-muted">{label}</div>
          <ul className="mt-4 flex flex-wrap gap-2">
            {items.map((x) => <li key={x} className="rounded-full border border-line px-4 py-2 text-sm">{x}</li>)}
          </ul>
        </div>
      ))}
      <div className="rounded-xl border border-line bg-surface p-6">
        <div className="text-sm font-medium text-accent">Next</div>
        <p className="mt-2 text-sm leading-relaxed">{rmc.plan}</p>
      </div>
    </Reveal>
  )
}

// Portfolio statistics: mixed units (sq ft, count, ₹), so tiles rather than a shared-axis chart.
function RealEstate() {
  return (
    <Reveal className="mt-4 grid gap-4 lg:grid-cols-[2fr_1fr]">
      <div className="rounded-xl border border-line bg-surface p-6 sm:p-8 md:p-12">
        <div className="text-sm text-muted">Portfolio statistics</div>
        <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
          {realestate.stats.map((s) => (
            <div key={s.label}>
              <div className="num whitespace-nowrap text-[1.6rem] font-medium tracking-tight xl:text-3xl"><CountUp value={s.display} /></div>
              <div className="mt-1 text-sm text-muted">{s.unit ? `${s.unit}, ` : ''}{s.label.toLowerCase()}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-col rounded-xl bg-accent p-6 text-on-accent sm:p-8 md:p-12">
        <div className="text-sm opacity-80">Selected associations</div>
        <ul className="mt-6 space-y-2 text-3xl font-semibold tracking-tight">
          {realestate.brands.map((b) => <li key={b}>{b}</li>)}
        </ul>
        <div className="mt-auto pt-8 text-sm opacity-80">{realestate.location}</div>
      </div>
    </Reveal>
  )
}

// "One umbrella": the brand as a navy canopy that opens from the centre, five stems dropping to the
// capabilities it runs end to end, and what that delivers. Sequenced so the metaphor reads as it animates.
const umbrellaIcons = { stage: Confetti, mic: MicrophoneStage, ticket: Ticket, handshake: Handshake, megaphone: Megaphone }

// One trigger on the card; children follow via variants (a fully clipped element never reports "in view").
const seq = (delay, from, to) => ({ hidden: from, show: { ...to, transition: { duration: 0.6, delay, ease } } })

function Umbrella() {
  return (
    <motion.div
      initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}
      className="mt-12 overflow-hidden rounded-xl border border-line bg-surface"
    >
      <motion.div
        variants={{
          hidden: { clipPath: 'inset(0% 50% 0% 50%)' },
          show: { clipPath: 'inset(0% 0% 0% 0%)', transition: { duration: 1.1, ease } },
        }}
        className="grid gap-6 bg-accent px-6 py-8 text-on-accent sm:px-8 sm:py-10 md:grid-cols-[1fr_auto] md:items-end md:px-12 md:py-12"
      >
        <div>
          <div className="text-3xl font-medium tracking-tight md:text-4xl">{umbrella.name}</div>
          <div className="mt-2 opacity-75">{umbrella.line}</div>
        </div>
        <div className="w-fit rounded-xl bg-white/10 px-5 py-4">
          <div className="text-xs opacity-75">Flagship IP</div>
          <div className="mt-1 text-xl font-medium tracking-tight">{umbrella.flagship}</div>
        </div>
      </motion.div>

      <ul className="grid grid-cols-2 gap-3 px-4 pb-6 pt-6 sm:px-6 sm:pb-8 lg:grid-cols-5 lg:px-12 lg:pb-10 lg:pt-0">
        {umbrella.capabilities.map((c, i) => {
          const Icon = umbrellaIcons[c.icon]
          return (
            <li key={c.label} className={`flex flex-col items-center ${i === umbrella.capabilities.length - 1 ? 'col-span-2 lg:col-span-1' : ''}`}>
              {/* Stem from the canopy (desktop only, where the five sit in one row). */}
              <motion.span
                aria-hidden
                variants={seq(0.75 + i * 0.07, { scaleY: 0 }, { scaleY: 1 })}
                className="hidden h-10 w-px origin-top bg-accent/30 lg:block"
              />
              <motion.div
                variants={seq(0.95 + i * 0.07, { opacity: 0, y: 16 }, { opacity: 1, y: 0 })}
                whileHover={{ y: -3 }}
                className="flex w-full flex-col items-center gap-3 rounded-xl border border-line bg-bg px-4 py-6 text-center transition-colors hover:border-accent/40"
              >
                <span className="grid size-11 place-items-center rounded-full bg-accent/10 text-accent">
                  <Icon size={22} weight="duotone" />
                </span>
                <span className="text-sm font-medium">{c.label}</span>
              </motion.div>
            </li>
          )
        })}
      </ul>

      <motion.div
        variants={seq(1.35, { opacity: 0 }, { opacity: 1 })}
        className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line px-6 py-5 text-sm sm:gap-x-8 sm:px-8 md:px-12"
      >
        <span className="text-muted">Delivering</span>
        {umbrella.formats.map((f) => <span key={f} className="font-medium">{f}</span>)}
      </motion.div>
    </motion.div>
  )
}
