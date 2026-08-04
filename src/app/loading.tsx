'use client';

export default function Loading() {
  return (
    <div className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center">
      {/* Logo textuel SHOPERA avec animation CSS pure */}
      <div className="flex items-center gap-1 mb-8">
        {'SHOPERA'.split('').map((letter, index) => (
          <span
            key={index}
            className="text-3xl md:text-5xl font-bold tracking-widest text-white animate-pulse"
            style={{
              animationDelay: `${index * 0.12}s`,
              animationDuration: '2s',
              textShadow: '0 0 20px rgba(255,255,255,0.15), 0 0 40px rgba(255,255,255,0.05)',
            }}
          >
            {letter}
          </span>
        ))}
      </div>

      {/* Barre de progression CSS pure */}
      <div className="w-48 h-1 bg-neutral-800 rounded-full overflow-hidden">
        <div className="w-1/3 h-full bg-gradient-to-r from-neutral-500 via-white to-neutral-500 rounded-full animate-loading-bar" />
      </div>

      {/* Sous-texte subtil */}
      <p
        className="mt-6 text-xs text-zinc-400 font-sans tracking-widest uppercase animate-pulse"
        style={{ animationDuration: '2s' }}
      >
        Chargement en cours...
      </p>

      <style>{`
        @keyframes loadingBar {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(400%); }
        }
        .animate-loading-bar {
          animation: loadingBar 1.5s ease-in-out infinite;
        }
      `}</style>
    </div>
  )
}
