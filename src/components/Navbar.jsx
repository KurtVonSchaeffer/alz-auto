import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Phone, Menu, X } from 'lucide-react'
import MagneticButton from './MagneticButton'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'About', href: '#about' },
  { label: 'Reviews', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
]

function NavLink({ label, href, active, onClick }) {
  const [hover, setHover] = useState(false)

  return (
    <a
      href={href}
      onClick={onClick}
      className="relative text-sm font-semibold uppercase tracking-wider transition-colors duration-200 py-1 overflow-hidden group cursor-pointer"
      style={{ color: active ? '#FF3E1D' : '#9a9898' }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      {label}
      {/* underline */}
      <motion.span
        className="absolute bottom-0 left-0 h-px bg-[#FF3E1D]"
        animate={{ width: active || hover ? '100%' : '0%' }}
        transition={{ duration: 0.25 }}
      />
    </a>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Active section tracking
  useEffect(() => {
    const sections = links.map(l => l.href.slice(1))
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => { if (e.isIntersecting) setActive('#' + e.target.id) })
      },
      { rootMargin: '-40% 0px -55% 0px' }
    )
    sections.forEach(id => {
      const el = document.getElementById(id)
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [])

  const scrollTo = (href) => {
    setOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
    setActive(href)
  }

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#121415]/95 backdrop-blur-xl shadow-[0_1px_0_rgba(255,62,29,0.2)]'
          : 'bg-transparent'
      }`}
    >
      {/* Top red line that grows in */}
      <motion.div
        className="absolute top-0 left-0 h-px bg-[#FF3E1D]"
        initial={{ width: '0%' }}
        animate={{ width: scrolled ? '100%' : '0%' }}
        transition={{ duration: 0.6 }}
      />

      <div className="flex justify-between items-center h-20 px-6 max-w-[1200px] mx-auto">
        {/* Logo */}
        <motion.a
          href="#home"
          onClick={(e) => { e.preventDefault(); scrollTo('#home') }}
          className="text-2xl font-black tracking-tighter text-white cursor-pointer"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
        >
          AL'Z <span className="text-[#FF3E1D] italic">AUTO</span>
        </motion.a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map(l => (
            <NavLink
              key={l.href}
              {...l}
              active={active === l.href}
              onClick={(e) => { e.preventDefault(); scrollTo(l.href) }}
            />
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden md:block">
          <MagneticButton
            href="tel:+27073299009"
            className="flex items-center gap-2 bg-[#FF3E1D] text-white text-sm font-bold px-5 py-2.5 uppercase tracking-widest hover:brightness-110 transition-all btn-3d cursor-pointer"
          >
            <Phone size={14} />
            Book Service
          </MagneticButton>
        </div>

        {/* Hamburger */}
        <motion.button
          className="md:hidden text-white p-2 cursor-pointer"
          onClick={() => setOpen(!open)}
          whileTap={{ scale: 0.9 }}
          aria-label="Toggle menu"
        >
          <AnimatePresence mode="wait">
            {open
              ? <motion.div key="x" initial={{ rotate: -90 }} animate={{ rotate: 0 }} exit={{ rotate: 90 }}><X size={24} /></motion.div>
              : <motion.div key="m" initial={{ rotate: 90 }} animate={{ rotate: 0 }} exit={{ rotate: -90 }}><Menu size={24} /></motion.div>
            }
          </AnimatePresence>
        </motion.button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden bg-[#0c0e0f] border-t border-[#FF3E1D]/20 overflow-hidden"
          >
            <nav className="flex flex-col px-6 py-6 gap-5">
              {links.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={(e) => { e.preventDefault(); scrollTo(l.href) }}
                  className="text-sm font-bold uppercase tracking-widest text-[#9a9898] hover:text-[#FF3E1D] transition-colors cursor-pointer"
                >
                  {l.label}
                </motion.a>
              ))}
              <a
                href="tel:+27073299009"
                className="btn-3d bg-[#FF3E1D] text-white text-center py-3 text-sm font-bold uppercase tracking-widest mt-2 hover:brightness-110"
              >
                Call Now
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
