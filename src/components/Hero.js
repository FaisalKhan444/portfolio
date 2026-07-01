import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect } from 'react';
import { motion, useSpring, useMotionTemplate } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import Terminal from './ui/Terminal';
const TECH_TAGS = [
    'LangGraph',
    'LangChain',
    'FastAPI',
    'PyTorch',
    'n8n',
    'Computer Vision',
];
const containerVariants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: { staggerChildren: 0.1, delayChildren: 0.3 },
    },
};
const itemVariants = {
    hidden: { opacity: 0, y: 20, filter: 'blur(10px)' },
    show: {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
};
const letterVariants = {
    hidden: { opacity: 0, y: 15, filter: 'blur(8px)' },
    show: {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
};
const terminalVariants = {
    hidden: { opacity: 0, y: 35, scale: 0.97 },
    show: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: {
            type: 'spring',
            stiffness: 70,
            damping: 18,
            mass: 1.2,
        },
    },
};
export default function Hero({ autoFetch }) {
    const { accent } = useTheme();
    const accentColor = `var(--${accent})`;
    const mouseX = useSpring(50, { stiffness: 40, damping: 25 });
    const mouseY = useSpring(50, { stiffness: 40, damping: 25 });
    useEffect(() => {
        const handle = (e) => {
            mouseX.set((e.clientX / window.innerWidth) * 100);
            mouseY.set((e.clientY / window.innerHeight) * 100);
        };
        window.addEventListener('mousemove', handle);
        return () => window.removeEventListener('mousemove', handle);
    }, [mouseX, mouseY]);
    // Two-part name so each word can carry its own theme color
    const NAME_PARTS = [
        { text: 'Faisal', color: 'var(--text)' },
        { text: 'Khan', color: accentColor },
    ];
    return (_jsxs("section", { className: "relative w-full max-w-full min-h-screen flex items-center justify-center overflow-hidden pt-28 pb-16 isolate", children: [_jsx("div", { className: "absolute inset-0 pointer-events-none", style: {
                    backgroundImage: 'radial-gradient(circle, var(--surface1) 1.5px, transparent 1.5px)',
                    backgroundSize: '36px 36px',
                    opacity: 0.4,
                } }), _jsxs(motion.div, { variants: containerVariants, initial: "hidden", animate: "show", className: "relative z-10 w-full max-w-7xl px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 items-center gap-16", children: [_jsxs("div", { className: "lg:col-span-7 space-y-10", children: [_jsxs("div", { className: "space-y-4", children: [_jsx(motion.h1, { variants: itemVariants, initial: "show", animate: "show", className: "text-[clamp(3.5rem,7vw,7rem)] font-semibold tracking-tight leading-[0.9]", children: NAME_PARTS.map((part, pi) => (_jsxs("span", { style: { color: part.color }, children: [pi > 0 && '\u00A0', part.text.split('').map((c, i) => (_jsx(motion.span, { variants: letterVariants, className: "inline-block", children: c === ' ' ? '\u00A0' : c }, `${pi}-${i}`)))] }, pi))) }), _jsxs(motion.h2, { variants: itemVariants, className: "text-2xl md:text-3xl font-medium", children: [_jsx("span", { style: { color: 'var(--subtext1)' }, children: "Building " }), _jsx("span", { style: { color: accentColor, fontWeight: 800 }, children: "intelligent AI systems" })] })] }), _jsx(motion.p, { variants: itemVariants, className: "text-lg max-w-lg leading-relaxed", style: { color: 'var(--subtext0)' }, children: "I build multi-agent automation and data workflows that keep complex systems moving." }), _jsx(motion.div, { variants: itemVariants, className: "flex flex-wrap gap-3", children: TECH_TAGS.map((tag, i) => (_jsx("span", { className: "px-4 py-1.5 rounded-full text-sm font-medium transition-transform hover:-translate-y-0.5", style: {
                                        backgroundColor: 'var(--mantle)',
                                        color: 'var(--text)',
                                        border: '1px solid var(--surface1)',
                                        boxShadow: '0 2px 10px rgba(0,0,0,0.02)',
                                    }, children: tag }, i))) }), _jsxs(motion.div, { variants: itemVariants, className: "flex flex-wrap gap-5 pt-4", children: [_jsx("a", { href: "#projects", className: "px-8 py-3.5 rounded-full font-bold shadow-lg transition-all hover:scale-105 active:scale-95", style: {
                                            backgroundColor: accentColor,
                                            color: 'var(--base)',
                                        }, children: "View Projects" }), _jsx("a", { href: "#contact", className: "px-8 py-3.5 rounded-full font-medium transition-all hover:scale-105 active:scale-95", style: {
                                            backgroundColor: 'transparent',
                                            color: 'var(--text)',
                                            border: '2px solid var(--surface2)',
                                        }, children: "Let's Talk" })] })] }), _jsxs(motion.div, { variants: terminalVariants, 
                        // Changed `hidden lg:flex` to `hidden md:flex` to ensure it is visible on tablets and up
                        className: "hidden md:flex lg:col-span-5 justify-end relative", children: [_jsx("div", { className: "absolute inset-0 blur-3xl opacity-20 pointer-events-none rounded-full", style: { background: accentColor, transform: 'scale(0.8)' } }), _jsx(Terminal, { autoCommand: autoFetch ? 'fetch' : undefined })] })] })] }));
}