import FadeUp from './FadeUp'

interface CardProps {
  label: string
  title: string
  lines: string[]
  delay?: number
}

function InfoCard({ label, title, lines, delay = 0 }: CardProps) {
  return (
    <FadeUp delay={delay} className="flex flex-col items-center text-center px-6 py-8 border border-sand/40 min-w-0">
      <span className="text-[9px] tracking-[0.55em] text-sand uppercase font-light mb-4">
        {label}
      </span>
      <p className="font-heading text-3xl font-light text-olive-dark mb-3 leading-tight">
        {title}
      </p>
      <div className="w-8 h-px bg-sand/60 mb-3" />
      {lines.map((l, i) => (
        <p key={i} className="text-[13px] font-light text-olive/80 leading-relaxed">
          {l}
        </p>
      ))}
    </FadeUp>
  )
}

export default function EventInfo() {
  return (
    <section className="bg-cream px-6 py-24 md:py-32">
      <div className="max-w-3xl mx-auto">

        {/* Section label */}
        <FadeUp className="flex items-center gap-4 mb-16">
          <div className="flex-1 h-px bg-sand/40" />
          <span className="text-[10px] tracking-[0.5em] text-sand uppercase font-light">Подія</span>
          <div className="flex-1 h-px bg-sand/40" />
        </FadeUp>

        {/* Intro */}
        <FadeUp delay={0.1} className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-light text-olive-dark leading-snug mb-6">
            Запрошуємо вас
          </h2>
          <p className="text-[14px] font-light text-olive/80 leading-loose max-w-sm mx-auto">
            Ми — пластуни і святкуємо по-своєму.<br />
            Два дні у лісі, серед зірок і людей, яких любимо.<br />
            Кемп. Фест. Наше весілля.
          </p>
        </FadeUp>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-0 border border-sand/40">
          <InfoCard
            label="день перший"
            title="15 серпня"
            lines={['Кастомна церемонія', 'Обмін обітницями', 'Початок свята']}
            delay={0.15}
          />
          <InfoCard
            label="день другий"
            title="16 серпня"
            lines={['Ніч у таборі', 'Музика та танці', 'Ранок разом']}
            delay={0.25}
          />
          <InfoCard
            label="де"
            title="Болехів"
            lines={['Ліс у Карпатах', 'Деталі — окремо', 'Потрібен намет']}
            delay={0.35}
          />
        </div>

        {/* Camp note */}
        <FadeUp delay={0.4} className="mt-14 text-center">
          <p className="text-[12px] tracking-[0.3em] text-sand uppercase font-light">
            ⛺&nbsp;&nbsp;формат кемпу · наметовий табір · два дні пригод
          </p>
        </FadeUp>

      </div>
    </section>
  )
}
