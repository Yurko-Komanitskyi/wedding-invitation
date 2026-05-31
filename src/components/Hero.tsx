import { asset } from '../lib/asset'

const displayStyle: React.CSSProperties = {
  fontFamily: 'var(--font-display)',
  fontWeight: 300,
}

export default function Hero() {
  return (
    <>
      {/* ── Fullscreen photo + names overlay ── */}
      <section className="relative overflow-hidden" style={{ height: '100svh' }}>
        <img
          src={asset('hero.jpg')}
          alt="Яна і Юра"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0" style={{ background: 'rgba(10,10,10,0.68)' }} />

        <div className="absolute inset-0 flex flex-col justify-center px-8 md:px-16 lg:px-24">
          <p className="text-white leading-[0.88] uppercase anim-0"
             style={{ ...displayStyle, fontSize: 'clamp(4rem, 17vw, 11rem)' }}>
            Яна
          </p>
          <p className="font-script text-white/75 leading-none anim-1"
             style={{ fontSize: 'clamp(2rem, 6.5vw, 4.5rem)', margin: '0.15em 0', paddingLeft: '10vw' }}>
            і
          </p>
          <p className="text-white leading-[0.88] uppercase anim-2"
             style={{ ...displayStyle, fontSize: 'clamp(4rem, 17vw, 11rem)' }}>
            Юра
          </p>
          <p className="text-white/55 uppercase tracking-[0.5em] font-light mt-6 anim-3"
             style={{ ...displayStyle, fontSize: 'clamp(11px, 1.8vw, 16px)' }}>
            Одружуються
          </p>
        </div>
      </section>

      {/* ── Card section below ── */}
      <section className="bg-cream">
        <div className="flex flex-col md:flex-row">

          {/* Left: framed photo */}
          <div className="flex items-center justify-center p-10 md:p-16 md:w-1/2">
            <div className="border border-stone-400 p-3.5 shadow-sm">
              <img
                src={asset('hero/photo_2026-05-31_21-39-58.jpg')}
                alt="Яна і Юра"
                className="w-full object-cover block"
                style={{ height: 'clamp(220px, 35vw, 400px)' }}
              />
            </div>
          </div>

          {/* Right: date + location */}
          <div className="flex flex-col items-center md:items-start justify-center px-10 pb-14 md:py-16 md:pr-20 md:w-1/2 text-center md:text-left">
            <p className="leading-none mb-2"
               style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontStyle: 'italic',
                        fontSize: 'clamp(2.8rem, 5vw, 4.5rem)', color: '#2a2a2a' }}>
              15 серпня
            </p>
            <p className="text-[12px] tracking-[0.2em] text-stone-400 font-light mb-3 uppercase">у</p>
            <p className="text-[13px] tracking-[0.45em] text-stone-700 uppercase font-light mb-10">
              поблизу м. Болехів
            </p>
            <div className="w-16 h-px bg-stone-300 mb-8" />
            <p className="text-[1rem] font-light text-stone-600 leading-relaxed max-w-[240px] mb-2">
              Запрошуємо вас на святкування нашого весілля
            </p>
            <p className="text-[11px] tracking-[0.3em] text-stone-400 uppercase font-light mt-4">
              дуже чекаємо на вас
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
