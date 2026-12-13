import { useEffect, useState } from 'react'
import { ArrowUpLeft, CheckCircle2, Layers } from 'lucide-react'
import content from '../../data/content.json'

/* =========================================================
   WIDGET 1: 3D SHOWCASE DECK (Modular replacement for Book)
========================================================= */
export function Hero3DShowcaseDeck() {
  const items = content.hero.deckItems
  const [index, setIndex] = useState(0)
  const [isOpen, setIsOpen] = useState(false)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused || isOpen) return
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % items.length)
    }, 4200)
    return () => window.clearInterval(id)
  }, [paused, isOpen, items.length])

  const current = items[index]

  return (
    <div
      className="ea-deck-stage w-full max-w-[270px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        data-open={isOpen}
        data-cursor-card={isOpen ? 'بستن' : 'باز کردن'}
        onClick={() => setIsOpen((v) => !v)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            setIsOpen((v) => !v)
          }
        }}
        className="ea-deck-card relative h-[196px] w-full cursor-pointer rounded-2xl"
      >
        {/* Inside Page (Visible when opened) */}
        <div className="absolute inset-0 flex flex-col justify-between rounded-2xl border border-[#171412]/15 bg-[#efe9df] p-4 text-right shadow-inner">
          <div>
            <div className="mb-1 flex items-center justify-between">
              <span className="font-en-mono text-[10px] font-semibold text-[#ff4829]">
                DOSSIER {current.code}
              </span>
              <span className="text-[10px] text-[#6b6561]">کلیک برای بستن</span>
            </div>
            <h4 className="text-sm font-extrabold text-[#171412]">{current.faTitle}</h4>
            <p className="mt-1.5 text-xs leading-5 text-[#6b6561]">{current.summary}</p>
          </div>
          <a
            href={current.href}
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-1 text-xs font-bold text-[#ff4829] hover:underline"
          >
            <span>{current.ctaLabel}</span>
            <ArrowUpLeft className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Front Hardcover Lid */}
        <div className="ea-deck-cover absolute inset-0 flex flex-col justify-between rounded-2xl border border-[#171412]/15 bg-[#171412] p-4 text-[#f6f4f0] shadow-[0_18px_40px_rgba(23,20,18,0.22)]">
          {/* Orange Spine Strip */}
          <div className="absolute inset-y-0 right-0 w-2 rounded-r-2xl bg-[#ff4829]" />

          <div className="flex items-center justify-between pr-2">
            <span className="font-en-mono text-[11px] font-semibold text-[#ff4829]">
              {current.code} / 0{items.length}
            </span>
            <Layers className="h-4 w-4 text-[#f6f4f0]/60" />
          </div>

          <div className="pr-2 text-right">
            <p className="font-en-display text-base font-black tracking-tight text-[#f6f4f0]" dir="ltr">
              {current.enTitle}
            </p>
            <p className="mt-1 text-xs font-medium text-[#f6f4f0]/75">{current.faTitle}</p>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 pr-2">
            <span className="text-[10px] text-[#f6f4f0]/55">پرونده تعاملی · کلیک کنید</span>
            <div className="flex gap-1" dir="ltr">
              {items.map((item, i) => (
                <span
                  key={item.code}
                  className={`h-1.5 rounded-full transition-all ${
                    i === index ? 'w-4 bg-[#ff4829]' : 'w-1.5 bg-white/25'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* =========================================================
   WIDGET 2: LIVE AI & STRATEGY PAD (Typewriter + Stamp)
========================================================= */
export function HeroLiveSystemPad() {
  const briefs = content.hero.livePadItems
  const [briefIndex, setBriefIndex] = useState(0)
  const [charCount, setCharCount] = useState(0)
  const [stamped, setStamped] = useState(false)

  const current = briefs[briefIndex]
  const fullText = current.lines.join('\n')

  useEffect(() => {
    setCharCount(0)
    setStamped(false)
  }, [briefIndex])

  useEffect(() => {
    if (charCount < fullText.length) {
      const t = window.setTimeout(() => setCharCount((c) => c + 1), 28)
      return () => window.clearTimeout(t)
    }

    const stampTimer = window.setTimeout(() => setStamped(true), 250)
    const nextTimer = window.setTimeout(() => {
      setBriefIndex((prev) => (prev + 1) % briefs.length)
    }, 3400)

    return () => {
      window.clearTimeout(stampTimer)
      window.clearTimeout(nextTimer)
    }
  }, [charCount, fullText.length, briefs.length])

  const visibleLines = fullText.slice(0, charCount).split('\n')

  return (
    <div
      data-cursor-card="بعدی"
      onClick={() => setBriefIndex((prev) => (prev + 1) % briefs.length)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          setBriefIndex((prev) => (prev + 1) % briefs.length)
        }
      }}
      className="relative w-full max-w-[310px] cursor-pointer overflow-hidden rounded-2xl border border-[#171412]/14 bg-[#efe9df]/95 p-4 text-right shadow-[0_16px_38px_rgba(23,20,18,0.08)] backdrop-blur-sm transition-transform duration-300 hover:-translate-y-1"
    >
      {/* Top Paper Header */}
      <div className="mb-2.5 flex items-center justify-between border-b border-[#171412]/10 pb-2">
        <span className="text-xs font-extrabold text-[#171412]">{current.title}</span>
        <span className="font-en-mono text-[10px] font-semibold text-[#ff4829]" dir="ltr">
          {current.tag}
        </span>
      </div>

      {/* Typewriter Lines */}
      <div className="min-h-[82px] space-y-1.5 text-[11.5px] leading-5 text-[#171412]/85">
        {visibleLines.map((line, i) => (
          <p key={i} className="font-medium">
            {line}
            {i === visibleLines.length - 1 && charCount < fullText.length && (
              <span className="ea-caret mr-0.5 inline-block h-3.5 w-[2px] translate-y-0.5 bg-[#ff4829]" />
            )}
          </p>
        ))}
      </div>

      {/* Verified Stamp Animation */}
      <div
        className={`pointer-events-none absolute bottom-3 left-3 flex items-center gap-1 rounded-full border-2 border-[#ff4829] bg-[#f6f4f0]/90 px-2.5 py-0.5 text-[10px] font-black text-[#ff4829] transition-all duration-300 ${
          stamped ? 'scale-100 -rotate-6 opacity-100' : 'scale-150 rotate-6 opacity-0'
        }`}
      >
        <CheckCircle2 className="h-3 w-3" />
        <span>{current.stamp}</span>
      </div>
    </div>
  )
}