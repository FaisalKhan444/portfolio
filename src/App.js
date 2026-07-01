import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useRef, useState } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Loader from './components/Loader';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';
import { useCursorTrail, useCanvasTrail } from './hooks/useCanvasTrail';
import { useCursorTheme } from './hooks/useCursorTheme';
function App() {
    const canvasRef = useRef(null);
    const pointsRef = useCursorTrail(120);
    const [appReady, setAppReady] = useState(false);
    const themeCursor = useCursorTheme();
    useCanvasTrail(canvasRef, pointsRef);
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
    };
    return (_jsxs("div", { style: appStyle, className: "app-wrapper", children: [_jsx("canvas", { ref: canvasRef, style: {
                    position: 'fixed',
                    inset: 0,
                    width: '100vw',
                    height: '100vh',
                    pointerEvents: 'none',
                    zIndex: 9999,
                } }), !appReady && _jsx(Loader, { onFinish: () => setAppReady(true) }), _jsx(Navbar, { logoColor: "var(--logo-color)" }), _jsx(Hero, { autoFetch: appReady }), _jsx(About, {}), _jsx(Projects, {}), _jsx(Contact, {})] }));
}
export default App;
