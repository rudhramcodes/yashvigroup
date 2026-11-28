import { MotionConfig } from 'motion/react'
import { Nav, Hero, Glance, Founder, Journey } from './Top'
import Ventures from './Ventures'
import { Financials, Ecosystem, Foundation, Closing } from './Bottom'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Nav />
      <main>
        <Hero />
        <Glance />
        <Founder />
        <Journey />
        <Ventures />
        <Financials />
        <Ecosystem />
        <Foundation />
      </main>
      <Closing />
    </MotionConfig>
  )
}
