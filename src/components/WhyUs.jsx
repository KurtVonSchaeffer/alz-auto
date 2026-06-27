import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { CheckCircle } from 'lucide-react'
import { IMGS } from '../images'
const IMG = IMGS.workshop

const features = [
  'Expert Diagnostics', 'Family Owned', 'Fast Turnaround',
  'Quality Parts', 'All Makes & Models', 'Transparent Pricing',
]

const scrollTo = (href) => document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })

export default function WhyUs() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} className="py-24 px-6 bg-[#0c0e0f] border-y border-white/5">
      <div className="max-w-[1200px] mx-auto grid md:grid-cols-2 gap-16 items-center">

        {/* Image */}
        <motion.div
          className="relative group"
          initial={{ opacity: 0, x: -60 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="absolute -inset-4 border-2 border-[#FF3E1D]/20"
            animate={inView ? { borderColor: 'rgba(255,62,29,0.35)' } : {}}
            whileHover={{ borderColor: 'rgba(255,62,29,0.6)' }}
            transition={{ duration: 0.4 }}
          />
          <div className="overflow-hidden">
            <motion.img
              src={IMG}
              alt="Al'z Auto workshop"
              className="w-full object-cover border border-white/10"
              style={{ filter: 'grayscale(100%)' }}
              whileHover={{ filter: 'grayscale(0%)', scale: 1.03 }}
              transition={{ duration: 0.6 }}
            />
          </div>
          <motion.div
            className="absolute -bottom-6 -right-6 bg-[#FF3E1D] p-6 hidden lg:block shadow-2xl"
            initial={{ scale: 0, rotate: -10 }}
            animate={inView ? { scale: 1, rotate: 0 } : {}}
            transition={{ delay: 0.5, duration: 0.6, type: 'spring', bounce: 0.3 }}
          >
            <div className="text-2xl font-extrabold text-white">15+</div>
            <div className="text-[10px] font-bold uppercase tracking-widest text-white/80">Years Expertise</div>
          </motion.div>
        </motion.div>

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
        >
          <span className="flex items-center gap-3 text-[11px] font-bold text-[#FF3E1D] uppercase tracking-[0.3em] mb-4">
            <span className="w-6 h-px bg-[#FF3E1D]" />
            Premium Standards
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-tight leading-tight mb-8">
            Why Choose <span className="text-[#FF3E1D]">Al'z Auto?</span>
          </h2>
          <div className="space-y-4 text-[#9a9898] text-lg leading-relaxed">
            <p className="text-white font-semibold">We understand that your car is your key to FREEDOM.</p>
            <p>Your car is part of your lifestyle. At Al'z Auto we understand that you are placing one of your most valuable possessions in our hands. We take care of all your automotive repairs, because we LOVE CARS!</p>
            <p>So when you hand us the key to YOUR CAR, we will provide the best service to maintain, service and repair your vehicle.</p>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4">
            {features.map((f, i) => (
              <motion.div
                key={f}
                className="flex items-center gap-3 group"
                initial={{ opacity: 0, x: 20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.4 + i * 0.08, duration: 0.5 }}
              >
                <CheckCircle size={18} className="text-[#FF3E1D] flex-shrink-0 group-hover:scale-110 transition-transform" />
                <span className="text-[11px] font-bold uppercase tracking-wider">{f}</span>
              </motion.div>
            ))}
          </div>

          <div className="mt-10 flex gap-4 flex-wrap">
            <button
              onClick={() => scrollTo('#contact')}
              className="btn-3d bg-[#FF3E1D] text-white text-sm font-bold px-8 py-4 uppercase tracking-widest hover:brightness-110 transition-all"
            >
              Get a Quote
            </button>
            <a
              href="tel:+27073299009"
              className="border-2 border-white/20 text-white text-sm font-bold px-8 py-4 uppercase tracking-widest hover:border-[#FF3E1D]/60 hover:bg-white/5 transition-all duration-300"
            >
              Call Us
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
