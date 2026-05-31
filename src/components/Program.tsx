import {
  MapPin,
  Camera,
  Heart,
  Gift,
  Salad,
  Music,
  Cake,
  PartyPopper,
  FlameKindling,
} from 'lucide-react'
import FadeUp from './FadeUp'

const schedule = [
  { time: '12:30', label: 'Прибуття на місце свята\n(розселення)',    Icon: MapPin         },
  { time: '14:00', label: 'Відкриття, фотосесія',                      Icon: Camera         },
  { time: '16:00', label: 'Церемонія',                                  Icon: Heart          },
  { time: '16:30', label: 'Подарунки',                                  Icon: Gift           },
  { time: '17:00', label: 'Початок банкету\n(святкова вечеря)',         Icon: Salad},
  { time: '19:00', label: 'Перший танець',                              Icon: Music          },
  { time: '19:15', label: 'Святковий торт',                             Icon: Cake           },
  { time: '20:00', label: 'Початок вечірки',                            Icon: PartyPopper    },
  { time: '23:00', label: 'Ватра\n(співи та розмови)',                  Icon: FlameKindling          },
]

export default function Program() {
  return (
    <section className="relative">
      {/* Diagonal top */}
      <div
        className="bg-cream"
        style={{ height: '5rem', clipPath: 'polygon(0 0, 100% 0, 100% 0, 0 100%)' }}
      />

      <div className="bg-sky pb-24 px-6 md:px-14 lg:px-20" style={{ marginTop: '-1px' }}>

        {/* Title */}
        <FadeUp className="flex flex-col items-end pb-12 pt-6">
          <h2
            className="text-[clamp(1.8rem,7vw,6rem)] font-light tracking-wider md:tracking-[0.25em] text-white/75"
            style={{ fontFamily: 'var(--font-display)', fontWeight: 300 }}
          >
            ПРОГРАМА
          </h2>
          <p className="text-[12px] tracking-[0.3em] text-white/50 uppercase font-light mt-1">
            15 серпня 2026 · поблизу м. Болехів
          </p>
        </FadeUp>

        {/* Grid */}
        <div className="grid grid-cols-3 gap-x-6 gap-y-14 md:gap-x-12 md:gap-y-16">
          {schedule.map(({ time, label, Icon }, i) => (
            <FadeUp key={time} delay={i * 0.05} className="flex flex-col items-center text-center">
              {/* Lucide icon */}
              <Icon size={44} strokeWidth={1} className="text-white/85 mb-4" />

              {/* Divider */}
              <div className="w-full h-px bg-white/25 mb-4" />

              {/* Time */}
              <p className="font-script text-[2rem] md:text-[2.4rem] text-white leading-none mb-2">
                {time}
              </p>

              {/* Label */}
              <p className="text-[12px] md:text-[13px] font-light text-white/90 leading-snug whitespace-pre-line">
                {label}
              </p>
            </FadeUp>
          ))}
        </div>

      </div>

      {/* Diagonal sky → cream */}
      <div className="relative" style={{ height: '5rem' }}>
        <div className="absolute inset-0 bg-sky" />
        <div
          className="absolute inset-0 bg-cream"
          style={{ clipPath: 'polygon(0 100%, 100% 0, 100% 100%)' }}
        />
      </div>

    </section>
  )
}
