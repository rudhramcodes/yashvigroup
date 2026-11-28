import { motion } from 'motion/react'
import { ArrowDown } from '@phosphor-icons/react'
import { logo, hero, glance, founder, journey } from './data'
import { Reveal, Photo, Stat, Section, H2, ease } from './ui'

const links = [
  ['Group', '#group'],
  ['Ventures', '#ventures'],
  ['Financials', '#financials'],
  ['Foundation', '#foundation'],
]

export function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line/60 bg-bg/80 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-[1320px] items-center justify-between px-4 md:px-8">
        <a href="#top" aria-label="Yashvi Group home"><img src={logo} alt="Yashvi Group" referrerPolicy="no-referrer" className="h-12 w-auto dark:brightness-0 dark:invert" /></a>
        <div className="hidden items-center gap-8 text-sm text-muted md:flex">
          {links.map(([l, h]) => <a key={h} href={h} className="transition-colors hover:text-ink">{l}</a>)}
        </div>
        <a href="#contact" className="rounded-full bg-ink px-4 py-2 text-sm text-bg transition active:scale-[0.98]">Contact us</a>
      </nav>
    </header>
  )
}

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100dvh] items-end overflow-hidden">
      <img src={hero.img} alt="Kratos Lifestyle Club campus, Surat" fetchPriority="high" referrerPolicy="no-referrer" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0e0f11]/85 via-[#0e0f11]/35 to-transparent" />
      <div className="relative mx-auto w-full max-w-[1320px] px-4 pb-16 md:px-8 md:pb-24">
        <motion.h1
          initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease }}
          className="max-w-[14ch] text-5xl font-medium leading-[1.02] tracking-tight text-[#f4f4f2] md:text-7xl"
        >
          {hero.title}
        </motion.h1>
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.15, ease }}
          className="mt-6 flex flex-col gap-8 md:flex-row md:items-end md:justify-between"
        >
          <p className="max-w-[46ch] text-lg leading-relaxed text-[#f4f4f2]/80">{hero.sub}</p>
          <a href="#ventures" className="inline-flex w-fit items-center gap-2 rounded-full bg-[#f4f4f2] px-6 py-3 text-[15px] font-medium text-[#17181a] transition active:scale-[0.98]">
            Explore the group <ArrowDown size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  )
}

export function Glance() {
  return (
    <Section id="group" className="py-24 md:py-36">
      <div className="grid gap-16 md:grid-cols-[1.1fr_1fr] md:gap-24">
        <Reveal>
          <div className="num whitespace-nowrap text-7xl font-medium leading-none tracking-tighter text-accent lg:text-[9rem]">{glance.headline.value}</div>
          <p className="mt-4 text-muted">{glance.headline.label}</p>
          <p className="mt-10 max-w-[44ch] text-xl leading-relaxed">
            From a single coal shipment in 2014 to eleven verticals and nine companies, built on the west coast of India.
          </p>
        </Reveal>
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 self-end">
          {glance.stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.06} className={i === 4 ? 'col-span-2 border-t border-line pt-8' : ''}>
              <Stat {...s} />
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}

export function Founder() {
  return (
    <Section className="pb-24 md:pb-36">
      <div className="grid items-center gap-10 md:grid-cols-[5fr_7fr] md:gap-20">
        <Reveal><Photo src={founder.img} alt="Founder portrait" className="aspect-[4/5] w-full" /></Reveal>
        <Reveal delay={0.1}>
          <H2>Built by an operator who started with one cargo.</H2>
          <div className="mt-8 max-w-[58ch] space-y-5 text-lg leading-relaxed text-muted">
            {founder.story.map((p) => <p key={p}>{p}</p>)}
          </div>
          <div className="mt-10">
            <div className="font-medium">{founder.name}</div>
            <div className="text-sm text-muted">{founder.role}</div>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}

export function Journey() {
  return (
    <section className="border-y border-line bg-surface/50 py-24 md:py-32">
      <div className="mx-auto max-w-[1320px] px-4 md:px-8">
        <H2>From industrial commodities to a diversified group.</H2>
      </div>
      <ol className="mt-14 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 md:px-[max(2rem,calc((100vw-1320px)/2+2rem))]">
        {journey.map((j, i) => (
          <Reveal as="li" key={j.title} delay={Math.min(i, 5) * 0.05} className="w-64 shrink-0 snap-start border-l border-line pl-5">
            <div className="num h-5 text-sm text-accent">{j.year}</div>
            <div className="mt-3 text-lg font-medium">{j.title}</div>
            <p className="mt-2 text-sm leading-relaxed text-muted">{j.text}</p>
          </Reveal>
        ))}
      </ol>
    </section>
  )
}
