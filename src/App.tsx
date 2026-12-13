import { useState } from 'react'
import { InkCursor } from './components/ui/InkCursor'
import { InkSplash } from './components/sections/InkSplash'
import { HeroSection } from './components/sections/HeroSection'
import content from './data/content.json'

export function App() {
  const [splashDone, setSplashDone] = useState(!content.splash.enabled)

  return (
    <div className="min-h-screen bg-[#0e0e11]">
      <InkCursor />

      {!splashDone && <InkSplash onComplete={() => setSplashDone(true)} />}

      <main>
        <HeroSection />

        {/* برش مورب ورود به بخش تیره — فاز بعدی: گالری WebGL2 (ArcGallery) */}
        <section
          id="works"
          className="ea-diagonal-to-dark relative bg-[#0e0e11] px-6 pb-28 text-[#f6f4f0]"
        >
          <div className="mx-auto max-w-7xl">
            <p className="font-en-mono text-xs uppercase tracking-[0.2em] text-[#ff4829]">
              PHASE 02 · NEXT SECTION
            </p>
            <h2
              className="font-en-display mt-2 text-4xl font-black uppercase tracking-tight sm:text-6xl"
              dir="ltr"
            >
              SELECTED WORKS
            </h2>
            <p className="mt-3 max-w-xl text-sm text-[#f6f4f0]/65 sm:text-base">
              گالری افقی WebGL2، ویترین کمانی ریلزها، معماری اتوماسیون سه‌بعدی و فوتر جامع در قدم‌های بعدی اینجا اضافه می‌شوند.
            </p>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App