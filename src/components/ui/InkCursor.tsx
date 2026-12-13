import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'

type CursorMode = 'default' | 'link' | 'card'

export function InkCursor() {
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(false)
  const [mode, setMode] = useState<CursorMode>('default')
  const [cardLabel, setCardLabel] = useState('مشاهده')

  const rawX = useMotionValue(-100)
  const rawY = useMotionValue(-100)
  const smoothX = useSpring(rawX, { stiffness: 420, damping: 32, mass: 0.4 })
  const smoothY = useSpring(rawY, { stiffness: 420, damping: 32, mass: 0.4 })

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!finePointer || reduced) return

    setEnabled(true)
    document.body.classList.add('ea-has-cursor')

    const onMove = (e: MouseEvent) => {
      rawX.set(e.clientX)
      rawY.set(e.clientY)
      setVisible(true)

      const target = e.target as HTMLElement | null
      const cardEl = target?.closest<HTMLElement>('[data-cursor-card]')
      if (cardEl) {
        setMode('card')
        setCardLabel(cardEl.getAttribute('data-cursor-card') || 'مشاهده')
        return
      }

      const linkEl = target?.closest<HTMLElement>('a, button, [data-cursor-mode="link"]')
      if (linkEl) {
        setMode('link')
        return
      }

      setMode('default')
    }

    const onLeave = () => setVisible(false)

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)

    return () => {
      document.body.classList.remove('ea-has-cursor')
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [rawX, rawY])

  if (!enabled) return null

  const size = mode === 'card' ? 76 : mode === 'link' ? 42 : 14

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[9999] flex items-center justify-center rounded-full"
      style={{
        x: smoothX,
        y: smoothY,
        translateX: '-50%',
        translateY: '-50%',
      }}
      animate={{
        width: size,
        height: size,
        opacity: visible ? 1 : 0,
        backgroundColor:
          mode === 'card'
            ? '#ff4829'
            : mode === 'link'
              ? 'rgba(255, 72, 41, 0.08)'
              : '#ff4829',
        borderWidth: mode === 'link' ? 2 : mode === 'default' ? 2 : 0,
        borderColor: mode === 'link' ? '#ff4829' : '#f6f4f0',
      }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
    >
      {mode === 'card' && (
        <span className="text-xs font-extrabold tracking-tight text-[#f6f4f0] select-none">
          {cardLabel}
        </span>
      )}
    </motion.div>
  )
}