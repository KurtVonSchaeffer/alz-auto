import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function CustomCursor() {
  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)
  const trailX = useSpring(cursorX, { stiffness: 120, damping: 18 })
  const trailY = useSpring(cursorY, { stiffness: 120, damping: 18 })
  const isHovering = useRef(false)
  const dotRef = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    const move = (e) => {
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)
    }

    const over = (e) => {
      if (e.target.closest('a,button,[data-magnetic]')) {
        isHovering.current = true
        dotRef.current?.classList.add('scale-150', 'bg-white')
        ringRef.current?.classList.add('scale-[2.5]', 'border-white/30')
      }
    }
    const out = () => {
      isHovering.current = false
      dotRef.current?.classList.remove('scale-150', 'bg-white')
      ringRef.current?.classList.remove('scale-[2.5]', 'border-white/30')
    }

    window.addEventListener('mousemove', move)
    document.addEventListener('mouseover', over)
    document.addEventListener('mouseout', out)
    return () => {
      window.removeEventListener('mousemove', move)
      document.removeEventListener('mouseover', over)
      document.removeEventListener('mouseout', out)
    }
  }, [cursorX, cursorY])

  // Only show on desktop
  if (typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches) return null

  return (
    <>
      {/* Dot — snaps instantly */}
      <motion.div
        ref={dotRef}
        className="fixed top-0 left-0 w-2 h-2 bg-[#FF3E1D] pointer-events-none z-[9999] mix-blend-difference transition-all duration-150"
        style={{ x: cursorX, y: cursorY, translateX: '-50%', translateY: '-50%' }}
      />
      {/* Ring — springs behind */}
      <motion.div
        ref={ringRef}
        className="fixed top-0 left-0 w-8 h-8 border border-[#FF3E1D]/60 pointer-events-none z-[9998] transition-all duration-200"
        style={{ x: trailX, y: trailY, translateX: '-50%', translateY: '-50%' }}
      />
    </>
  )
}
