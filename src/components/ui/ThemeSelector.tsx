import React from 'react'
import { useTheme } from '../../context/ThemeContext'
import { Sun, Moon } from 'lucide-react'

export const ThemeSelector: React.FC = () => {
  const { theme, setTheme, accent } = useTheme()

  const toggleTheme = () => setTheme(theme === 'mocha' ? 'latte' : 'mocha')

  return (
    <button
      onClick={toggleTheme}
      className="relative flex items-center justify-center w-10 h-10 rounded-full overflow-hidden group active:scale-[0.85] select-none cursor-pointer transition-all duration-300"
      style={{
        background: 'color-mix(in srgb, var(--surface0) 50%, transparent)',
        border: '1px solid var(--surface1)',
        backdropFilter: 'blur(16px)',
        boxShadow: `0 4px 20px -6px color-mix(in srgb, var(--${accent}) 35%, transparent)`,
      }}
      aria-label={`Switch to ${theme === 'mocha' ? 'light' : 'dark'} mode`}
    >
      {/* Hover glow */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400 rounded-full"
        style={{
          background: `radial-gradient(circle, color-mix(in srgb, var(--${accent}) 18%, transparent), transparent 70%)`,
        }}
      />

      {/* Sun (visible in dark mode → click to go light) */}
      <div
        className={`absolute transition-all duration-500 ${
          theme === 'mocha' ? 'rotate-0 scale-100 opacity-100' : 'rotate-180 scale-50 opacity-0'
        }`}
        style={{
          color: 'var(--peach)',
          filter: theme === 'mocha' ? 'drop-shadow(0 0 6px color-mix(in srgb, var(--peach) 50%, transparent))' : 'none',
          transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        }}
      >
        <Sun size={18} strokeWidth={2} />
      </div>

      {/* Moon (visible in light mode → click to go dark) */}
      <div
        className={`absolute transition-all duration-500 ${
          theme === 'latte' ? 'rotate-0 scale-100 opacity-100' : '-rotate-180 scale-50 opacity-0'
        }`}
        style={{
          color: 'var(--sapphire)',
          filter: theme === 'latte' ? 'drop-shadow(0 0 6px color-mix(in srgb, var(--sapphire) 50%, transparent))' : 'none',
          transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        }}
      >
        <Moon size={18} strokeWidth={2} />
      </div>
    </button>
  )
}
