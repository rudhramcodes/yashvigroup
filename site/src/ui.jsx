import { motion } from 'motion/react'

export const ease = [0.16, 1, 0.3, 1]

export function Reveal({ as = 'div', delay = 0, className, children }) {
  const M = motion[as]
  return (
    <M
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay, ease }}
    >
      {children}
    </M>
  )
}

// Missing photo renders as a labelled slot instead of a broken or fake image.
export function Photo({ src, alt, className = '', eager }) {
  if (!src)
    return (
      <div className={`grid place-items-center rounded-xl bg-surface p-6 text-center text-sm text-muted ${className}`}>
        <div><div className="font-medium text-ink">{alt}</div>Photo to be supplied</div>
      </div>
    )
  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      referrerPolicy="no-referrer"
      fetchPriority={eager ? 'high' : undefined}
      className={`rounded-xl bg-surface object-cover ${className}`}
    />
  )
}

export function Stat({ value, label, big }) {
  return (
    <div>
      <div className={`num font-medium tracking-tight ${big ? 'text-5xl md:text-6xl' : 'text-3xl md:text-4xl'}`}>{value}</div>
      <div className="mt-2 text-sm text-muted">{label}</div>
    </div>
  )
}

export const Section = ({ id, className = '', children }) => (
  <section id={id} className={`mx-auto max-w-[1320px] px-4 md:px-8 ${className}`}>{children}</section>
)

export const H2 = ({ children, className = '' }) => (
  <h2 className={`max-w-[22ch] text-3xl font-medium leading-[1.1] tracking-tight md:text-5xl ${className}`}>{children}</h2>
)
