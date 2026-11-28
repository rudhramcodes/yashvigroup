import { ArrowRight } from '@phosphor-icons/react'
import { pillars, coal, salt, rmc, realestate, umbrella } from './data'
import { Reveal, Photo, Stat, Section, H2 } from './ui'

export default function Ventures() {
  return (
    <div id="ventures" className="py-24 md:py-36">
      <Section>
        <H2>One group. Many engines of growth.</H2>
        <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-muted">
          Eleven businesses, grouped by what they do: source, build, nourish, host, entertain, connect and give back.
        </p>
      </Section>
      {pillars.map((p) => (
        <div key={p.verb} className="mt-24 md:mt-36">
          <Section>
            <div className="border-t border-line pt-6 text-5xl font-medium tracking-tighter text-muted/40 md:text-7xl">{p.verb}</div>
          </Section>
          {p.ventures.map((v) => <Venture key={v.id} v={v} />)}
        </div>
      ))}
    </div>
  )
}

function Head({ v }) {
  return (
    <>
      <div className="flex flex-wrap items-center gap-3 text-sm text-muted">
        <span className="font-medium text-ink">{v.name}</span>
        <span>{v.entity}</span>
        {v.status && <span className="rounded-full border border-accent px-3 py-0.5 text-accent">{v.status}</span>}
      </div>
      <h3 className="mt-5 max-w-[20ch] text-3xl font-medium leading-[1.1] tracking-tight md:text-4xl">{v.title}</h3>
      <p className="mt-5 max-w-[56ch] text-lg leading-relaxed text-muted">{v.text}</p>
      {v.tags && (
        <ul className="mt-6 flex flex-wrap gap-2">
          {v.tags.map((t) => <li key={t} className="rounded-full bg-surface px-4 py-1.5 text-sm">{t}</li>)}
        </ul>
      )}
    </>
  )
}

const Stats = ({ stats, cols = 'grid-cols-2' }) =>
  stats.length > 0 && (
    <div className={`mt-10 grid gap-x-8 gap-y-10 ${cols}`}>
      {stats.map((s) => <Stat key={s.label} {...s} />)}
    </div>
  )

const extras = { coal: Coal, salt: Salt, rmc: Rmc, realestate: RealEstate, umbrella: Umbrella }

function Venture({ v }) {
  const Extra = extras[v.extra]
  let body

  if (v.layout === 'full')
    body = (
      <>
        <Reveal><Photo src={v.img} alt={v.name} className="aspect-[16/9] w-full md:aspect-[21/9]" /></Reveal>
        <div className="mt-12 grid gap-10 md:grid-cols-[1fr_1fr] md:gap-20">
          <Reveal><Head v={v} /></Reveal>
          <Reveal delay={0.1}><Stats stats={v.stats} /></Reveal>
        </div>
      </>
    )
  else if (v.layout === 'bento')
    body = (
      <div className="grid gap-4 md:grid-cols-6 md:grid-rows-[auto_auto]">
        <Reveal className="rounded-xl bg-surface p-8 md:col-span-3 md:p-12"><Head v={v} /></Reveal>
        <Reveal delay={0.05} className="md:col-span-3"><Photo src={v.img} alt={v.name} className="h-full min-h-72 w-full" /></Reveal>
        {v.stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.05} className="rounded-xl border border-line p-8 md:col-span-2">
            <Stat {...s} />
          </Reveal>
        ))}
        {v.gallery?.map((g, i) => (
          <Reveal key={g} delay={i * 0.05} className="md:col-span-3"><Photo src={g} alt={`${v.name} facility`} className="aspect-[3/2] w-full" /></Reveal>
        ))}
      </div>
    )
  else if (v.layout === 'media')
    body = (
      <>
        <Reveal className="max-w-3xl"><Head v={v} /></Reveal>
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {v.channels.map((c, i) => (
            <Reveal key={c.name} delay={i * 0.08} className="rounded-xl bg-surface p-8 md:p-12">
              <div className="text-xl font-medium">{c.name}</div>
              <div className="num mt-10 text-5xl font-medium tracking-tight md:text-6xl">{c.reach}</div>
              <div className="mt-2 text-sm text-muted">{c.reachLabel}</div>
              <div className="mt-10 grid grid-cols-2 gap-8 border-t border-line pt-8">
                <Stat value={c.followers} label="Followers" />
                <Stat value={c.pieces.split(' ')[0]} label={c.pieces.split(' ').slice(1).join(' ')} />
              </div>
            </Reveal>
          ))}
        </div>
      </>
    )
  else {
    const flip = v.layout === 'split-r'
    body = (
      <div className="grid items-center gap-10 md:grid-cols-2 md:gap-20">
        <Reveal className={flip ? 'md:order-2' : ''}><Photo src={v.img} alt={v.name} className="aspect-[4/5] w-full" /></Reveal>
        <Reveal delay={0.1}>
          <Head v={v} />
          <Stats stats={v.stats} />
        </Reveal>
      </div>
    )
  }

  return (
    <Section id={v.id} className="mt-16 md:mt-24">
      {body}
      {Extra && <Extra />}
    </Section>
  )
}

function Coal() {
  return (
    <Reveal className="mt-16 grid gap-10 rounded-xl border border-line p-8 md:grid-cols-[1fr_2fr] md:p-12">
      <div>
        <div className="text-sm text-muted">Sourcing network</div>
        <ul className="mt-5 space-y-2 text-2xl font-medium tracking-tight">
          {coal.origins.map((o) => <li key={o}>{o}</li>)}
        </ul>
      </div>
      <div>
        <div className="text-sm text-muted">Integrated supply chain</div>
        <ol className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-3">
          {coal.chain.map((c, i) => (
            <li key={c} className="flex items-center gap-2">
              <span className="rounded-full bg-surface px-4 py-2 text-sm">{c}</span>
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
    <Reveal className="mt-12 grid gap-4 md:grid-cols-3">
      {salt.map((s) => (
        <div key={s.label} className="rounded-xl bg-surface p-8">
          <div className="num text-2xl font-medium">{s.value}</div>
          <div className="mt-2 text-sm text-muted">{s.label}</div>
        </div>
      ))}
    </Reveal>
  )
}

function Rmc() {
  return (
    <Reveal className="mt-12 grid gap-10 border-t border-line pt-10 md:grid-cols-2">
      {[['Projects served', rmc.projects], ['Clients', rmc.clients]].map(([label, items]) => (
        <div key={label}>
          <div className="text-sm text-muted">{label}</div>
          <ul className="mt-4 flex flex-wrap gap-2">
            {items.map((x) => <li key={x} className="rounded-full border border-line px-4 py-2 text-sm">{x}</li>)}
          </ul>
        </div>
      ))}
    </Reveal>
  )
}

// Portfolio statistics: mixed units (sq ft, count, ₹), so tiles rather than a shared-axis chart.
function RealEstate() {
  return (
    <Reveal className="mt-4 grid gap-4 md:grid-cols-[2fr_1fr]">
      <div className="rounded-xl border border-line p-8 md:p-12">
        <div className="text-sm text-muted">Portfolio at a glance</div>
        <div className="mt-8 grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-4">
          {realestate.stats.map((s) => (
            <div key={s.label}>
              <div className="num whitespace-nowrap text-3xl font-medium tracking-tight">{s.display}</div>
              <div className="mt-1 text-sm text-muted">{s.unit ? `${s.unit}, ` : ''}{s.label.toLowerCase()}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="rounded-xl bg-accent p-8 text-on-accent md:p-12">
        <div className="text-sm opacity-80">Selected tenants</div>
        <ul className="mt-6 space-y-2 text-3xl font-semibold tracking-tight">
          {realestate.brands.map((b) => <li key={b}>{b}</li>)}
        </ul>
      </div>
    </Reveal>
  )
}

// "One umbrella" visual: canopy = the brand, underneath = everything it runs end to end.
function Umbrella() {
  return (
    <Reveal className="mt-16 rounded-xl bg-surface px-6 py-12 md:px-12 md:py-16">
      <div className="mx-auto max-w-4xl">
        <div className="relative mx-auto flex aspect-[3/1] w-full items-center justify-center rounded-t-full border-x border-t-[3px] border-accent">
          <div className="text-center">
            <div className="text-2xl font-semibold tracking-tight md:text-4xl">{umbrella.name}</div>
            <div className="mt-2 text-sm text-muted">Everything under one umbrella</div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 border-t border-line pt-6 md:grid-cols-5">
          {umbrella.capabilities.map((c) => (
            <div key={c} className="rounded-xl bg-bg px-4 py-4 text-center text-sm font-medium">{c}</div>
          ))}
        </div>
        <ul className="mt-8 flex flex-wrap justify-center gap-2">
          {umbrella.formats.map((f, i) => (
            <li key={f} className={`rounded-full px-4 py-2 text-sm ${i === 0 ? 'bg-accent text-on-accent' : 'border border-line'}`}>{f}</li>
          ))}
        </ul>
      </div>
    </Reveal>
  )
}
