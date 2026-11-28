import { useEffect, useRef } from 'react'
import { motion, animate, useInView, useReducedMotion } from 'motion/react'
import { ease } from './data'

export function Reveal({ as = 'div', delay = 0, className, children }) {
  const M = motion[as]
  return (
    <M
      className={className}
      initial={{ opacity: 0, y: 28, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, delay, ease }}
    >
      {children}
    </M>
  )
}

// Photo eases out of a slight zoom as it enters the viewport; hover adds a slow push-in.
// Stock stand-ins get a "Representative image" caption so investors never mistake them for Group assets.
export function Photo({ src, alt, className = '' }) {
  if (!src)
    return (
      <div className={`grid place-items-center rounded-xl bg-surface p-6 text-center text-sm text-muted ${className}`}>
        <div><div className="font-medium text-ink">{alt}</div>Photo to be supplied</div>
      </div>
    )
  const representative = src.includes('images.unsplash.com')
  return (
    <figure className={`group relative overflow-hidden rounded-xl bg-surface ${className}`}>
      <motion.img
        src={src}
        alt={representative ? `Representative image: ${alt}` : alt}
        loading="lazy"
        referrerPolicy="no-referrer"
        className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]"
        initial={{ scale: 1.14, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 1.4, ease }}
      />
      {representative && (
        <figcaption className="absolute bottom-3 left-3 rounded-full bg-[#15181e]/55 px-3 py-1 text-[11px] text-[#f4f4f2] backdrop-blur-sm">
          Representative image
        </figcaption>
      )}
    </figure>
  )
}

// Counts the first number in a string ("1,40,000+ m³", "₹178 Cr+", "07", "₹0.53 B") up from zero once in view.
export function CountUp({ value }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const reduce = useReducedMotion()
  const raw = /^(19|20)\d\d$/.test(value) ? null : value.match(/\d[\d,]*(\.\d+)?/)?.[0] // years stay static
  const decimals = raw?.split('.')[1]?.length ?? 0
  const pad = raw && /^0\d+$/.test(raw) ? raw.length : 0 // "07" style zero-padded integers
  const fmt = (n) =>
    pad ? String(Math.round(n)).padStart(pad, '0')
      : raw.includes(',') ? Math.round(n).toLocaleString('en-IN')
        : n.toFixed(decimals)

  useEffect(() => {
    if (!raw || !inView || reduce) return
    const controls = animate(0, parseFloat(raw.replace(/,/g, '')), {
      duration: 1.6,
      ease,
      onUpdate: (n) => { if (ref.current) ref.current.textContent = value.replace(raw, fmt(n)) },
    })
    return () => controls.stop()
  }, [inView, reduce]) // eslint-disable-line react-hooks/exhaustive-deps

  // Start at zero so the final figure doesn't flash before counting.
  return <span ref={ref}>{raw && !reduce ? value.replace(raw, fmt(0)) : value}</span>
}

// Big number, small unit: "14,00,000 MT" renders as 14,00,000 + a smaller "MT", so values never break mid-figure.
const splitUnit = (v) => {
  const i = v.indexOf(' ')
  return i > 0 && /\d/.test(v.slice(0, i)) ? [v.slice(0, i), v.slice(i + 1)] : [v, '']
}
const statSize = {
  big: 'text-5xl md:text-6xl',
  md: 'text-[1.6rem] sm:text-3xl lg:text-4xl',
  sm: 'text-2xl sm:text-3xl',
}

export function Stat({ value, label, big, size = big ? 'big' : 'md' }) {
  const [num, unit] = splitUnit(value)
  return (
    <div className="min-w-0">
      {/* The figure never breaks; the unit may drop below it on very narrow columns. */}
      <div className={`num flex flex-wrap items-baseline gap-x-1.5 font-medium leading-none tracking-tight ${statSize[size]}`}>
        <span className={/\d/.test(num) ? 'whitespace-nowrap' : ''}><CountUp value={num} /></span>
        {unit && <span className="text-[0.5em] font-medium tracking-normal text-muted">{unit}</span>}
      </div>
      <div className={`mt-2.5 text-muted ${size === 'sm' ? 'text-xs sm:text-sm' : 'text-sm'}`}>{label}</div>
    </div>
  )
}

export const Section = ({ id, className = '', children }) => (
  <section id={id} className={`mx-auto max-w-[1320px] px-4 md:px-8 ${className}`}>{children}</section>
)

export const H2 = ({ children, className = '' }) => (
  <Reveal>
    <h2 className={`max-w-[22ch] text-3xl font-medium leading-[1.1] tracking-tight md:text-5xl ${className}`}>{children}</h2>
  </Reveal>
)

// Section opener used across the story: optional eyebrow (rationed), headline, one supporting line.
export function Head({ eyebrow, title, text, className = '' }) {
  return (
    <div className={className}>
      {eyebrow && (
        <Reveal>
          <div className="mb-5 text-xs font-medium uppercase tracking-[0.16em] text-accent">{eyebrow}</div>
        </Reveal>
      )}
      <H2>{title}</H2>
      {text && (
        <Reveal delay={0.08}>
          <p className="mt-6 max-w-[58ch] text-lg leading-relaxed text-muted">{text}</p>
        </Reveal>
      )}
    </div>
  )
}
