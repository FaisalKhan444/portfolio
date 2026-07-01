import { useRef, useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Loader from './components/Loader'
import About from './components/About'
import Projects from './components/Projects'
import Contact from './components/Contact'
import { useCursorTrail, useCanvasTrail } from './hooks/useCanvasTrail'
import { useCursorTheme } from './hooks/useCursorTheme'

function App() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const pointsRef = useCursorTrail(120) 
  const [appReady, setAppReady] = useState(false)
  const themeCursor = useCursorTheme()

  useCanvasTrail(canvasRef, pointsRef)

  // 1. Define your color palette and cursor styles here
  const appStyle = {
    // Custom cursor - theme-aware, tilted kali.svg
    cursor: themeCursor,
    minHeight: '100vh',
    
    // Theme Palette CSS variables (Kali Linux palette)
    '--kali-cyan': '#00A3E0',
    '--kali-dark': '#0b1220',
    '--kali-light': '#f4f4f4',
    '--logo-color': '#00A3E0', // The targeted palette color for your logo
  } as React.CSSProperties;

  return (
    <div style={appStyle} className="app-wrapper">
      <canvas
        ref={canvasRef}
        style={{
          position: 'fixed',
          inset: 0,
          width: '100vw',
          height: '100vh',
          pointerEvents: 'none',
          zIndex: 9999,
        }}
      />
      {!appReady && <Loader onFinish={() => setAppReady(true)} />}
      
      {/* 2. Pass the palette down via prop or rely on the CSS variable */}
      <Navbar logoColor="var(--logo-color)" />
      
      <Hero autoFetch={appReady} />
      <About />
      <Projects />
      <Contact />
    </div>
  )
}

export default App
