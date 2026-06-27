import { useRef, useState, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import ParticleCanvas from './ParticleCanvas'
import MagneticButton from './MagneticButton'
import { useTextScramble } from './TextScramble'
import { IMGS } from '../images'

function GridLines() {
  return (
    <div className="absolute inset-0 pointer-events-none z-[1]" style={{ opacity: 0.06 }}>
      <div className="absolute inset-0" style={{
        backgroundImage: `
          linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)
        `,
        backgroundSize: '80px 80px',
      }} />
      {/* Red accent verticals */}
      <div className="absolute top-0 bottom-0 border-l border-[#FF3E1D]/30" style={{ left: '20%' }} />
      <div className="absolute top-0 bottom-0 border-l border-[#FF3E1D]/10" style={{ left: '80%' }} />
    </div>
  )
}

const scrollTo = (href) => document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '15%'])

  const [ready, setReady] = useState(false)
  useEffect(() => { setTimeout(() => setReady(true), 100) }, [])

  const line1 = useTextScramble('YOUR CAR IS YOUR', { trigger: ready, delay: 400, speed: 25 })
  const line2 = useTextScramble('KEY TO', { trigger: ready, delay: 800, speed: 25 })

  const stagger = {
    hidden: {},
    show: { transition: { staggerChildren: 0.15, delayChildren: 0.2 } },
  }
  const item = {
    hidden: { opacity: 0, y: 50 },
    show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
  }

  return (
    <section id="home" ref={ref} className="relative min-h-screen flex items-center overflow-hidden bg-black">

      {/* Parallax background image */}
      <motion.div className="absolute inset-0 z-0" style={{ y: imgY }}>
        <img src={IMGS.hero} alt="Automotive" className="w-full h-full object-cover object-center opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40" />
      </motion.div>

      {/* Interactive particles */}
      <div className="absolute inset-0 z-[2]">
        <ParticleCanvas />
      </div>

      {/* Grid overlay */}
      <GridLines />

      {/* Animated red corner accent */}
      <motion.div
        className="absolute top-0 right-0 w-px h-0 bg-gradient-to-b from-[#FF3E1D] to-transparent z-[3]"
        animate={{ height: '100%' }}
        transition={{ duration: 1.4, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
        style={{ right: '18%' }}
      />
      <motion.div
        className="absolute top-0 h-px w-0 bg-gradient-to-r from-transparent to-[#FF3E1D]/40 z-[3]"
        animate={{ width: '18%' }}
        transition={{ duration: 1, delay: 2, ease: [0.22, 1, 0.36, 1] }}
        style={{ right: 0 }}
      />

      {/* Content */}
      <motion.div
        className="relative z-10 max-w-[1200px] mx-auto px-6 w-full py-36"
        style={{ opacity: contentOpacity, y: contentY }}
        variants={stagger}
        initial="hidden"
        animate="show"
      >
        <div className="max-w-3xl">
          {/* Label */}
          <motion.span variants={item} className="flex items-center gap-3 text-[11px] font-bold text-[#FF3E1D] uppercase tracking-[0.35em] mb-8">
            <motion.span
              className="block h-px bg-[#FF3E1D]"
              initial={{ width: 0 }}
              animate={{ width: 32 }}
              transition={{ delay: 1.5, duration: 0.6 }}
            />
            Precision Automotive Care — Edenvale
          </motion.span>

          {/* Scramble headline */}
          <motion.h1 variants={item} className="font-black uppercase leading-[1.0] tracking-tight mb-8">
            <span className="block text-5xl md:text-6xl lg:text-[72px] text-white font-mono mb-2">
              {line1}
            </span>
            <span className="block text-5xl md:text-6xl lg:text-[72px] text-white font-mono mb-3">
              {line2}
            </span>
            <span className="block text-6xl md:text-7xl lg:text-[88px] text-[#FF3E1D] italic text-glow">
              FREEDOM.
            </span>
          </motion.h1>

          {/* Body */}
          <motion.p variants={item} className="text-lg text-[#9a9898] leading-relaxed mb-12 max-w-xl border-l-2 border-[#FF3E1D]/40 pl-5">
            At Al'z Auto we understand that you are placing one of your most valuable possessions in our hands.
            We take care of all your automotive repairs — because we <strong className="text-white">LOVE CARS.</strong>
          </motion.p>

          {/* CTAs */}
          <motion.div variants={item} className="flex flex-wrap gap-5">
            <MagneticButton
              onClick={() => scrollTo('#contact')}
              className="btn-3d bg-[#FF3E1D] text-white text-sm font-bold px-10 py-4 uppercase tracking-widest hover:brightness-110 transition-all cursor-pointer"
            >
              Schedule Appointment
            </MagneticButton>
            <MagneticButton
              onClick={() => scrollTo('#services')}
              className="border-2 border-white/20 text-white text-sm font-bold px-10 py-4 uppercase tracking-widest hover:border-[#FF3E1D]/60 hover:bg-white/5 transition-all duration-300 cursor-pointer"
            >
              Explore Services
            </MagneticButton>
          </motion.div>
        </div>
      </motion.div>

      {/* Emergency dot */}
      <motion.div
        className="absolute bottom-10 left-6 flex items-center gap-3 z-10"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 2.2, duration: 0.6 }}
      >
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full bg-[#FF3E1D] opacity-75" />
          <span className="relative inline-flex h-3 w-3 bg-[#FF3E1D]" />
        </span>
        <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-white">Emergency Service Available</span>
      </motion.div>

      {/* Scroll line */}
      <motion.div
        className="absolute bottom-10 right-8 flex flex-col items-center gap-3 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
      >
        <span className="text-[10px] uppercase tracking-[0.2em] text-[#9a9898]"
          style={{ writingMode: 'vertical-rl' }}>scroll</span>
        <motion.div
          className="w-px bg-gradient-to-b from-[#FF3E1D] to-transparent"
          animate={{ height: ['16px', '48px', '16px'] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
    </section>
  )
}
