'use client'

export default function Loading() {
  return (
    <div className="fixed inset-0 z-[99] flex items-center justify-center bg-zinc-950">
      <div className="flex flex-col items-center gap-4">
        <div className="w-9 h-9 border-2 border-zinc-700 border-t-sage-400 rounded-full animate-spin" />
        <span className="text-xs text-zinc-400 font-sans">Chargement…</span>
      </div>
    </div>
  )
}
