import { useState } from 'react'
import FadeUp from './FadeUp'

const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyBAI2SnVqNowLYPu1jPmLiViG-49l1uAAkLREl5bjbjLcRI7Fth3kKGfq2IGepgTFBxg/exec'

interface FormState {
  name: string
  overnight: 'yes' | 'no' | 'maybe' | ''
  phone: string
  dietary: string
  comment: string
}

const empty: FormState = {
  name: '',
  overnight: '',
  phone: '',
  dietary: '',
  comment: '',
}

const label = 'block text-[11px] tracking-[0.4em] text-stone-500 uppercase mb-3 font-light'
const inputCls =
  'w-full bg-white/60 border border-stone-300 rounded-lg px-4 py-3 text-[14px] font-light text-stone-800 placeholder:text-stone-400 focus:outline-none focus:border-sky transition-colors'

function ToggleGroup<T extends string>({
  value,
  options,
  onChange,
}: {
  value: T | ''
  options: { val: T; label: string }[]
  onChange: (v: T) => void
}) {
  return (
    <div className="flex gap-3 flex-wrap">
      {options.map(o => (
        <button
          key={o.val}
          type="button"
          onClick={() => onChange(o.val)}
          className={`px-5 py-2.5 text-[12px] tracking-[0.3em] uppercase font-light border rounded-lg transition-all cursor-pointer ${
            value === o.val
              ? 'bg-sky text-white border-sky'
              : 'bg-white/40 text-stone-600 border-stone-300 hover:border-sky'
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}

export default function RSVP() {
  const [form, setForm] = useState<FormState>(empty)
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const set = (field: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm(prev => ({ ...prev, [field]: e.target.value }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name.trim()) return
    setStatus('loading')
    try {
      await fetch(SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain' },
        body: JSON.stringify({
          ...form,
          timestamp: new Date().toLocaleString('uk-UA'),
        }),
      })
      setStatus('success')
      setForm(empty)
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="rsvp" className="bg-cream px-8 md:px-16 lg:px-24 py-20 md:py-28">
      <div className="max-w-2xl mx-auto">

        {/* Header */}
        <FadeUp className="mb-14">
          <p className="text-[11px] tracking-[0.45em] text-stone-400 uppercase font-light mb-3"
            style={{ fontFamily: 'var(--font-display)' }}>
            деталі
          </p>
          <h2 className="font-heading text-4xl md:text-5xl font-light text-stone-800 mb-3">
            Підтвердіть участь
          </h2>
          <p className="text-[14px] font-light text-stone-500">
            Просимо відповісти до{' '}
            <strong className="font-medium text-sky">20 червня 2026</strong>
          </p>
        </FadeUp>

        {/* Note about +1 */}
        <FadeUp delay={0.05}>
          <div className="rounded-xl border border-sky/30 bg-sky/8 px-6 py-4 mb-10">
            <p className="text-[13px] font-light text-stone-600 leading-relaxed">
              Якщо ви прийдете з кимось — попросіть їх також заповнити цю форму окремо.
              Нам важливо знати про кожного гостя.
            </p>
          </div>
        </FadeUp>

        {status === 'success' ? (
          <FadeUp className="text-center py-16">
            <p className="font-script text-[4rem] text-sky mb-4">Дякуємо!</p>
            <p className="text-[14px] font-light text-stone-500">
              До зустрічі поблизу Болехова
            </p>
          </FadeUp>
        ) : (
          <FadeUp delay={0.1}>
            <form onSubmit={handleSubmit} className="space-y-8">

              {/* Name */}
              <div>
                <label className={label}>Ім'я та прізвище</label>
                <input
                  type="text"
                  required
                  placeholder="Ваше ім'я"
                  value={form.name}
                  onChange={set('name')}
                  className={inputCls}
                />
              </div>

              {/* Phone */}
              <div>
                <label className={label}>Номер телефону (WhatsApp)</label>
                <input
                  type="tel"
                  placeholder="+380 __ ___ __ __"
                  value={form.phone}
                  onChange={set('phone')}
                  className={inputCls}
                />
              </div>

              {/* Overnight */}
              <div>
                <label className={label}>Чи плануєте ночувати?</label>
                <ToggleGroup
                  value={form.overnight}
                  options={[
                    { val: 'yes', label: 'Так' },
                    { val: 'no', label: 'Ні' },
                    { val: 'maybe', label: 'Можливо' },
                  ]}
                  onChange={v => setForm(prev => ({ ...prev, overnight: v }))}
                />
              </div>

              {/* Dietary */}
              <div>
                <label className={label}>Харчові алергії / обмеження</label>
                <input
                  type="text"
                  placeholder="або залиште порожнім"
                  value={form.dietary}
                  onChange={set('dietary')}
                  className={inputCls}
                />
              </div>

              {/* Comment */}
              <div>
                <label className={label}>Коментар / побажання</label>
                <textarea
                  placeholder="Будь-що на душі"
                  rows={3}
                  value={form.comment}
                  onChange={set('comment')}
                  className={inputCls + ' resize-none'}
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={status === 'loading' || !form.name.trim()}
                className="w-full py-4 bg-sky text-white text-[12px] tracking-[0.5em] uppercase font-light rounded-lg hover:bg-sky/80 transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                {status === 'loading' ? 'Надсилаємо...' : 'Надіслати'}
              </button>

              {status === 'error' && (
                <p className="text-center text-[13px] text-stone-500 font-light">
                  Щось пішло не так. Напишіть нам у WhatsApp.
                </p>
              )}

              {SCRIPT_URL === 'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE' && (
                <p className="text-center text-[11px] text-stone-400 font-light border border-stone-200 rounded-lg py-3 px-4">
                  Форма ще не підключена до Google Sheets — дивись apps-script.js
                </p>
              )}

            </form>
          </FadeUp>
        )}
      </div>
    </section>
  )
}
