import { useState } from 'react'

const P = {
  letter: '/hero/photo_2026-05-31_21-40-22.jpg',
  kiss:   '/hero/photo_2026-05-31_21-39-58.jpg',
  disc:   '/hero/photo_2026-05-31_21-40-18.jpg',
}

// ─── 1. Класика: лого-смужка → 3 фото → текст ───────────────────
function V1() {
  return (
    <section className="flex flex-col" style={{ height: '100svh' }}>
      <div className="bg-white flex justify-center py-5 shrink-0">
        <img src="/logo.png" className="w-28" alt="" />
      </div>
      <div className="grid grid-cols-3 gap-1 bg-stone-200 shrink-0" style={{ height: '38vw', maxHeight: '320px' }}>
        <img src={P.letter} className="w-full h-full object-cover" alt="" />
        <img src={P.kiss}   className="w-full h-full object-cover" alt="" />
        <img src={P.disc}   className="w-full h-full object-cover" alt="" />
      </div>
      <div className="bg-cream flex flex-col items-center justify-center text-center px-8 flex-1 gap-4">
        <p className="text-[1rem] font-light text-stone-700 max-w-xs">Запрошуємо вас на святкування нашого весілля</p>
        <p className="font-script text-[3.2rem] text-sky leading-none">15.08.2026</p>
        <p className="text-[11px] tracking-[0.35em] text-stone-400 uppercase">поблизу м. Болехів · дуже чекаємо</p>
      </div>
    </section>
  )
}

// ─── 2. Тільки типографіка, без фото ────────────────────────────
function V2() {
  return (
    <section className="flex flex-col items-center justify-center bg-cream text-center px-8 relative overflow-hidden" style={{ height: '100svh' }}>
      {/* Watermark date */}
      <p className="absolute font-script text-[28vw] text-stone-100 leading-none select-none pointer-events-none" style={{ top: '50%', transform: 'translateY(-50%)' }}>
        15
      </p>
      <div className="relative z-10 flex flex-col items-center gap-6">
        <img src="/logo.png" className="w-32 opacity-90" alt="" />
        <div className="w-16 h-px bg-stone-300" />
        <p className="text-[1.1rem] font-light text-stone-700 max-w-xs leading-relaxed">
          Запрошуємо вас на святкування нашого весілля
        </p>
        <p className="font-script text-[4rem] text-sky leading-none">15.08.2026</p>
        <div className="w-16 h-px bg-stone-300" />
        <p className="text-[11px] tracking-[0.4em] text-stone-400 uppercase">поблизу м. Болехів</p>
        <p className="text-[11px] tracking-[0.3em] text-stone-400 uppercase">дуже чекаємо на вас</p>
      </div>
    </section>
  )
}

// ─── 3. Кіно: fullscreen фото, текст поверх ─────────────────────
function V3() {
  return (
    <section className="relative overflow-hidden" style={{ height: '100svh' }}>
      <img src={P.kiss} className="absolute inset-0 w-full h-full object-cover" alt="" />
      <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom,rgba(0,0,0,.5) 0%,rgba(0,0,0,.1) 40%,rgba(0,0,0,.65) 100%)' }} />
      <div className="absolute top-10 left-0 right-0 flex justify-center">
        <img src="/logo.png" className="w-32" alt="" style={{ filter: 'invert(1)', mixBlendMode: 'screen' }} />
      </div>
      <div className="absolute bottom-14 left-0 right-0 flex flex-col items-center gap-3 text-center px-8">
        <p className="text-[1rem] font-light text-white/85 max-w-xs leading-relaxed">Запрошуємо вас на святкування нашого весілля</p>
        <p className="font-script text-[3.8rem] text-white leading-none">15.08.2026</p>
        <p className="text-[11px] tracking-[0.35em] text-white/60 uppercase">поблизу м. Болехів · дуже чекаємо</p>
      </div>
    </section>
  )
}

// ─── 4. Сплит: фото ліворуч, текст праворуч ─────────────────────
function V4() {
  return (
    <section className="grid grid-cols-2" style={{ height: '100svh' }}>
      <div className="overflow-hidden">
        <img src={P.kiss} className="w-full h-full object-cover" alt="" />
      </div>
      <div className="bg-cream flex flex-col items-center justify-center text-center px-8 gap-6">
        <img src="/logo.png" className="w-28" alt="" />
        <div className="w-12 h-px bg-stone-300" />
        <p className="text-[1rem] font-light text-stone-700 max-w-[220px] leading-relaxed">
          Запрошуємо вас на святкування нашого весілля
        </p>
        <p className="font-script text-[3.5rem] text-sky leading-none">15.08.2026</p>
        <div className="w-12 h-px bg-stone-300" />
        <p className="text-[11px] tracking-[0.35em] text-stone-400 uppercase">поблизу м. Болехів</p>
        <p className="text-[10px] tracking-[0.3em] text-stone-400 uppercase">дуже чекаємо на вас</p>
      </div>
    </section>
  )
}

// ─── 5. Асиметрична мозаїка ──────────────────────────────────────
function V5() {
  return (
    <section className="flex flex-col" style={{ height: '100svh' }}>
      {/* Photo mosaic: 2/3 + 1/3 */}
      <div className="grid gap-1 bg-stone-200 shrink-0" style={{ height: '55vw', maxHeight: '440px', gridTemplateColumns: '2fr 1fr' }}>
        <img src={P.kiss}   className="w-full h-full object-cover" alt="" />
        <div className="flex flex-col gap-1">
          <img src={P.letter} className="w-full object-cover flex-1" style={{ height: '50%' }} alt="" />
          <img src={P.disc}   className="w-full object-cover flex-1" style={{ height: '50%' }} alt="" />
        </div>
      </div>
      {/* Text */}
      <div className="bg-cream flex-1 flex items-center justify-center px-8">
        <div className="flex flex-col md:flex-row items-center gap-6 md:gap-12">
          <img src="/logo.png" className="w-24 md:w-28 shrink-0" alt="" />
          <div className="w-px hidden md:block h-20 bg-stone-200" />
          <div className="text-center md:text-left">
            <p className="text-[0.95rem] font-light text-stone-700 mb-3">Запрошуємо вас на святкування нашого весілля</p>
            <p className="font-script text-[2.8rem] text-sky leading-none mb-2">15.08.2026</p>
            <p className="text-[11px] tracking-[0.3em] text-stone-400 uppercase">поблизу м. Болехів · дуже чекаємо</p>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── 6. Листівка з рамкою ───────────────────────────────────────
function V6() {
  return (
    <section className="bg-cream flex items-center justify-center px-6 py-6" style={{ height: '100svh' }}>
      <div className="border border-stone-300 w-full max-w-lg h-full flex flex-col items-center justify-center text-center gap-5 px-8 py-8">
        <img src="/logo.png" className="w-24" alt="" />
        <div className="flex items-center gap-3 w-full">
          <div className="flex-1 h-px bg-stone-200" />
          <div className="w-1 h-1 rounded-full bg-stone-300" />
          <div className="flex-1 h-px bg-stone-200" />
        </div>
        {/* Three small photos inside card */}
        <div className="grid grid-cols-3 gap-1 w-full" style={{ height: '30vw', maxHeight: '200px' }}>
          <img src={P.letter} className="w-full h-full object-cover" alt="" />
          <img src={P.kiss}   className="w-full h-full object-cover" alt="" />
          <img src={P.disc}   className="w-full h-full object-cover" alt="" />
        </div>
        <div className="flex items-center gap-3 w-full">
          <div className="flex-1 h-px bg-stone-200" />
          <div className="w-1 h-1 rounded-full bg-stone-300" />
          <div className="flex-1 h-px bg-stone-200" />
        </div>
        <p className="text-[1rem] font-light text-stone-700 max-w-[240px] leading-relaxed">Запрошуємо вас на святкування нашого весілля</p>
        <p className="font-script text-[3rem] text-sky leading-none">15.08.2026</p>
        <div className="flex items-center gap-3 w-full">
          <div className="flex-1 h-px bg-stone-200" />
          <div className="w-1 h-1 rounded-full bg-stone-300" />
          <div className="flex-1 h-px bg-stone-200" />
        </div>
        <p className="text-[11px] tracking-[0.35em] text-stone-400 uppercase">поблизу м. Болехів · дуже чекаємо</p>
      </div>
    </section>
  )
}

// ─── 7. Темний оливковий ────────────────────────────────────────
function V7() {
  return (
    <section className="flex flex-col" style={{ height: '100svh', backgroundColor: '#2e3526' }}>
      <div className="flex justify-center pt-10 shrink-0">
        <img src="/logo.png" className="w-28" alt="" style={{ filter: 'invert(1)', mixBlendMode: 'screen' }} />
      </div>
      <div className="flex-1 flex flex-col items-center justify-center text-center px-8 gap-5">
        <div className="w-12 h-px bg-white/20" />
        <p className="text-[1rem] font-light text-white/70 max-w-xs leading-relaxed">Запрошуємо вас на святкування нашого весілля</p>
        <p className="font-script text-[4rem] leading-none" style={{ color: '#b4c9d9' }}>15.08.2026</p>
        <div className="w-12 h-px bg-white/20" />
        <p className="text-[11px] tracking-[0.35em] text-white/40 uppercase">поблизу м. Болехів · дуже чекаємо</p>
      </div>
      {/* Three photos at bottom */}
      <div className="grid grid-cols-3 gap-1 shrink-0" style={{ height: '30vw', maxHeight: '260px' }}>
        <img src={P.letter} className="w-full h-full object-cover opacity-80" alt="" />
        <img src={P.kiss}   className="w-full h-full object-cover opacity-80" alt="" />
        <img src={P.disc}   className="w-full h-full object-cover opacity-80" alt="" />
      </div>
    </section>
  )
}

// ─── 8. Скандинавський: лого + велика дата ──────────────────────
function V8() {
  return (
    <section className="flex flex-col items-center justify-center bg-[#f8f6f3] text-center px-8" style={{ height: '100svh' }}>
      <img src="/logo.png" className="w-20 mb-10 opacity-80" alt="" />
      <p className="font-script leading-none mb-8" style={{ fontSize: 'clamp(4rem, 18vw, 9rem)', color: '#1c1c1c' }}>
        15.08.2026
      </p>
      <p className="text-[13px] font-light text-stone-500 max-w-[280px] leading-relaxed mb-6">
        Запрошуємо вас на святкування нашого весілля
      </p>
      <p className="text-[11px] tracking-[0.45em] text-stone-400 uppercase">поблизу м. Болехів · дуже чекаємо</p>
    </section>
  )
}

// ─── 9. Вертикальний акцент на фото ─────────────────────────────
function V9() {
  return (
    <section className="flex flex-col items-center bg-cream" style={{ height: '100svh' }}>
      {/* Top text */}
      <div className="flex flex-col items-center text-center px-8 pt-10 pb-6 shrink-0">
        <img src="/logo.png" className="w-24 mb-5" alt="" />
        <p className="text-[0.95rem] font-light text-stone-600 mb-3">Запрошуємо вас на святкування нашого весілля</p>
        <p className="font-script text-[2.8rem] text-sky leading-none mb-3">15.08.2026</p>
        <p className="text-[11px] tracking-[0.3em] text-stone-400 uppercase">поблизу м. Болехів</p>
      </div>
      {/* Three portrait columns fill remaining */}
      <div className="grid grid-cols-3 gap-1 bg-stone-200 w-full flex-1 min-h-0">
        <img src={P.letter} className="w-full h-full object-cover" alt="" />
        <img src={P.kiss}   className="w-full h-full object-cover" alt="" />
        <img src={P.disc}   className="w-full h-full object-cover" alt="" />
      </div>
    </section>
  )
}

// ─── 10. Одне велике центральне фото + мінімум ──────────────────
function V10() {
  return (
    <section className="flex flex-col bg-cream" style={{ height: '100svh' }}>
      {/* Top micro-bar */}
      <div className="flex items-center justify-between px-8 py-4 shrink-0">
        <img src="/logo.png" className="w-20" alt="" />
        <p className="text-[11px] tracking-[0.35em] text-stone-400 uppercase">поблизу м. Болехів</p>
      </div>
      {/* Big single photo */}
      <div className="flex-1 mx-6 overflow-hidden min-h-0">
        <img src={P.kiss} className="w-full h-full object-cover" style={{ objectPosition: 'center 30%' }} alt="" />
      </div>
      {/* Bottom bar */}
      <div className="flex items-center justify-between px-8 py-5 shrink-0">
        <p className="text-[0.9rem] font-light text-stone-600 max-w-[200px] leading-snug">
          Запрошуємо на святкування нашого весілля
        </p>
        <p className="font-script text-[2.5rem] text-sky leading-none">15.08.2026</p>
      </div>
    </section>
  )
}

// ─── Switcher ────────────────────────────────────────────────────
const variants = [V1, V2, V3, V4, V5, V6, V7, V8, V9, V10]
const labels = ['1 Класика','2 Текст','3 Кіно','4 Сплит','5 Мозаїка','6 Листівка','7 Олива','8 Скандинав','9 Знизу','10 Одне фото']

export default function HeroVariants() {
  const [active, setActive] = useState(0)
  const ActiveHero = variants[active]
  return (
    <div>
      {/* Floating picker */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex flex-wrap justify-center gap-1.5 bg-white/95 backdrop-blur shadow-xl rounded-2xl px-4 py-3 max-w-[90vw]">
        {labels.map((lbl, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className={`px-3 py-1.5 rounded-full text-[11px] font-light tracking-wide transition-all cursor-pointer whitespace-nowrap ${
              active === i
                ? 'bg-sky text-white'
                : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
            }`}
          >
            {lbl}
          </button>
        ))}
      </div>
      <ActiveHero />
    </div>
  )
}
