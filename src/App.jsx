import { MotionConfig } from 'motion/react'
import { Nav, Hero, Highlights, Founder, Journey } from './Top'
import Ventures, { Portfolio } from './Ventures'
import { Financials, Growth, Foundation, Structure, Closing } from './Bottom'

// The investor story, in order: what it is, why look closer, is it growing, what it owns,
// how each business works, where growth comes from, track record, who leads, impact, who stands behind it.
export default function App() {
  return (
    <MotionConfig reducedMotion="user">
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
