import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { IMGS } from '../images'

const teamImages = [
  { src: IMGS.mechanic1, featured: false },
  { src: IMGS.mechanic2, featured: true },
  { src: IMGS.mechanic3, featured: false },
]

const hours = [
  { day: 'Monday – Friday', time: '07:30 – 17:30', open: true },
  { day: 'Saturday', time: '08:00 – 13:00', open: true },
  { day: 'Sunday', time: 'By Appointment', open: false },
]

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" ref={ref} className="py-24 px-6 bg-[#1a1c1d] overflow-hidden">
      <div className="max-w-[1200px] mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="flex items-center justify-center gap-3 text-[11px] font-bold text-[#FF3E1D] uppercase tracking-[0.3em] mb-3">
            <span className="w-6 h-px bg-[#FF3E1D]" />
            Our Story
            <span className="w-6 h-px bg-[#FF3E1D]" />
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-tight mb-4">
            Meet the <span className="text-[#FF3E1D] italic">Team</span>
          </h2>
          <p className="max-w-xl mx-auto text-[#9a9898] leading-relaxed">
            Al'z Auto is a family-based business founded by Allwyn Sewell. What started as a passion for fixing cars turned into a full-time business serving Edenvale for over 15 years.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Team photos */}
          <motion.div
            className="grid grid-cols-3 gap-3"
            initial={{ opacity: 0, x: -60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            {teamImages.map((img, i) => (
              <motion.div
                key={i}
                className={`overflow-hidden group border-2 ${img.featured ? 'border-[#FF3E1D]' : 'border-white/5 hover:border-[#FF3E1D]/30'} transition-colors`}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 + i * 0.12, duration: 0.7 }}
              >
                <motion.img
                  src={img.src}
                  alt="Team"
                  className="w-full aspect-[9/16] object-cover"
                  style={{ filter: img.featured ? 'none' : 'grayscale(100%)' }}
                  whileHover={{ filter: 'grayscale(0%)', scale: 1.08 }}
                  transition={{ duration: 0.5 }}
                />
              </motion.div>
            ))}
          </motion.div>

          {/* Bio + Hours */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
          >
            <span className="flex items-center gap-3 text-[11px] font-bold text-[#FF3E1D] uppercase tracking-[0.3em] mb-3">
              <span className="w-6 h-px bg-[#FF3E1D]" />
              Allwyn Sewell
            </span>
            <h3 className="text-2xl md:text-3xl font-extrabold uppercase tracking-tight mb-6">
              Owner &amp; <span className="text-[#FF3E1D]">Master Technician</span>
            </h3>
            <div className="space-y-4 text-[#9a9898] leading-relaxed text-sm mb-10">
              <p>Allwyn has dedicated his life to the automotive trade, building a reputation for honesty, reliability and craftsmanship that keeps customers coming back year after year.</p>
              <p>What began as a childhood fascination with engines became a lifelong calling. Today, Al'z Auto is the workshop of choice for discerning vehicle owners across Edenvale, Bedfordview and the East Rand.</p>
              <p className="text-white font-semibold italic">"I treat every car like it's my own."</p>
            </div>

            {/* Hours */}
            <div className="border border-white/10 overflow-hidden">
              <div className="bg-[#FF3E1D] px-6 py-3">
                <span className="text-[11px] font-bold uppercase tracking-widest text-white">Business Hours</span>
              </div>
              {hours.map((h, i) => (
                <motion.div
                  key={h.day}
                  className="flex justify-between items-center px-6 py-3 border-b border-white/5 last:border-b-0"
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.5 + i * 0.1 }}
                >
                  <span className="text-[#9a9898] text-xs font-semibold uppercase tracking-wider">{h.day}</span>
                  <span className={`text-xs font-bold ${h.open ? 'text-white' : 'text-[#FF3E1D]'}`}>{h.time}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
