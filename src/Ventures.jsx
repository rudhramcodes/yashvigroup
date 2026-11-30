import { useState } from 'react'
import { motion } from 'motion/react'
import { ArrowRight, ArrowUpRight, Confetti, MicrophoneStage, Ticket, Handshake, Megaphone } from '@phosphor-icons/react'
import { portfolio, financials, pillars, coal, salt, rmc, realestate, umbrella, ease } from './data'
import { Reveal, Photo, Stat, CountUp, Section, Head } from './ui'

// Group portfolio as the seven-stage ecosystem: each stage lists its sectors (linked to their chapters), and
// on desktop a sticky picture follows the stage under the pointer or keyboard focus.
export function Portfolio() {
  const [on, setOn] = useState(0)
  const coalSalt = financials.byCompany.filter((c) => ['Coal', 'Industrial Salt'].includes(c.business)).reduce((s, c) => s + c.value, 0)
  const metric = (m) => (m === 'coalSalt' ? `₹${coalSalt.toFixed(2)} B FY 2025-26 turnover, coal and salt companies` : m)
  const sector = Object.fromEntries(portfolio.sectors.map((s) => [s.id, s]))
  const stages = portfolio.stages
  // Business chapters live on /businesses/; anything else (the foundation) is on this page.
  const chapters = new Set(pillars.flatMap((p) => p.ventures.map((v) => v.id)))

  return (
    <section id="portfolio" className="bg-surface py-20 md:py-28">
      <div className="mx-auto max-w-[1320px] px-4 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <Head title={portfolio.title} text={portfolio.text} />
          <div className="num flex gap-8 text-sm text-muted">
            <span><span className="block text-3xl font-medium text-ink">{String(stages.length).padStart(2, '0')}</span>stages</span>
            <span><span className="block text-3xl font-medium text-ink">{portfolio.sectors.length}</span>sectors</span>
          </div>
        </div>

        <div className="mt-14 grid gap-10 xl:grid-cols-[minmax(0,1fr)_minmax(0,28rem)] xl:gap-16">
          <ol className="border-b border-line">
            {stages.map((st, i) => (
              <li
                key={st.verb}
                onMouseEnter={() => setOn(i)}
                onFocus={() => setOn(i)}
                className="relative border-t border-line py-6 sm:grid sm:grid-cols-[3rem_minmax(0,11rem)_minmax(0,1fr)] sm:grid-rows-[auto_1fr] lg:grid-cols-[3rem_minmax(0,14rem)_minmax(0,1fr)] sm:gap-x-6 sm:py-7 xl:grid-cols-[3rem_minmax(0,10rem)_minmax(0,1fr)] xl:py-6"
              >
                {/* The live stage's rule draws across the top border (desktop, where hover drives the panel). */}
                <span aria-hidden className={`absolute inset-x-0 -top-px hidden h-px origin-left bg-accent transition-transform duration-700 ease-out xl:block ${on === i ? 'scale-x-100' : 'scale-x-0'}`} />
                {/* Phone: a wide picture with number and verb set on it. sm+: the parts drop into the row grid. */}
                <div className="relative overflow-hidden rounded-xl sm:contents">
                  <StageThumb st={st} className="aspect-[16/10] w-full sm:col-start-2 sm:row-start-2 sm:mt-4 sm:aspect-[4/3] xl:hidden" />
                  {st.img && <span aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent sm:hidden" />}
                  <div className="absolute bottom-4 left-4 right-4 text-white sm:contents">
                    <span className={`num block text-xs text-white/80 transition-colors duration-300 sm:col-start-1 sm:row-start-1 sm:pt-1 sm:text-sm sm:text-muted ${on === i ? 'xl:text-accent' : ''}`}>{String(i + 1).padStart(2, '0')}</span>
                    <h3 className="mt-0.5 text-2xl font-medium leading-tight tracking-tight sm:col-start-2 sm:row-start-1 sm:mt-0 sm:text-xl sm:text-ink md:text-2xl">{st.verb}</h3>
                  </div>
                </div>

                <ul className={`mt-4 grid gap-3 sm:col-start-3 sm:row-span-2 sm:row-start-1 sm:mt-0 ${st.sectors.length > 1 ? 'md:grid-cols-2' : ''}`}>
                  {st.sectors.map((id) => {
                    const s = sector[id]
                    return (
                      <li key={id}>
                        <a
                          href={chapters.has(id) ? `/businesses/#${id}` : `#${id}`}
                          className="group flex h-full flex-col rounded-xl border border-line bg-bg p-4 transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-0.5 hover:border-accent/30 hover:shadow-[0_14px_30px_-18px_rgba(32,57,106,0.45)] focus-visible:-translate-y-0.5 active:translate-y-0"
                        >
                          <span className="flex items-start justify-between gap-3">
                            <span className="font-medium">{s.sector}</span>
                            <ArrowUpRight size={16} className="mt-0.5 shrink-0 text-muted transition-[transform,color] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                          </span>
                          <span className="mt-1 text-sm text-muted">{s.interests}</span>
                          <span className="num mt-auto pt-4 text-sm text-accent">
                            <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]">{metric(s.metric)}</span>
                          </span>
                        </a>
                      </li>
                    )
                  })}
                </ul>
              </li>
            ))}
          </ol>

          {/* Desktop: one picture per stage, cross-fading to the live stage. */}
          <div className="hidden xl:block">
            <div className="sticky top-28 aspect-[4/5] overflow-hidden rounded-xl bg-accent">
              {stages.map((st, i) => (
                <div
                  key={st.verb}
                  aria-hidden={on !== i}
                  className={`absolute inset-0 transition-[opacity,transform] duration-700 ease-out ${on === i ? 'scale-100 opacity-100' : 'scale-[1.04] opacity-0'}`}
                >
                  <StageThumb st={st} big className="size-full" />
                </div>
              ))}
              <div className="num absolute bottom-5 left-5 flex gap-1.5" aria-hidden>
                {stages.map((st, i) => (
                  <span key={st.verb} className={`h-1 rounded-full bg-white transition-all duration-500 ${on === i ? 'w-6 opacity-100' : 'w-1.5 opacity-50'}`} />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-6">
          <p className="max-w-[48ch] text-muted">Operations, numbers and photographs for every business, on one page.</p>
          <a
            href="/businesses/"
            className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-6 py-3 text-[15px] font-medium text-on-accent transition-transform duration-300 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]"
          >
            Explore all businesses
            <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  )
}

// A stage's picture, or its figure set large on navy where the stage has no photograph.
function StageThumb({ st, big, className = '' }) {
  // The panel (xl) and the row picture (below xl) never show together, so both carry the alt text.
  if (st.img) return <img src={st.img} alt={st.alt} loading="lazy" referrerPolicy="no-referrer" className={`rounded-xl object-cover sm:rounded-lg xl:rounded-none ${className}`} />
  return (
    <div aria-hidden={!big} className={`grid place-items-center rounded-xl bg-accent text-on-accent sm:rounded-lg xl:rounded-none ${className}`}>
      {big
        ? <div className="text-center"><div className="num text-6xl font-medium tracking-tighter">{st.figure}</div><div className="mt-3 opacity-70">{st.unit}</div></div>
        : <div className="pb-6 text-center sm:pb-0"><div className="num text-4xl font-medium tracking-tighter sm:text-xl lg:text-2xl">{st.figure}</div><div className="mt-1 text-sm opacity-70 sm:text-xs">{st.unit}</div></div>}
    </div>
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
    <Section id={v.id} className="mt-12 scroll-mt-20 md:mt-16">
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
