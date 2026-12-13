import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'motion/react'
import { Menu, X } from 'lucide-react'
import content from '../../data/content.json'
import { InkButton } from '../ui/InkButton'
import { Hero3DShowcaseDeck, HeroLiveSystemPad } from './HeroWidgets'

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null)
  const spotlightLayerRef = useRef<HTMLDivElement>(null)
  const [portraitError, setPortraitError] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  // Normalized pointer (-0.5 to +0.5) for opposing spring parallax
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24 })
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24 })

  const nameX = useTransform(smoothX, [-0.5, 0.5], [22, -22])
  const nameY = useTransform(smoothY, [-0.5, 0.5], [14, -14])
  const portraitX = useTransform(smoothX, [-0.5, 0.5], [-18, 18])
  const portraitY = useTransform(smoothY, [-0.5, 0.5], [-10, 10])

  // Smooth Ink Spotlight circle tracking (Desktop fine pointer only)
  useEffect(() => {
    const hero = heroRef.current
    const spot = spotlightLayerRef.current
    if (!hero || !spot) return

    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!finePointer || reduced) return

    const target = { x: 0, y: 0, r: 0 }
    const current = { x: 0, y: 0, r: 0 }
    let raf = 0

    const animate = () => {
      current.x += (target.x - current.x) * 0.14
      current.y += (target.y - current.y) * 0.14
      current.r += (target.r - current.r) * 0.14

      const mask = `radial-gradient(circle ${current.r.toFixed(1)}px at ${current.x.toFixed(1)}px ${current.y.toFixed(1)}px, #000 72%, transparent 100%)`
      spot.style.maskImage = mask
      spot.style.webkitMaskImage = mask

      raf = requestAnimationFrame(animate)
    }

    const onMove = (e: MouseEvent) => {
      const rect = hero.getBoundingClientRect()
      target.x = e.clientX - rect.left
      target.y = e.clientY - rect.top
      target.r = 148

      mouseX.set((e.clientX - rect.left) / rect.width - 0.5)
      mouseY.set((e.clientY - rect.top) / rect.height - 0.5)
    }

    const onLeave = () => {
      target.r = 0
      mouseX.set(0)
      mouseY.set(0)
    }

    raf = requestAnimationFrame(animate)
    hero.addEventListener('mousemove', onMove, { passive: true })
    hero.addEventListener('mouseleave', onLeave)

    return () => {
      cancelAnimationFrame(raf)
      hero.removeEventListener('mousemove', onMove)
      hero.removeEventListener('mouseleave', onLeave)
    }
  }, [mouseX, mouseY])

  const renderPortrait = (isDuotone: boolean) => {
    if (portraitError) {
      return (
        <div
          className={`flex h-[320px] w-[240px] flex-col items-center justify-end rounded-t-full border-2 border-dashed pb-8 text-center sm:h-[430px] sm:w-[320px] lg:h-[510px] lg:w-[370px] ${
            isDuotone
              ? 'border-[#ff4829] bg-[#ff4829]/15 text-[#ff4829]'
              : 'border-[#171412]/20 bg-[#efe9df]/80 text-[#6b6561]'
          }`}
        >
          <span className="font-en-mono text-[11px] font-semibold uppercase tracking-widest">
            PORTRAIT SLOT
          </span>
          <span className="mt-2 px-4 text-xs leading-5">
            عکس بدون پس‌زمینه را در
            <br />
            <code className="font-en-mono text-[10px]">public/assets/images/portrait.png</code>
            <br />
            قرار دهید
          </span>
        </div>
      )
    }

    return (
      <img
        src={content.site.portraitPath}
        alt={content.site.fullNameFa}
        onError={() => setPortraitError(true)}
        draggable={false}
        style={isDuotone ? { filter: 'url(#ea-duotone)' } : undefined}
        className="h-[340px] w-auto max-w-none object-contain object-bottom drop-shadow-[0_24px_38px_rgba(23,20,18,0.18)] select-none sm:h-[450px] lg:h-[550px]"
      />
    )
  }

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-[100svh] overflow-hidden bg-[#f6f4f0] pb-24 text-[#171412] lg:pb-28"
    >
      {/* Hidden SVG Filter for 3-Tone Editorial Duotone inside Ink Spotlight */}
      <svg className="pointer-events-none absolute h-0 w-0" aria-hidden="true">
        <defs>
          <filter id="ea-duotone" colorInterpolationFilters="sRGB">
            <feColorMatrix
              type="matrix"
              values="0.33 0.33 0.33 0 0
                      0.33 0.33 0.33 0 0
                      0.33 0.33 0.33 0 0
                      0    0    0    1 0"
            />
            <feComponentTransfer>
              <feFuncR type="table" tableValues="0.09 1.0 0.965" />
              <feFuncG type="table" tableValues="0.078 0.282 0.957" />
              <feFuncB type="table" tableValues="0.07 0.16 0.941" />
            </feComponentTransfer>
          </filter>
        </defs>
      </svg>

      {/* =================================================
          FLOATING RTL NAVBAR
      ================================================= */}
      <header className="relative z-40 mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
        {/* Right: RTL Navigation Links (Desktop) */}
        <nav className="hidden items-center gap-6 lg:flex" aria-label="منوی اصلی">
          {content.nav.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              data-text={link.label}
              className="ea-roll text-sm font-bold text-[#171412]"
            >
              <span>{link.label}</span>
            </a>
          ))}
        </nav>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(true)}
          aria-label="باز کردن منو"
          className="grid h-10 w-10 place-items-center rounded-full border border-[#171412]/15 text-[#171412] lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>

        {/* Center: Bold Brand Wordmark */}
        <a
          href="#hero"
          className="font-en-display text-2xl font-black tracking-tighter text-[#171412]"
          dir="ltr"
        >
          {content.site.brandWordmark}
          <span className="text-[#ff4829]">.</span>
        </a>

        {/* Left: Status Pill + InkButton CTA */}
        <div className="flex items-center gap-4">
          <div className="hidden items-center gap-2.5 rounded-full border border-[#171412]/10 bg-[#efe9df]/80 px-3.5 py-1.5 text-xs font-medium text-[#171412]/80 xl:flex">
            <span className="ea-live-dot h-2 w-2 rounded-full bg-[#ff4829]" />
            <span>{content.site.statusText}</span>
          </div>
          <InkButton label={content.nav.ctaLabel} href={content.nav.ctaHref} />
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#171412] p-6 text-[#f6f4f0] lg:hidden"
          >
            <div className="flex items-center justify-between">
              <span className="font-en-display text-2xl font-black" dir="ltr">
                {content.site.brandWordmark}
                <span className="text-[#ff4829]">.</span>
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="بستن منو"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/15"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex flex-col gap-6 text-center">
              {content.nav.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-2xl font-extrabold text-[#f6f4f0] transition-colors hover:text-[#ff4829]"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex flex-col items-center gap-4">
              <div className="flex items-center gap-2 text-xs text-[#f6f4f0]/75">
                <span className="ea-live-dot h-2 w-2 rounded-full bg-[#ff4829]" />
                <span>{content.site.statusText}</span>
              </div>
              <InkButton
                label={content.nav.ctaLabel}
                href={content.nav.ctaHref}
                variant="dark"
                onClick={() => setMobileMenuOpen(false)}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =================================================
          HERO CENTERPIECE: GIANT NAME + PORTRAIT (BASE LAYER)
      ================================================= */}
      <div className="relative mx-auto mt-2 w-full max-w-7xl px-5 sm:px-8">
        <div className="relative flex min-h-[430px] flex-col items-center justify-end sm:min-h-[520px] lg:min-h-[600px]">
          {/* Base Display Typography */}
          <motion.div
            style={{ x: nameX, y: nameY }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            dir="ltr"
            className="pointer-events-none absolute inset-x-0 top-2 z-10 flex flex-col items-center text-center select-none sm:top-4"
          >
            <h1 className="font-en-display text-[19vw] font-black uppercase leading-[0.83] tracking-[-0.045em] text-[#ff4829] sm:text-[15.5vw] lg:text-[13.5rem]">
              {content.site.firstNameEn}
            </h1>
            <span className="font-en-display text-[13.2vw] font-black uppercase leading-[0.86] tracking-[-0.04em] text-[#171412] sm:text-[11.2vw] lg:text-[9.8rem]">
              {content.site.lastNameEn}
            </span>
          </motion.div>

          {/* Base Cut-out Portrait */}
          <motion.div
            style={{ x: portraitX, y: portraitY }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-20 flex justify-center"
          >
            {renderPortrait(false)}
          </motion.div>

          {/* Top-Left Modular 3D Deck (Desktop floating position) */}
          {content.hero.widgets.show3DDeck && (
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.85, delay: 0.35 }}
              className="z-30 hidden lg:absolute lg:left-2 lg:top-10 lg:block"
            >
              <Hero3DShowcaseDeck />
            </motion.div>
          )}
        </div>

        {/* =================================================
            BOTTOM EDITORIAL INTRO + LIVE PAD WIDGET
        ================================================= */}
        <div className="relative z-30 mt-8 grid grid-cols-1 items-end gap-8 border-t border-[#171412]/12 pt-8 lg:mt-4 lg:grid-cols-12">
          {/* Right Column: Editorial RTL Intro */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-bold text-[#6b6561]">
              {content.hero.roles.map((role, idx) => (
                <span key={role} className="flex items-center gap-2.5">
                  <span>{role}</span>
                  {idx < content.hero.roles.length - 1 && (
                    <span className="font-en-mono text-[#ff4829]">/</span>
                  )}
                </span>
              ))}
            </div>

            <h2 className="mt-3 max-w-2xl text-2xl font-black leading-[1.35] text-[#171412] sm:text-3xl lg:text-4xl">
              {content.hero.headline}
            </h2>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: 'right' }}
              className="my-4 h-[3px] w-24 rounded-full bg-[#ff4829]"
            />

            <p className="max-w-xl text-sm leading-7 text-[#6b6561] sm:text-base">
              {content.hero.summary}
            </p>

            {/* Quick Social Links */}
            <div className="mt-5 flex flex-wrap items-center gap-5">
              {content.hero.quickSocials.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group relative text-xs font-bold text-[#171412] transition-colors hover:text-[#ff4829]"
                >
                  {item.label}
                  <span className="absolute -bottom-1 right-0 h-[1.5px] w-0 bg-[#ff4829] transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </div>
          </div>

          {/* Left Column: Modular Widgets (Mobile stacked + Desktop Live Pad) */}
          <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-end lg:col-span-5 lg:justify-end">
            {content.hero.widgets.show3DDeck && (
              <div className="w-full sm:w-auto lg:hidden">
                <Hero3DShowcaseDeck />
              </div>
            )}
            {content.hero.widgets.showLivePad && <HeroLiveSystemPad />}
          </div>
        </div>
      </div>

      {/* =================================================
          SYNCHRONIZED INK SPOTLIGHT TWIN LAYER (DESKTOP)
          Reveals Outline Typography + Duotone Portrait inside cursor circle
      ================================================= */}
      <div
        ref={spotlightLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-25 hidden lg:block"
        style={{
          maskImage: 'radial-gradient(circle 0px at 50% 50%, #000 70%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(circle 0px at 50% 50%, #000 70%, transparent 100%)',
        }}
      >
        <div className="mx-auto mt-[90px] w-full max-w-7xl px-8">
          <div className="relative flex min-h-[600px] flex-col items-center justify-end">
            <motion.div
              style={{ x: nameX, y: nameY }}
              dir="ltr"
              className="absolute inset-x-0 top-4 z-10 flex flex-col items-center text-center select-none"
            >
              <div className="ea-outline-orange font-en-display text-[13.5rem] font-black uppercase leading-[0.83] tracking-[-0.045em]">
                {content.site.firstNameEn}
              </div>
              <div className="ea-outline-dark font-en-display text-[9.8rem] font-black uppercase leading-[0.86] tracking-[-0.04em]">
                {content.site.lastNameEn}
              </div>
            </motion.div>

            <motion.div style={{ x: portraitX, y: portraitY }} className="relative z-20 flex justify-center">
              {renderPortrait(true)}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}