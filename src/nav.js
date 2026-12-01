import { animate } from 'motion/react'
import { ease } from './data'

// Shared by the header and the footer (kept out of component files so they only export components).

// Off the overview page (on /businesses/) section links go back to "/#id"; a link whose target is on
// this page scrolls to it, any other navigates normally.
export const home = !location.pathname.startsWith('/businesses')
export const hrefOf = (id, to) => to ?? `${home ? '' : '/'}#${id}`

// Nav follows the group's growth story: overview, numbers, portfolio, growth, people, impact.
export const links = [
  ['Overview', 'overview'],
  ['Financials', 'financials'],
  ['Portfolio', 'portfolio'],
  ['Businesses', 'businesses', '/businesses/'],
  ['Growth', 'growth'],
  ['Leadership', 'leadership'],
  ['Impact', 'foundation'],
]

// Smooth, eased scroll to a section (offset for the fixed header). 'top' works on every page.
export function go(id) {
  const el = document.getElementById(id)
  if (!el && id !== 'top') return
  const to = id === 'top' ? 0 : el.getBoundingClientRect().top + window.scrollY - 72
  animate(window.scrollY, to, {
    duration: 1.1,
    ease,
    onUpdate: (v) => window.scrollTo({ top: v, behavior: 'instant' }),
  })
}

export const onNav = (id, after) => (e) => {
  after?.()
  if (!document.getElementById(id)) return
  e.preventDefault()
  go(id)
}
