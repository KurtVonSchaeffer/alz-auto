import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'

const reviews = [
  {
    text: '"Allwyn and his team were fast, efficient and reliable. The engine of my car was spotless when he returned my car. My car is running smoothly again after he changed the timing belt and fixed the rockers and fan belt. I would highly recommend his workmanship."',
    name: 'Angela Duffield-Warren',
    role: 'Verified Customer',
  },
  {
    text: '"I have been using Al\'z Auto for years and wouldn\'t go anywhere else. Allwyn is honest, upfront about costs and the work is always top quality. Couldn\'t ask for more from a local mechanic."',
    name: 'Mark T.',
    role: 'Regular Customer — Edenvale',
  },
  {
    text: '"My car had an intermittent fault that three other workshops couldn\'t diagnose. Allwyn found it within an hour using his diagnostic equipment. Sorted, professional and at a fair price. Highly recommended."',
    name: 'Pieter van der Merwe',
    role: 'Verified Customer — Bedfordview',
  },
  {
    text: '"Outstanding service from start to finish. Allwyn kept me updated throughout the repair and the car came back cleaner than I left it. This is what a real workshop looks like."',
    name: 'Nomvula K.',
    role: 'Verified Customer — Kempton Park',
  },
]

export default function Testimonials() {
  const [current, setCurrent] = useState(0)
  const [dir, setDir] = useState(1)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const go = (n) => {
    setDir(n > current ? 1 : -1)
    setCurrent((n + reviews.length) % reviews.length)
  }

  useEffect(() => {
    const t = setInterval(() => {
      setDir(1)
      setCurrent((c) => (c + 1) % reviews.length)
    }, 7000)
    return () => clearInterval(t)
  }, [])

  const variants = {
    enter: (d) => ({ x: d > 0 ? 80 : -80, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (d) => ({ x: d > 0 ? -80 : 80, opacity: 0 }),
  }

  return (
    <section id="testimonials" ref={ref} className="py-24 px-6 bg-[#121415] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#FF3E1D]/30 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#FF3E1D]/30 to-transparent" />

      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#FF3E1D]/5 blur-[80px] rounded-full pointer-events-none" />

      <div className="max-w-[1200px] mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="flex items-center justify-center gap-3 text-[11px] font-bold text-[#FF3E1D] uppercase tracking-[0.3em] mb-3">
            <span className="w-6 h-px bg-[#FF3E1D]" />
            What Clients Say
            <span className="w-6 h-px bg-[#FF3E1D]" />
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-tight">
            Customer <span className="text-[#FF3E1D] italic">Reviews</span>
          </h2>
        </motion.div>

        <div className="max-w-3xl mx-auto relative">
          <Quote size={80} className="text-[#FF3E1D]/10 mx-auto mb-6" />

          <div className="overflow-hidden min-h-[200px] flex items-center">
            <AnimatePresence custom={dir} mode="wait">
              <motion.div
                key={current}
                custom={dir}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="text-center w-full"
              >
                <p className="text-lg md:text-xl italic text-white leading-relaxed font-medium mb-8">
                  {reviews[current].text}
                </p>
                <div className="flex flex-col items-center">
                  <div className="w-12 h-0.5 bg-[#FF3E1D] mb-5" />
                  <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#FF3E1D]">
                    {reviews[current].name}
                  </span>
                  <span className="text-[#9a9898] text-xs mt-1 uppercase tracking-widest font-bold">
                    {reviews[current].role}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-3 mt-10">
            {reviews.map((_, i) => (
              <button
                key={i}
                onClick={() => go(i)}
                className="transition-all duration-300"
                style={{
                  width: i === current ? '32px' : '12px',
                  height: '4px',
                  background: i === current ? '#FF3E1D' : 'rgba(255,255,255,0.2)',
                }}
                aria-label={`Review ${i + 1}`}
              />
            ))}
          </div>

          {/* Arrows */}
          <button
            onClick={() => go(current - 1)}
            className="hidden lg:flex absolute -left-16 top-1/2 -translate-y-1/2 w-10 h-10 border border-white/10 items-center justify-center hover:border-[#FF3E1D] hover:bg-[#FF3E1D]/10 transition-all"
            aria-label="Previous"
          >
            <ChevronLeft size={18} className="text-white" />
          </button>
          <button
            onClick={() => go(current + 1)}
            className="hidden lg:flex absolute -right-16 top-1/2 -translate-y-1/2 w-10 h-10 border border-white/10 items-center justify-center hover:border-[#FF3E1D] hover:bg-[#FF3E1D]/10 transition-all"
            aria-label="Next"
          >
            <ChevronRight size={18} className="text-white" />
          </button>
        </div>
      </div>
    </section>
  )
}
