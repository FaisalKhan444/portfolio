import React, { useEffect } from 'react'
import { motion, useSpring, useMotionTemplate } from 'framer-motion'
import type { Variants } from 'framer-motion'
import { useTheme } from '../context/ThemeContext'
import Terminal from './ui/Terminal'

const TECH_TAGS = [
  'LangGraph',
  'LangChain',
  'FastAPI',
  'PyTorch',
  'n8n',
  'Computer Vision',
]

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.3 },
  },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20, filter: 'blur(10px)' },
  show: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
  },
}

const letterVariants: Variants = {
  hidden: { opacity: 0, y: 15, filter: 'blur(8px)' },
  show: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
  },
}

const terminalVariants: Variants = {
  hidden: { opacity: 0, y: 35, scale: 0.97 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: 'spring' as const,
      stiffness: 70,
      damping: 18,
      mass: 1.2,
    },
  },
}

export default function Hero({ autoFetch }: { autoFetch: boolean }) {
  const { accent } = useTheme()
  const accentColor = `var(--${accent})`

  const mouseX = useSpring(50, { stiffness: 40, damping: 25 })
  const mouseY = useSpring(50, { stiffness: 40, damping: 25 })

  useEffect(() => {
    const handle = (e: MouseEvent) => {
      mouseX.set((e.clientX / window.innerWidth) * 100)
      mouseY.set((e.clientY / window.innerHeight) * 100)
    }

    window.addEventListener('mousemove', handle)
    return () => window.removeEventListener('mousemove', handle)
  }, [mouseX, mouseY])

  const nameGradient = useMotionTemplate`
    radial-gradient(
      circle at ${mouseX}% ${mouseY}%,
      var(--text) 0%,
      ${accentColor} 60%,
      var(--subtext0) 100%
    )
  `

  return (
    <section className="relative w-full max-w-full min-h-screen flex items-center justify-center overflow-hidden pt-28 pb-16 isolate">

      {/* DOT GRID */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle, var(--surface1) 1.5px, transparent 1.5px)',
          backgroundSize: '36px 36px',
          opacity: 0.4,
        }}
      />

      {/* CONTENT */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="relative z-10 w-full max-w-7xl px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 items-center gap-16"
      >
        {/* LEFT */}
        <div className="lg:col-span-7 space-y-10">
          <div className="space-y-4">
            <motion.h1
              variants={itemVariants}
              initial="show"
              animate="show"
              className="text-[clamp(3.5rem,7vw,7rem)] font-light tracking-tight leading-[0.9]"
              style={{ color: accentColor }}
            >
              {'Faisal Khan'.split('').map((c, i) => (
                <motion.span key={i} variants={letterVariants} className="inline-block">
                  {c === ' ' ? '\u00A0' : c}
                </motion.span>
              ))}
            </motion.h1>

            <motion.h2 variants={itemVariants} className="text-2xl md:text-3xl font-medium">
              <span style={{ color: 'var(--subtext1)' }}>Building </span>
              <span style={{ color: accentColor, fontWeight: 800 }}>
                intelligent AI systems
              </span>
            </motion.h2>
          </div>

          <motion.p
            variants={itemVariants}
            className="text-lg max-w-lg leading-relaxed"
            style={{ color: 'var(--subtext0)' }}
          >
            I build multi-agent automation and data workflows that keep complex systems moving.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-wrap gap-3">
            {TECH_TAGS.map((tag, i) => (
              <span
                key={i}
                className="px-4 py-1.5 rounded-full text-sm font-medium transition-transform hover:-translate-y-0.5"
                style={{
                  backgroundColor: 'var(--mantle)',
                  color: 'var(--text)',
                  border: '1px solid var(--surface1)',
                  boxShadow: '0 2px 10px rgba(0,0,0,0.02)',
                }}
              >
                {tag}
              </span>
            ))}
          </motion.div>

          <motion.div variants={itemVariants} className="flex flex-wrap gap-5 pt-4">
            <a
              href="#projects"
              className="px-8 py-3.5 rounded-full font-bold shadow-lg transition-all hover:scale-105 active:scale-95"
              style={{
                backgroundColor: accentColor,
                color: 'var(--base)',
              }}
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="px-8 py-3.5 rounded-full font-medium transition-all hover:scale-105 active:scale-95"
              style={{
                backgroundColor: 'transparent',
                color: 'var(--text)',
                border: '2px solid var(--surface2)',
              }}
            >
              Let's Talk
            </a>
          </motion.div>
        </div>

        {/* RIGHT */}
        <motion.div
          variants={terminalVariants}
          // Changed `hidden lg:flex` to `hidden md:flex` to ensure it is visible on tablets and up
          className="hidden md:flex lg:col-span-5 justify-end relative"
        >
          <div
            className="absolute inset-0 blur-3xl opacity-20 pointer-events-none rounded-full"
            style={{ background: accentColor, transform: 'scale(0.8)' }}
          />
          <Terminal
            autoCommand={autoFetch ? 'fetch' : undefined}
          />
        </motion.div>
      </motion.div>
    </section>
  )
}
