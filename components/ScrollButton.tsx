'use client'

export default function ScrollButton({ targetId }: { targetId: string }) {
  return (
    <button
      onClick={() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' })
      }}
      className="border border-amber-400 text-amber-400 hover:bg-amber-400 hover:text-stone-950 transition-colors px-8 py-3 text-sm uppercase tracking-widest"
    >
      Explore Destinations
    </button>
  )
}
