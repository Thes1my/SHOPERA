'use client'

import { forwardRef } from 'react'

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className = '', ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-gray-300 mb-2 font-sans">
            {label}
          </label>
        )}
        <input
          ref={ref}
          className={`w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 font-sans text-sm transition-all duration-200 focus:outline-none focus:border-sage-500 focus:bg-white/[0.07] focus:ring-1 focus:ring-sage-500/50 ${
            error ? 'border-red-500/50' : ''
          } ${className}`}
          {...props}
        />
        {error && <p className="mt-1.5 text-xs text-red-400 font-sans">{error}</p>}
      </div>
    )
  }
)

Input.displayName = 'Input'

export default Input