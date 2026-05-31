export default function Footer() {
  return (
    <footer className="px-6 py-16 text-center" style={{ backgroundColor: '#2a2a2a' }}>
      <div className="flex items-center justify-center gap-4 mb-6">
        <div className="w-10 h-px bg-white/20" />
        <div className="w-1 h-1 rounded-full bg-white/20" />
        <div className="w-10 h-px bg-white/20" />
      </div>

      <p className="font-script text-[2.8rem] text-white/90 leading-none mb-2">
        Яна і Юрій
      </p>

      <p
        className="text-[10px] tracking-[0.45em] text-white/40 font-light uppercase mt-3"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        15.08.2026 · поблизу м. Болехів
      </p>

      <div className="flex items-center justify-center gap-4 mt-6">
        <div className="w-10 h-px bg-white/20" />
        <div className="w-1 h-1 rounded-full bg-white/20" />
        <div className="w-10 h-px bg-white/20" />
      </div>
    </footer>
  )
}
