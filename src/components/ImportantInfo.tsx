import FadeUp from './FadeUp'

export default function ImportantInfo() {
  return (
    <section className="bg-cream px-8 md:px-16 lg:px-24 py-20">
      <div className="max-w-4xl mx-auto">

        <FadeUp className="mb-12">
          <p
            className="text-[11px] tracking-[0.45em] text-stone-400 uppercase font-light mb-3"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            трохи про формат
          </p>
          <h2 className="font-heading text-4xl md:text-5xl font-light text-stone-700 mb-6">
            Наш особливий вечір
          </h2>
          <p className="text-[17px] font-light text-stone-700 leading-relaxed max-w-xl">
            Ми — пластуни, і хочемо відсвяткувати по-своєму: у лісі, серед зірок
            і людей, яких любимо. Тому ночівля буде в наметах — так що беріть
            спальники та гарний настрій!
          </p>
        </FadeUp>

        <FadeUp delay={0.1}>
          <div
            className="rounded-2xl px-8 py-10 md:px-14 md:py-12 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-0"
            style={{ backgroundColor: '#b4c9d9' }}
          >
            {/* Left */}
            <div className="md:pr-12 md:border-r md:border-white/30">
              <p
                className="text-[10px] tracking-[0.4em] text-stone-700 uppercase mb-4 font-light"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Алкоголь
              </p>
              <p className="text-[16px] font-light text-stone-800 leading-relaxed">
                Наш вечір не передбачає алкоголю. Якщо хочете —
                можете взяти улюблені напої з собою. Просимо також{' '}
                <span className="underline underline-offset-2">не</span>{' '}
                дарувати нам алкоголь як подарунок.
              </p>
            </div>

            {/* Right */}
            <div className="md:pl-12">
              <p
                className="text-[10px] tracking-[0.4em] text-stone-700 uppercase mb-4 font-light"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Подарунки
              </p>
              <p className="text-[16px] font-light text-stone-800 leading-relaxed">
                Ми з радістю та вдячністю приймемо ваші привітання
                та подарунки. А щоб ми могли ідеально все організувати —
                будь ласка, заповніть форму нижче.
              </p>
            </div>
          </div>
        </FadeUp>

      </div>
    </section>
  )
}
