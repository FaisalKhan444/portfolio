import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { Variants } from 'framer-motion'
import { ThemeSelector } from './ui/ThemeSelector'
import { useTheme } from '../context/ThemeContext'

interface NavbarProps {
  logoColor?: string
}

const links = [
  { id: 'whoami',   label: 'About'    },
  { id: 'projects', label: 'Projects' },
  { id: 'contact',  label: 'Contact'  },
]

export default function Navbar({ logoColor }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [activeLink, setActiveLink] = useState('whoami')
  const { accent } = useTheme()
  const accentColor = logoColor ?? `var(--${accent})`

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20)

      // 1. Check if user scrolled all the way to the bottom
      const isAtBottom = 
        window.innerHeight + Math.round(window.scrollY) >= 
        document.documentElement.scrollHeight - 10

      if (isAtBottom) {
        setActiveLink('contact')
        return // Skip the rest of the checks
      }

      // 2. Standard scroll spy (reverse loop finds the deepest visible section)
      for (let i = links.length - 1; i >= 0; i--) {
        const el = document.getElementById(links[i].id)
        if (el) {
          const rect = el.getBoundingClientRect()
          // 150px offset to trigger slightly before the section hits the exact top
          if (rect.top <= 150) {
            setActiveLink(links[i].id)
            break
          }
        }
      }
    }

    // Passive true improves scrolling performance
    window.addEventListener('scroll', onScroll, { passive: true })
    
    // Call once on mount to set initial correct state
    onScroll() 
    
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id: string) => {
    setActiveLink(id)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const headerVariants: Variants = {
    hidden:   { y: -40, opacity: 0 },
    visible:  {
      y: 0, opacity: 1,
      transition: { type: 'spring' as const, stiffness: 100, damping: 20, staggerChildren: 0.08, delayChildren: 0.1 },
    },
  }

  const childVariants: Variants = {
    hidden:   { y: -15, opacity: 0, filter: 'blur(4px)' },
    visible:  { y: 0, opacity: 1, filter: 'blur(0px)', transition: { type: 'spring' as const, stiffness: 140, damping: 16 } },
  }

  return (
    <motion.header
      variants={headerVariants}
      initial="hidden"
      animate="visible"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        scrolled ? 'py-4' : 'py-8'
      }`}
      style={{
        backgroundColor: scrolled
          ? 'color-mix(in srgb, var(--base) 70%, transparent)'
          : 'transparent',
        backdropFilter: scrolled ? 'blur(16px) saturate(180%)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(16px) saturate(180%)' : 'none',
        borderBottom: scrolled ? '1px solid color-mix(in srgb, var(--surface0) 50%, transparent)' : '1px solid transparent',
        boxShadow: scrolled
          ? `0 10px 40px -10px color-mix(in srgb, var(--crust) 80%, transparent)`
          : 'none',
      }}
    >
      <div className="max-w-7xl mx-auto px-8 flex items-center justify-between w-full">

        {/* Logo */}
        <motion.div
          variants={childVariants}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          className="cursor-pointer select-none flex items-baseline font-sans"
          onClick={() => { window.scrollTo({ top: 0, behavior: 'smooth' }); setActiveLink('whoami') }}
        >
          <span className="text-xl font-light tracking-wide" style={{ color: 'var(--subtext1)' }}>
            dev.
          </span>
          <span
            className="text-xl font-bold tracking-tight ml-0.5 transition-colors duration-300"
            style={{ color: accentColor }}
          >
            faisal
          </span>
        </motion.div>

        <nav className="hidden md:flex items-center gap-2 relative">
          {links.map((link) => {
            const isActive = activeLink === link.id
            return (
              <motion.button
                key={link.id}
                variants={childVariants}
                onClick={() => scrollTo(link.id)}
                className="relative px-5 py-2.5 cursor-pointer select-none rounded-full outline-none group"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.96 }}
              >
                <span
                  className="relative z-10 text-sm font-medium tracking-wide transition-colors duration-300"
                  style={{ color: isActive ? accentColor : 'var(--subtext0)' }}
                >
                  {link.label}
                </span>

                <AnimatePresence mode="popLayout">
                  {isActive && (
                    <motion.span
                      layoutId="navActiveBg"
                      className="absolute inset-0 rounded-full z-0"
                      style={{ 
                        background: `color-mix(in srgb, ${accentColor} 12%, transparent)`,
                        border: `1px solid color-mix(in srgb, ${accentColor} 20%, transparent)`
                      }}
                      transition={{ type: 'spring', stiffness: 300, damping: 24, mass: 0.8 }}
                    />
                  )}
                </AnimatePresence>

                {!isActive && (
                  <span
                    className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full opacity-0 scale-0 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300"
                    style={{ backgroundColor: 'var(--surface2)' }}
                  />
                )}
              </motion.button>
            )
          })}
        </nav>

        {/* Theme toggle */}
        <motion.div variants={childVariants} whileHover={{ scale: 1.05, y: -1 }} whileTap={{ scale: 0.95 }}>
          <ThemeSelector />
        </motion.div>
      </div>
    </motion.header>
  )
}
