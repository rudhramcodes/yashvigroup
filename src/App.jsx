import { MotionConfig } from 'motion/react'
import { Nav, Hero, Highlights, Founder, Journey } from './Top'
import Ventures, { Portfolio } from './Ventures'
import { Financials, Growth, Foundation, Structure, Closing } from './Bottom'

// The investor story, in order: what it is, why look closer, is it growing, what it owns,
// how each business works, where growth comes from, track record, who leads, impact, who stands behind it.
// Animations always run. Windows reports prefers-reduced-motion: reduce whenever "Animation effects"
// is off (Settings > Accessibility > Visual effects), which is common on office PCs, "best performance"
// mode and remote desktops. With reducedMotion="user" that silently froze the site's motion on those
// machines while Mac, iOS and Android (where the equivalent setting is off by default) looked fine.
export default function App() {
  return (
    <MotionConfig reducedMotion="never">
      <Nav />
      <main>
        <Hero />
        <Highlights />
        <Financials />
        <Portfolio />
        <Ventures />
        <Growth />
        <Journey />
        <Founder />
        <Foundation />
        <Structure />
      </main>
      <Closing />
    </MotionConfig>
  )
}
