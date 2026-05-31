import { useState } from 'react'
import FadeUp from './FadeUp'
import { asset } from '../lib/asset'

type Gender = 'her' | 'him'

const palette = [
  { hex: '#3d5230' },
  { hex: '#7a9060' },
  { hex: '#7a9bb5' },
  { hex: '#c5d5e8' },
  { hex: '#f0ede8' },
  { hex: '#c8b9a8' },
]

const o = (name: string) => asset(`outfits/${name}-removebg-preview.png`)

const herEvening = [o('Gemini_Generated_Image_cwrk8xcwrk8xcwrk'), o('Gemini_Generated_Image_qrd2zcqrd2zcqrd2')]
const herCasual  = [o('Gemini_Generated_Image_98ydgk98ydgk98yd'), o('Gemini_Generated_Image_nn4bklnn4bklnn4b'),
                    o('Gemini_Generated_Image_w5cww5w5cww5w5cw'), o('Gemini_Generated_Image_6fqqm96fqqm96fqq')]
const himEvening = [o('Gemini_Generated_Image_1od1y01od1y01od1'), o('Gemini_Generated_Image_ejur74ejur74ejur'),
                    o('Gemini_Generated_Image_5p67rf5p67rf5p67'), o('Gemini_Generated_Image_x2i83cx2i83cx2i8')]
const himCasual  = [o('Gemini_Generated_Image_w5cww5w5cww5w5cw'), o('Gemini_Generated_Image_k7a9p4k7a9p4k7a9'),
                    o('Gemini_Generated_Image_dldtd7dldtd7dldt'), o('Gemini_Generated_Image_6sjo7o6sjo7o6sjo')]

const captions: Record<Gender, { evening: string; casual: string }> = {
  her: {
    evening: 'Оливкові тони суконь та невагомі небесні плаття',
    casual:  'Вітрівка, пуховка, легкі штани та шорти',
  },
  him: {
    evening: 'Комфортний та затишний стиль, витончені світлі поєднання',
    casual:  'Теплі пуховки, зручні фліски і туристичні штани',
  },
}

function OutfitGrid({ items, cols = 2 }: { items: string[]; cols?: number }) {
  const gridClass = cols === 4
    ? 'grid grid-cols-2 md:grid-cols-4 gap-3'
    : 'grid grid-cols-2 gap-3'

  return (
    <div className={gridClass}>
      {items.map((src, i) => (
        <div key={i} className="flex justify-center items-end" style={{ height: 'clamp(200px, 48vw, 300px)' }}>
          <img
            src={src}
            alt=""
            className="max-h-full max-w-full"
            style={{ objectFit: 'contain', objectPosition: 'bottom center' }}
          />
        </div>
      ))}
    </div>
  )
}

export default function DressCode() {
  const [gender, setGender] = useState<Gender>('her')

  const eveningItems = gender === 'her' ? herEvening : himEvening
  const casualItems  = gender === 'her' ? herCasual  : himCasual

  return (
    <section className="relative">
      {/* Diagonal cream → sky */}
      <div
        className="bg-cream"
        style={{ height: '5rem', clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 0)' }}
      />

      <div className="bg-sky pb-24 px-6 md:px-14 lg:px-20" style={{ marginTop: '-1px' }}>

        {/* Title */}
        <FadeUp className="pt-6 pb-10">
          <h2
            className="text-[clamp(1.8rem,7vw,6rem)] font-light tracking-wider md:tracking-[0.25em] text-white/75"
            style={{ fontFamily: 'var(--font-display)', fontWeight: 300 }}
          >
            ДРЕС-КОД
          </h2>
          <p className="text-[14px] font-light text-white/60 mt-1">
            Звісно що в платті не буде зручно завжди)
          </p>
        </FadeUp>

        {/* Toggle */}
        <FadeUp delay={0.05} className="flex gap-3 mb-12">
          {(['her', 'him'] as Gender[]).map(g => (
            <button
              key={g}
              onClick={() => setGender(g)}
              className={`px-8 py-3 text-[13px] tracking-[0.3em] uppercase transition-all cursor-pointer rounded-full border ${
                gender === g
                  ? 'bg-white text-sky border-white'
                  : 'bg-transparent text-white/70 border-white/40 hover:border-white/70'
              }`}
            >
              {g === 'her' ? 'Для неї' : 'Для нього'}
            </button>
          ))}
        </FadeUp>

        {/* Evening section */}
        <FadeUp delay={0.1} className="mb-10">
          <p className="text-[11px] tracking-[0.4em] text-white/50 uppercase mb-6"
            style={{ fontFamily: 'var(--font-display)' }}>
            Вечір
          </p>
          <OutfitGrid items={eveningItems} cols={eveningItems.length === 2 ? 2 : 4} />
          <p className="text-[14px] font-light text-white text-center mt-5 leading-relaxed">
            {captions[gender].evening}
          </p>
        </FadeUp>

        {/* Casual section */}
        <FadeUp delay={0.15} className="mb-16">
          <p className="text-[11px] tracking-[0.4em] text-white/50 uppercase mb-6"
            style={{ fontFamily: 'var(--font-display)' }}>
            Кемп
          </p>
          <OutfitGrid items={casualItems} cols={casualItems.length === 2 ? 2 : 4} />
          <p className="text-[14px] font-light text-white text-center mt-5 leading-relaxed">
            {captions[gender].casual}
          </p>
        </FadeUp>

        {/* Color palette */}
        <FadeUp delay={0.2} className="flex flex-col items-center gap-4">
          <div className="flex items-center gap-2 bg-white/10 rounded-full px-5 py-3">
            {palette.map(({ hex }) => (
              <div
                key={hex}
                className="w-10 h-10 md:w-12 md:h-12 rounded-full ring-1 ring-black/10"
                style={{ backgroundColor: hex }}
              />
            ))}
          </div>
          <p className="text-[14px] font-light text-white/80 text-center">
            Основні кольори свята — це може бути одяг або елемент вашого стилю
          </p>
        </FadeUp>

      </div>

      {/* Diagonal sky → cream */}
      <div className="relative" style={{ height: '5rem' }}>
        <div className="absolute inset-0 bg-sky" />
        <div className="absolute inset-0 bg-cream"
          style={{ clipPath: 'polygon(0 100%, 100% 0, 100% 100%)' }} />
      </div>
    </section>
  )
}
