import React from 'react'
import { motion } from 'framer-motion'
import type { Variants } from 'framer-motion'
import { useTheme } from '../context/ThemeContext'

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.1 },
  },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 45, filter: 'blur(6px)' },
  show: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { type: 'spring' as const, stiffness: 40, damping: 15, mass: 1 },
  },
}

// Controls the fade out of the background text as elements appear
const tickerContainerVariants: Variants = {
  hidden: { opacity: 0.4 }, // Darker and highly readable initially
  show: {
    opacity: 0.035, // Fades out to your original subtle state
    transition: { duration: 1.8, ease: 'easeInOut' as const }, // Smooth crossfade timing
  },
}

const tickerLeft: Variants = {
  animate: {
    x: [0, -1000],
    transition: { x: { repeat: Infinity, repeatType: 'loop' as const, duration: 25, ease: 'linear' as const } },
  },
}
const tickerRight: Variants = {
  animate: {
    x: [-1000, 0],
    transition: { x: { repeat: Infinity, repeatType: 'loop' as const, duration: 25, ease: 'linear' as const } },
  },
}

export default function About() {
  const { accent } = useTheme()
  const accentColor = `var(--${accent})`

  return (
    <motion.section
      id="whoami"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-100px' }}
      className="relative w-full py-24 flex items-center justify-center overflow-hidden"
      style={{ backgroundColor: 'var(--crust)' }}
    >
      {/* Diagonal background ticker */}
      <motion.div
        variants={tickerContainerVariants}
        className="absolute inset-0 select-none pointer-events-none flex flex-col justify-center gap-8 font-mono font-black tracking-tighter text-[var(--text)] uppercase text-[6vw] leading-none whitespace-nowrap"
        style={{ transform: 'rotate(-12deg) scale(1.2)' }}
      >
        <motion.div variants={tickerLeft} animate="animate" className="flex gap-20 w-[200%]">
          <span>Let's Automate Let's Automate Let's Automate Let's Automate Let's Automate</span>
          <span>Let's Automate Let's Automate Let's Automate Let's Automate Let's Automate</span>
        </motion.div>
        <motion.div variants={tickerRight} animate="animate" className="flex gap-20 w-[200%]">
          <span>Let's Automate Let's Automate Let's Automate Let's Automate Let's Automate</span>
          <span>Let's Automate Let's Automate Let's Automate Let's Automate Let's Automate</span>
        </motion.div>
      </motion.div>

      <motion.div
        variants={containerVariants}
        className="w-full max-w-[1300px] px-6 md:px-16 flex flex-col lg:flex-row gap-12 relative z-10"
      >
        {/* LEFT: Title block */}
        <div className="lg:w-[250px] flex-shrink-0 flex flex-col items-start gap-3">
          <motion.div
            variants={itemVariants}
            className="flex items-center gap-3 text-[var(--subtext1)] font-mono text-[10px] tracking-[0.22em] uppercase"
          >
            Who I Am
            <span className="w-6 h-px bg-[var(--subtext1)] opacity-40" />
          </motion.div>

          <motion.h2
            variants={itemVariants}
            className="text-5xl md:text-6xl font-black tracking-tighter text-[var(--text)]"
          >
            About<span style={{ color: accentColor }}>.</span>
          </motion.h2>
        </div>

        {/* RIGHT: Content (About text paragraphs & milestones) */}
        <div className="flex-1 space-y-8">
          {/* Main Description */}
          <motion.div
            variants={itemVariants}
            className="text-sm md:text-base leading-relaxed font-light text-[var(--subtext1)] space-y-4"
          >
            <p>
              I'm an AI engineering student at{' '}
              <span className="font-normal text-[var(--text)]">ITU Lahore</span> (2023 - 2027),
              with focus on AI automations and Deep Learning.
            </p>
            <p>
              I build AI automations and multi-gent pipelines that solve real problems.
            </p>
          </motion.div>

          {/* Credentials */}
          <motion.div variants={itemVariants} className="space-y-6">
            <h3 className="text-[10px] font-semibold tracking-widest uppercase opacity-40 text-[var(--text)] font-mono">
              Highlights
            </h3>

            <div className="space-y-6">
              {/* Education */}
              <div className="space-y-1 cursor-default">
                <h4 className="text-lg font-medium tracking-tight" style={{ color: accentColor }}>
                  Bachelor's in Artificial Intelligence
                </h4>
                <p className="text-xs text-[var(--subtext0)] font-light">
                  Information Technology University | 2023 - 2027
                </p>
                <p className="text-sm text-[var(--subtext1)] font-light pt-1">
                  Focsed on full-stack intelligent systems, automated agent flows and training custom models.
                </p>
              </div>

              {/* Certification Card */}
              <motion.div
                whileHover={{ y: -2 }}
                transition={{ type: 'spring', stiffness: 100, damping: 15 }}
              >
                <div
                  className="flex flex-col sm:flex-row gap-5 items-center bg-[var(--mantle)] p-4 rounded-xl border transition-all duration-500 shadow-sm"
                  style={{ borderColor: 'var(--surface1)' }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = accentColor
                    e.currentTarget.style.boxShadow = `0 4px 20px -5px ${accentColor}25`
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'var(--surface1)'
                    e.currentTarget.style.boxShadow = 'none'
                  }}
                >
                  <div className="space-y-1.5 flex-1 w-full">
                    <div className="flex items-center gap-2">
                      <span
                        className="text-[9px] font-mono tracking-wider uppercase px-1.5 py-0.5 rounded border border-[var(--surface0)] bg-[var(--base)]"
                        style={{ color: accentColor }}
                      >
                        Course by
                      </span>
                      <p className="text-xs font-mono text-[var(--subtext0)]">Vanderbilt University</p>
                    </div>
                    <h5 className="text-base font-medium text-[var(--text)] leading-tight">
                      AI Agents and Agentic AI with Python &amp; Generative AI
                    </h5>
                    <p className="text-xs text-[var(--subtext1)] font-light leading-normal">
                      A hands-on Vanderbilt course on Python AI agents, tools, and agentic system
                      design for real automation.
                    </p>
                    <div className="pt-1">
                      <a
                        href="https://www.coursera.org/account/accomplishments/verify/HRM7CH675ISL"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-mono transition-opacity hover:opacity-80"
                        style={{ color: accentColor, borderBottom: `1px dashed ${accentColor}` }}
                      >
                        Verify Credential ↗
                      </a>
                    </div>
                  </div>

                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="w-28 sm:w-32 shrink-0 aspect-[4/3] rounded border border-[var(--surface2)] shadow-sm overflow-hidden bg-[var(--base)]"
                  >
                    <img
                      src="certificate.png"
                      alt="Agentic AI Certification"
                      className="w-full h-full object-cover opacity-90"
                    />
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </motion.section>
  )
}
