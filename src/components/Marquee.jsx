import { motion } from 'framer-motion'

const items = [
  'PRECISION ENGINEERING',
  'RELIABLE SERVICE',
  'EXPERT DIAGNOSTICS',
  'FAMILY OWNED',
  'ALL MAKES & MODELS',
  'FAST TURNAROUND',
  'EDENVALE',
  '15+ YEARS EXPERIENCE',
]

function Strip({ reverse = false, speed = 60 }) {
  const content = [...items, ...items]
  const w = items.join(' • ').length * 11 // rough px estimate
  return (
    <div className="overflow-hidden whitespace-nowrap">
      <motion.div
        className="inline-flex gap-0"
        animate={{ x: reverse ? [0, w / 2] : [0, -w / 2] }}
        transition={{ duration: speed, ease: 'linear', repeat: Infinity }}
        style={{ willChange: 'transform' }}
      >
        {content.map((item, i) => (
          <span key={i} className="inline-flex items-center">
            <span className="text-[11px] font-bold uppercase tracking-[0.25em] px-6">
              {item}
            </span>
            <span className="text-[#FF3E1D] text-xs">✦</span>
          </span>
        ))}
      </motion.div>
    </div>
  )
}

export default function Marquee() {
  return (
    <div className="bg-[#FF3E1D] py-3 overflow-hidden select-none">
      <Strip speed={55} />
    </div>
  )
}

export function MarqueeDark() {
  return (
    <div className="bg-[#0c0e0f] border-y border-white/5 py-3 overflow-hidden select-none text-[#9a9898]">
      <Strip reverse speed={70} />
    </div>
  )
}
