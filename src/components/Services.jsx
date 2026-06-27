import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { IMGS } from '../images'
const WIDE_IMG = IMGS.diagnostics

const services = [
  { icon: 'minor_crash', title: 'Vehicle Services', desc: "Comprehensive maintenance programs tailored to your manufacturer's specific requirements — from minor services to major ones." },
  { icon: 'settings_input_component', title: 'Cylinder Heads', desc: 'Expert engineering and pressure testing for all makes and models to restore peak efficiency and prevent overheating.' },
  { icon: 'build', title: 'Motor Repairs', desc: 'Precision mechanical repairs from minor adjustments to complete engine overhauls — every bolt torqued to spec.' },
  { icon: 'precision_manufacturing', title: 'Diagnostics', desc: 'Cutting-edge computer diagnostics to identify hidden issues before they become expensive failures.' },
  { icon: 'engineering', title: 'Overhauls', desc: 'Complete systematic overhauls ensuring long-term reliability and sustained high-performance output.' },
  { icon: 'settings_backup_restore', title: 'Brakes', desc: 'Expert brake system servicing — pads, discs, calipers and fluid — for maximum safety and responsiveness.' },
  { icon: 'ac_unit', title: 'Air Conditioning', desc: 'Full A/C regas, leak detection and compressor repairs to keep you comfortable all year round.' },
  { icon: 'electric_bolt', title: 'Electrical', desc: 'Fault finding and repair of all vehicle electrical systems — starters, alternators, wiring and ECU issues.' },
  { icon: 'tire_repair', title: 'Suspension', desc: 'Shocks, struts, ball joints, tie rods and wheel alignment to restore ride comfort and handling.' },
]

function ServiceCard({ icon, title, desc, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: (index % 3) * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="group bg-[#1a1c1d] p-8 border border-white/5 hover:border-[#FF3E1D]/50 transition-all duration-500 relative overflow-hidden"
    >
      {/* Corner accent */}
      <div className="absolute top-0 right-0 w-16 h-16 -mr-8 -mt-8 rotate-45 bg-[#FF3E1D]/5 group-hover:bg-[#FF3E1D]/20 transition-all duration-500" />

      {/* Icon */}
      <motion.span
        className="material-symbols-outlined text-[#FF3E1D] text-4xl mb-6 block"
        whileHover={{ scale: 1.1, rotate: 5 }}
        transition={{ type: 'spring', stiffness: 400 }}
      >
        {icon}
      </motion.span>

      <h3 className="text-xl font-bold uppercase tracking-tight mb-4 group-hover:translate-x-2 transition-transform duration-300">
        {title}
      </h3>
      <p className="text-[#9a9898] text-sm leading-relaxed mb-6">{desc}</p>

      {/* Red bar */}
      <div className="h-0.5 w-12 bg-[#FF3E1D] group-hover:w-full transition-all duration-500" />
    </motion.div>
  )
}

export default function Services() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="services" className="py-24 px-6 bg-[#121415]">
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          ref={ref}
          className="flex flex-col md:flex-row justify-between items-baseline mb-16 gap-4"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div>
            <span className="flex items-center gap-3 text-[11px] font-bold text-[#FF3E1D] uppercase tracking-[0.3em] mb-3">
              <span className="w-6 h-px bg-[#FF3E1D]" />
              Our Expertise
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-tight mb-3">
              Technical <span className="text-[#FF3E1D]">Solutions</span>
            </h2>
            <p className="text-[#9a9898] text-sm border-l-2 border-[#FF3E1D] pl-4">
              Precision engineering for every vehicle component.
            </p>
          </div>
          <span className="hidden lg:block text-[11px] font-bold uppercase tracking-[0.3em] text-[#9a9898]">
            High Performance Standards
          </span>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* First 3 */}
          {services.slice(0, 3).map((s, i) => (
            <ServiceCard key={s.title} {...s} index={i} />
          ))}

          {/* Wide image card */}
          <motion.div
            className="md:col-span-2 lg:col-span-2 relative min-h-[280px] overflow-hidden border-2 border-[#FF3E1D]/30 group"
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8 }}
          >
            <motion.img
              src={WIDE_IMG}
              alt="Advanced diagnostics"
              className="absolute inset-0 w-full h-full object-cover"
              style={{ filter: 'grayscale(100%)', opacity: 0.6 }}
              whileHover={{ filter: 'grayscale(0%)', scale: 1.05, opacity: 1 }}
              transition={{ duration: 0.7 }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#121415] via-[#121415]/60 to-transparent" />
            <div className="relative p-8 h-full flex flex-col justify-end">
              <span className="text-[11px] font-bold text-[#FF3E1D] uppercase tracking-[0.3em] mb-2">Advanced Technology</span>
              <h3 className="text-2xl font-extrabold uppercase tracking-tight text-white italic">Diagnostics &amp; Precision</h3>
            </div>
          </motion.div>

          {/* Last 6 */}
          {services.slice(3).map((s, i) => (
            <ServiceCard key={s.title} {...s} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
