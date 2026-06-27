import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

const stats = [
  { value: 15, suffix: '+', label: 'Years Experience' },
  { value: 3000, suffix: '+', label: 'Cars Serviced' },
  { value: 98, suffix: '%', label: 'Satisfaction Rate' },
  { value: 9, suffix: '', label: 'Core Services' },
]

function Counter({ value, suffix, running }) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!running) return
    let start = null
    const duration = 1800
    const step = (ts) => {
      if (!start) start = ts
      const p = Math.min((ts - start) / duration, 1)
      const ease = p < 0.5 ? 2 * p * p : -1 + (4 - 2 * p) * p
      setCount(Math.floor(ease * value))
      if (p < 1) requestAnimationFrame(step)
      else setCount(value)
    }
    requestAnimationFrame(step)
  }, [running, value])
  return <>{count}{suffix}</>
}

export default function Stats() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section ref={ref} className="relative bg-[#FF3E1D] py-10 px-6 overflow-hidden">
      {/* Sweep shimmer */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none"
        animate={{ x: ['-100%', '200%'] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'linear', repeatDelay: 2 }}
      />
      {/* Grid texture */}
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: 'repeating-linear-gradient(0deg,transparent,transparent 39px,rgba(255,255,255,0.3) 39px,rgba(255,255,255,0.3) 40px)',
      }} />

      <div className="max-w-[1200px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center relative z-10">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: i * 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="text-4xl md:text-5xl font-black text-white tabular-nums">
              <Counter value={s.value} suffix={s.suffix} running={inView} />
            </div>
            <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/75 mt-2">{s.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
