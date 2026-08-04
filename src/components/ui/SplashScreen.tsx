'use client'

import { useState, useEffect } from 'react'

export default function SplashScreen() {
  const [progress, setProgress] = useState(0)
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          return 100
        }
        // Incrémentation non-linéaire pour un effet plus naturel
        const increment = Math.max(1, Math.floor((100 - prev) / 8))
        return Math.min(prev + increment, 100)
      })
    }, 60)

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (progress === 100) {
      const timeout = setTimeout(() => {
        setIsVisible(false)
      }, 700) // attend la fin de la transition fade-out + scale
      return () => clearTimeout(timeout)
    }
  }, [progress])

  if (!isVisible) return null

  return (
    <div
      className={`fixed inset-0 z-[9999] bg-zinc-950 flex flex-col items-center justify-center transition-all duration-700 ease-out ${
        progress === 100 ? 'opacity-0 pointer-events-none scale-95' : 'opacity-100 scale-100'
      }`}
    >
      {/* Logo SHOPERA avec apparition progressive */}
      <div className="flex items-center gap-1 mb-10">
        {'SHOPERA'.split('').map((letter, index) => {
          const letterProgress = Math.min(1, (progress - index * 6) / 40)
          return (
            <span
              key={index}
              className="text-4xl md:text-6xl font-black tracking-tighter text-white uppercase"
              style={{
                opacity: Math.max(0, letterProgress),
                transform: `translateY(${(1 - letterProgress) * 20}px)`,
                filter: `blur(${(1 - letterProgress) * 4}px)`,
                transition: 'opacity 0.3s ease, transform 0.3s ease, filter 0.3s ease',
              }}
            >
              {letter}
            </span>
          )
        })}
      </div>

      {/* Barre de progression minimaliste */}
      <div className="w-48 md:w-64 h-1 bg-zinc-800/80 rounded-full overflow-hidden">
        <div
          className="h-full bg-white rounded-full transition-all duration-100 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Pourcentage */}
      <p className="text-[10px] tracking-widest text-zinc-500 font-mono mt-3">
        {progress}%
      </p>
    </div>
  )
}