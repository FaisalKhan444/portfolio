import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { Variants } from 'framer-motion'
import { useTheme } from '../context/ThemeContext'
import ProjectCard from './ui/ProjectCard'
import { PROJECTS } from '../data/projects'

export default function Projects() {
  const { accent } = useTheme()
  const accentColor = `var(--${accent})`
  
  const [activeIndex, setActiveIndex] = useState(0)
  const [direction, setDirection] = useState(0)

  // Handle Carousel Navigation
  const paginate = (newDirection: number) => {
    setDirection(newDirection)
    setActiveIndex((prevIndex) => {
      const newIndex = prevIndex + newDirection
      if (newIndex < 0) return PROJECTS.length - 1
      if (newIndex >= PROJECTS.length) return 0
      return newIndex
    })
  }

  // AUTOMATIC CAROUSEL TICKER (Autoplay)
  // This transitions slides every 5 seconds independently without hijacking scroll inputs
  useEffect(() => {
    const interval = setInterval(() => {
      paginate(1)
    }, 5000) // Change 5000 to adjust slide duration in milliseconds

    return () => clearInterval(interval)
  }, [activeIndex]) // Reset interval whenever activeIndex changes (e.g., on manual clicks)

  // Animation variants for the whole section appearing on scroll
  const sectionVariants: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' as const, staggerChildren: 0.2 }
    }
  }

  // Animation variants for the sliding cards
  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0,
      filter: 'blur(8px)',
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      filter: 'blur(0px)',
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 100 : -100,
      opacity: 0,
      filter: 'blur(8px)',
    })
  }

  return (
    <motion.section
      id="projects"
      className="relative w-full min-h-screen flex items-center justify-center overflow-x-hidden py-24"
      style={{ backgroundColor: 'var(--base)' }}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={sectionVariants}
    >
      {/* ── BACKGROUND AMBIENCE ── */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <motion.div
          className="absolute -top-[10%] -left-[10%] w-[50vw] h-[50vw] rounded-full opacity-20 mix-blend-screen"
          style={{ backgroundColor: accentColor, filter: 'blur(120px)' }}
          animate={{ x: [0, 50, 0], y: [0, 30, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute top-[40%] right-[0%] w-[40vw] h-[40vw] rounded-full opacity-10 mix-blend-screen"
          style={{ backgroundColor: 'var(--text)', filter: 'blur(100px)' }}
          animate={{ x: [0, -40, 0], y: [0, -50, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(to right, var(--surface0) 1px, transparent 1px), linear-gradient(to bottom, var(--surface0) 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
            maskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black 20%, transparent 100%)',
            WebkitMaskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black 20%, transparent 100%)',
            opacity: 0.4,
          }}
        />
      </div>

      {/* ── MAIN CONTAINER ── */}
      <div className="w-full max-w-[1300px] px-6 md:px-16 relative z-10">
        <div className="flex flex-col lg:flex-row-reverse gap-12 lg:gap-20 items-center lg:items-start">
          
          {/* RIGHT COLUMN: Titles & Details */}
          <motion.div variants={sectionVariants} className="w-full lg:w-[400px] flex-shrink-0 flex flex-col gap-10">
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-[var(--subtext1)] font-mono text-xs tracking-[0.2em] uppercase">
                <span className="w-8 h-px bg-[var(--subtext1)] opacity-50" />
                Selected Works
              </div>

              <h2 className="text-5xl md:text-6xl font-black tracking-tighter text-[var(--text)] leading-tight">
                Featured <br />
                Projects<span style={{ color: accentColor }}>.</span>
              </h2>
              
              <p className="text-[var(--subtext0)] text-lg mt-4 max-w-sm">
                A short collection of recent projects that show AI, systems, and product work.
              </p>
            </div>
            
            <a
              href="https://github.com/your-github-handle"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 font-mono text-sm uppercase tracking-wider transition-colors hover:text-[var(--text)] text-[var(--subtext0)] mt-4 lg:mt-0"
            >
              <span style={{ color: accentColor }}>→</span> More projects on GitHub
            </a>
          </motion.div>

          {/* LEFT COLUMN: Interactive Carousel Display Workspace */}
          <motion.div 
            variants={sectionVariants} 
            className="flex-1 w-full lg:min-h-[650px] flex flex-col items-center justify-between relative px-2 py-8"
          >
            
            {/* Carousel Frame Row */}
            <div className="relative w-full flex items-center justify-center my-auto">
              
              {/* Left Side Overlay Navigation Button */}
              <button 
                onClick={() => paginate(-1)}
                className="absolute left-1 md:-left-6 z-20 w-12 h-12 rounded-full border border-[var(--surface1)] bg-[var(--base)]/90 backdrop-blur-md flex items-center justify-center text-[var(--text)] hover:bg-[var(--surface0)] transition-all hover:scale-105 active:scale-95 group shadow-lg"
                aria-label="Previous Project"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
              </button>

              {/* Slider Clip Track */}
              <div className="w-full px-10 md:px-14 overflow-hidden">
                <AnimatePresence initial={false} custom={direction} mode="wait">
                  <motion.div
                    key={activeIndex}
                    custom={direction}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    className="w-full"
                    // Drag configurations completely removed to eliminate vertical scroll-trapping issues
                  >
                    <ProjectCard
                      image={PROJECTS[activeIndex].image}
                      link={PROJECTS[activeIndex].live}
                      title={PROJECTS[activeIndex].title}
                      description={PROJECTS[activeIndex].description}
                      githubLink={PROJECTS[activeIndex].github}
                      tags={PROJECTS[activeIndex].tags}
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Right Side Overlay Navigation Button */}
              <button 
                onClick={() => paginate(1)}
                className="absolute right-1 md:-right-6 z-20 w-12 h-12 rounded-full border border-[var(--surface1)] bg-[var(--base)]/90 backdrop-blur-md flex items-center justify-center text-[var(--text)] hover:bg-[var(--surface0)] transition-all hover:scale-105 active:scale-95 group shadow-lg"
                aria-label="Next Project"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>

            {/* Pagination Controls Wrapper */}
            <div className="flex flex-col items-center gap-6 w-full mt-6">
              <div className="flex items-center gap-2">
                {PROJECTS.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setDirection(idx > activeIndex ? 1 : -1)
                      setActiveIndex(idx)
                    }}
                    className="h-2 rounded-full transition-all duration-300"
                    style={{
                      width: activeIndex === idx ? '32px' : '8px',
                      backgroundColor: activeIndex === idx ? accentColor : 'var(--surface1)'
                    }}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  )
}
