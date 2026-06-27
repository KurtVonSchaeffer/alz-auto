import { useState, useEffect, useRef } from 'react'

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%&*'

export function useTextScramble(text, { trigger = true, speed = 30, delay = 0 } = {}) {
  const [display, setDisplay] = useState(text)
  const frameRef = useRef(0)
  const timerRef = useRef(null)
  const delayRef = useRef(null)

  const scramble = () => {
    if (timerRef.current) clearInterval(timerRef.current)
    frameRef.current = 0
    const duration = text.length * 3

    timerRef.current = setInterval(() => {
      frameRef.current++
      const progress = frameRef.current / duration
      const revealed = Math.floor(progress * text.length)

      setDisplay(
        text.split('').map((char, i) => {
          if (char === ' ') return ' '
          if (i < revealed) return text[i]
          return CHARS[Math.floor(Math.random() * CHARS.length)]
        }).join('')
      )

      if (frameRef.current >= duration) {
        clearInterval(timerRef.current)
        setDisplay(text)
      }
    }, speed)
  }

  useEffect(() => {
    if (!trigger) return
    if (delay) {
      delayRef.current = setTimeout(scramble, delay)
    } else {
      scramble()
    }
    return () => {
      clearInterval(timerRef.current)
      clearTimeout(delayRef.current)
    }
  }, [trigger, text])

  return display
}

// Inline component — scrambles on mount and on hover
export function ScrambleText({ children, className = '', delay = 0, as: Tag = 'span' }) {
  const [hovered, setHovered] = useState(false)
  const [mounted, setMounted] = useState(false)
  useEffect(() => { setMounted(true) }, [])
  const display = useTextScramble(children, { trigger: mounted || hovered, delay })

  return (
    <Tag
      className={className}
      onMouseEnter={() => setHovered(h => !h)}
    >
      {display}
    </Tag>
  )
}
