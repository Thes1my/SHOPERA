'use client'

import { forwardRef } from 'react'

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
  error?: string
  options: { value: string; label: string }[]
}

const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, error, options, className = '', ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-gray-300 mb-2 font-sans">
            {label}
          </label>
        )}
        <select
          ref={ref}
          className={`w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white font-sans text-sm transition-all duration-200 focus:outline-none focus:border-sage-500 focus:bg-white/[0.07] focus:ring-1 focus:ring-sage-500/50 appearance-none cursor-pointer ${
            error ? 'border-red-500/50' : ''
          } ${className}`}
          {...props}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value} className="bg-dark text-white">
              {option.label}
            </option>
          ))}
        </select>
        {error && <p className="mt-1.5 text-xs text-red-400 font-sans">{error}</p>}
      </div>
    )
  }
)

Select.displayName = 'Select'

export default Select