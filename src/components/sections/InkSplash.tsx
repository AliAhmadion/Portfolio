import { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import content from '../../data/content.json'

type InkSplashProps = {
  onComplete: () => void
}

export function InkSplash({ onComplete }: InkSplashProps) {
  const [phase, setPhase] = useState<'trace' | 'fill' | 'open'>('trace')
  const overlayRef = useRef<HTMLDivElement>(null)
  const finishedRef = useRef(false)

  const finishImmediately = () => {
    if (finishedRef.current) return
    finishedRef.current = true
    document.body.style.overflow = ''
    onComplete()
  }

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || !content.splash.enabled) {
      finishImmediately()
      return
    }

    document.body.style.overflow = 'hidden'

    const t1 = window.setTimeout(() => setPhase('fill'), 950)
    const t2 = window.setTimeout(() => setPhase('open'), 2150)

    const onKey = () => finishImmediately()
    window.addEventListener('keydown', onKey)

    return () => {
      window.clearTimeout(t1)
      window.clearTimeout(t2)
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [])

  // Smooth circular aperture reveal from center
  useEffect(() => {
    if (phase !== 'open') return
    const el = overlayRef.current
    if (!el) return

    let raf = 0
    const start = performance.now()
    const duration = 780

    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - p, 3)
      const radius = eased * 130
      const mask = `radial-gradient(circle at 50% 50%, transparent ${radius.toFixed(2)}vmax, #000 ${(radius + 0.35).toFixed(2)}vmax)`
      el.style.maskImage = mask
      el.style.webkitMaskImage = mask

      if (p < 1) {
        raf = requestAnimationFrame(tick)
      } else {
        finishImmediately()
      }
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [phase])

  return (
    <div
      ref={overlayRef}
      onClick={finishImmediately}
      role="button"
      tabIndex={0}
      aria-label="ورود به سایت"
      className="fixed inset-0 z-[9990] flex flex-col justify-between bg-[#171412] px-6 py-8 text-[#f6f4f0] select-none cursor-pointer"
    >
      {/* Top Role Bar */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-[#f6f4f0]/75 sm:text-sm"
      >
        {content.splash.topRoles.map((role, i) => (
          <span key={role} className="flex items-center gap-3">
            <span>{role}</span>
            {i < content.splash.topRoles.length - 1 && (
              <span className="font-en-mono text-[#ff4829]">/</span>
            )}
          </span>
        ))}
      </motion.div>

      {/* Center Display Name: Outline Trace -> Radial Light Fill */}
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-center text-center" dir="ltr">
        <div className="relative inline-block overflow-hidden py-2">
          {/* Layer 1: Outline Silhouette */}
          <motion.div
            initial={{ clipPath: 'inset(0 100% 0 0)' }}
            animate={{ clipPath: 'inset(0 0% 0 0)' }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="font-en-display text-[11.5vw] font-black uppercase leading-[0.88] tracking-[-0.04em] sm:text-[9.5vw] lg:text-[8.5vw]"
          >
            <span
              className="block sm:inline"
              style={{ color: 'transparent', WebkitTextStroke: '1.8px rgba(255, 72, 41, 0.85)' }}
            >
              {content.site.firstNameEn}{' '}
            </span>
            <span
              className="block sm:inline"
              style={{ color: 'transparent', WebkitTextStroke: '1.8px rgba(246, 244, 240, 0.78)' }}
            >
              {content.site.lastNameEn}
            </span>
          </motion.div>

          {/* Layer 2: Solid Fill Sweeping Left-to-Right */}
          <motion.div
            aria-hidden="true"
            initial={{ clipPath: 'circle(0% at 0% 50%)' }}
            animate={
              phase === 'trace'
                ? { clipPath: 'circle(0% at 0% 50%)' }
                : { clipPath: 'circle(150% at 0% 50%)' }
            }
            transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute inset-0 py-2 font-en-display text-[11.5vw] font-black uppercase leading-[0.88] tracking-[-0.04em] sm:text-[9.5vw] lg:text-[8.5vw]"
          >
            <span className="block text-[#ff4829] sm:inline">
              {content.site.firstNameEn}{' '}
            </span>
            <span className="block text-[#f6f4f0] sm:inline">
              {content.site.lastNameEn}
            </span>
          </motion.div>
        </div>

        {/* Smaller Subtitle Directly Below ALI AHMADIAN */}
        <motion.p
          initial={{ opacity: 0, y: 12, letterSpacing: '0.28em' }}
          animate={{ opacity: 0.82, y: 0, letterSpacing: '0.18em' }}
          transition={{ duration: 0.8, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="font-en-mono mt-5 max-w-3xl px-4 text-[10px] font-medium uppercase text-[#f6f4f0]/80 sm:text-xs md:text-sm"
        >
          {content.splash.subtitleEn}
        </motion.p>
      </div>

      {/* Bottom Skip Prompt */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.55 }}
        transition={{ delay: 0.6 }}
        className="mx-auto flex items-center gap-2 text-xs text-[#f6f4f0]/60"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#ff4829]" />
        <span>{content.splash.skipHint}</span>
      </motion.div>
    </div>
  )
}