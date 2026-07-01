import React, { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import type { Variants } from 'framer-motion'
import { useTheme } from '../../context/ThemeContext' // Adjust path as needed

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30, filter: 'blur(8px)' },
  show: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { type: 'spring' as const, stiffness: 40, damping: 12 },
  },
}

export default function ProjectCard({ image, link, title, description, githubLink, tags = [] }) {
  const { accent } = useTheme()
  const accentColor = `var(--${accent})`
  
  // State and Ref for the hover spotlight effect
  const divRef = useRef(null)
  const [position, setPosition] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e) => {
    if (!divRef.current) return
    const rect = divRef.current.getBoundingClientRect()
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top })
  }

  return (
    <motion.div
      ref={divRef}
      variants={itemVariants}
      whileHover={{ y: -6 }}
      onMouseMove={handleMouseMove}
      transition={{ type: 'spring', stiffness: 100, damping: 20 }}
      style={{
        '--card-accent': accentColor,
        '--hover-glow': `color-mix(in srgb, ${accentColor} 20%, transparent)`,
        '--spotlight-color': `color-mix(in srgb, ${accentColor} 10%, transparent)`
      } as React.CSSProperties}
      className="group relative flex flex-col rounded-2xl overflow-hidden z-10 transition-shadow duration-500 hover:shadow-[0_8px_40px_-12px_var(--hover-glow)] border border-[var(--surface1)] hover:border-[var(--card-accent)] bg-gradient-to-b from-[var(--mantle)] to-[var(--crust)]"
    >
      {/* 1. Dynamic Mouse Spotlight Overlay */}
      <div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 z-20"
        style={{
          background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, var(--spotlight-color), transparent 40%)`,
        }}
      />

      {/* 2. Tactile Noise Texture */}
      <div 
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.025] mix-blend-overlay"
        style={{ 
          backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' 
        }} 
      />

      {/* Image Container */}
      {image && (
        <a 
          href={image}  /* CHANGE: Opens the image source */
          target="_blank" /* CHANGE: Forces new tab */
          rel="noopener noreferrer"
          title="Open full image"
          className="relative h-52 w-full overflow-hidden block bg-[var(--base)] z-10 cursor-zoom-in" /* Added cursor hint */
        >
          {/* Inner shadow/vignette for depth */}
          <div className="absolute inset-0 shadow-[inset_0px_0px_20px_rgba(0,0,0,0.5)] z-20 pointer-events-none" />
          
          {/* Multiply overlay that fades on hover */}
          <div className="absolute inset-0 bg-[var(--crust)] opacity-40 group-hover:opacity-0 transition-opacity duration-700 z-10 mix-blend-multiply" />
          
          <motion.img 
            src={image} 
            alt={title || 'Project preview'}
            /* CHANGE: Removed blur-[2px] and group-hover:blur-0. Kept other transitions */
            className="w-full h-full object-cover grayscale-[40%] group-hover:grayscale-0 transition-all duration-700 ease-out group-hover:scale-110 origin-center"
          />
        </a>
      )}

      {/* Content Container */}
      <div className="p-6 flex flex-col flex-1 gap-4 relative z-10 backdrop-blur-sm border-t border-[var(--surface0)]">
        
        {/* Header: Title & Github */}
        {(title || githubLink) && (
          <div className="flex justify-between items-start gap-4">
            {title && (
              /* This link still goes to the project deployment */
              <a 
                href={link || '#'} 
                target={link ? "_blank" : "_self"} 
                rel="noopener noreferrer" 
                className="group/title"
              >
                <h4 className="text-xl font-semibold text-[var(--text)] tracking-tight leading-tight bg-clip-text transition-all duration-300 group-hover/title:text-[var(--card-accent)]">
                  {title}
                </h4>
              </a>
            )}
            
            {githubLink && (
              <a 
                href={githubLink} 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2 -mr-2 -mt-2 rounded-full text-[var(--subtext0)] hover:text-[var(--card-accent)] hover:bg-[var(--surface0)] transition-all shrink-0"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3-.3 6-1.5 6-6.5a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 5 3 6.2 6 6.5a4.8 4.8 0 0 0-1 3.2v4"></path>
                </svg>
              </a>
            )}
          </div>
        )}
        
        {/* Description */}
        {description && (
          <p className="text-sm text-[var(--subtext1)] font-normal leading-relaxed flex-1 line-clamp-3">
            {description}
          </p>
        )}

        {/* Tags with Glassmorphism */}
        {tags?.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-1">
            {tags.map((tag, index) => (
              <span 
                key={index} 
                className="text-[11px] font-medium tracking-wide px-2.5 py-1 rounded-md bg-[var(--surface0)]/50 backdrop-blur-md text-[var(--text)] border border-[var(--surface1)] shadow-sm transition-colors group-hover:border-[var(--surface2)]"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
        
        {/* Deployment Link / Footer */}
        {link && (
          <div className="pt-4 mt-auto border-t border-[var(--surface0)]/50">
            <a 
              href={link} 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase transition-all hover:opacity-80 group/link text-[var(--card-accent)]"
            >
              <span>View Live Project</span>
              <span className="transform transition-transform duration-300 group-hover/link:translate-x-1 group-hover/link:-translate-y-1">↗</span>
            </a>
          </div>
        )}
      </div>
    </motion.div>
  )
}
