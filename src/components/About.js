import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
const containerVariants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: { staggerChildren: 0.2, delayChildren: 0.1 },
    },
};
const itemVariants = {
    hidden: { opacity: 0, y: 45, filter: 'blur(6px)' },
    show: {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        transition: { type: 'spring', stiffness: 40, damping: 15, mass: 1 },
    },
};
// Controls the fade out of the background text as elements appear
const tickerContainerVariants = {
    hidden: { opacity: 0.4 }, // Darker and highly readable initially
    show: {
        opacity: 0.035, // Fades out to your original subtle state
        transition: { duration: 1.8, ease: 'easeInOut' }, // Smooth crossfade timing
    },
};
const tickerLeft = {
    animate: {
        x: [0, -1000],
        transition: { x: { repeat: Infinity, repeatType: 'loop', duration: 25, ease: 'linear' } },
    },
};
const tickerRight = {
    animate: {
        x: [-1000, 0],
        transition: { x: { repeat: Infinity, repeatType: 'loop', duration: 25, ease: 'linear' } },
    },
};
export default function About() {
    const { accent } = useTheme();
    const accentColor = `var(--${accent})`;
    return (_jsxs(motion.section, { id: "whoami", initial: "hidden", whileInView: "show", viewport: { once: true, margin: '-100px' }, className: "relative w-full py-24 flex items-center justify-center overflow-hidden", style: { backgroundColor: 'var(--crust)' }, children: [_jsxs(motion.div, { variants: tickerContainerVariants, className: "absolute inset-0 select-none pointer-events-none flex flex-col justify-center gap-8 font-mono font-black tracking-tighter text-[var(--text)] uppercase text-[6vw] leading-none whitespace-nowrap", style: { transform: 'rotate(-12deg) scale(1.2)' }, children: [_jsxs(motion.div, { variants: tickerLeft, animate: "animate", className: "flex gap-20 w-[200%]", children: [_jsx("span", { children: "Let's Automate Let's Automate Let's Automate Let's Automate Let's Automate" }), _jsx("span", { children: "Let's Automate Let's Automate Let's Automate Let's Automate Let's Automate" })] }), _jsxs(motion.div, { variants: tickerRight, animate: "animate", className: "flex gap-20 w-[200%]", children: [_jsx("span", { children: "Let's Automate Let's Automate Let's Automate Let's Automate Let's Automate" }), _jsx("span", { children: "Let's Automate Let's Automate Let's Automate Let's Automate Let's Automate" })] })] }), _jsxs(motion.div, { variants: containerVariants, className: "w-full max-w-[1300px] px-6 md:px-16 flex flex-col lg:flex-row gap-12 relative z-10", children: [_jsxs("div", { className: "lg:w-[250px] flex-shrink-0 flex flex-col items-start gap-3", children: [_jsxs(motion.div, { variants: itemVariants, className: "flex items-center gap-3 text-[var(--subtext1)] font-mono text-[10px] tracking-[0.22em] uppercase", children: ["Who I Am", _jsx("span", { className: "w-6 h-px bg-[var(--subtext1)] opacity-40" })] }), _jsxs(motion.h2, { variants: itemVariants, className: "text-5xl md:text-6xl font-black tracking-tighter text-[var(--text)]", children: ["About", _jsx("span", { style: { color: accentColor }, children: "." })] })] }), _jsxs("div", { className: "flex-1 space-y-8", children: [_jsxs(motion.div, { variants: itemVariants, className: "text-sm md:text-base leading-relaxed font-light text-[var(--subtext1)] space-y-4", children: [_jsxs("p", { children: ["I'm an AI engineering student at", ' ', _jsx("span", { className: "font-normal text-[var(--text)]", children: "ITU Lahore" }), " (2023 - 2027), with focus on AI automations and Deep Learning."] }), _jsx("p", { children: "I build AI automations and multi-gent pipelines that solve real problems." })] }), _jsxs(motion.div, { variants: itemVariants, className: "space-y-6", children: [_jsx("h3", { className: "text-[10px] font-semibold tracking-widest uppercase opacity-40 text-[var(--text)] font-mono", children: "Highlights" }), _jsxs("div", { className: "space-y-6", children: [_jsxs("div", { className: "space-y-1 cursor-default", children: [_jsx("h4", { className: "text-lg font-medium tracking-tight", style: { color: accentColor }, children: "Bachelor's in Artificial Intelligence" }), _jsx("p", { className: "text-xs text-[var(--subtext0)] font-light", children: "Information Technology University | 2023 - 2027" }), _jsx("p", { className: "text-sm text-[var(--subtext1)] font-light pt-1", children: "Focsed on full-stack intelligent systems, automated agent flows and training custom models." })] }), _jsx(motion.div, { whileHover: { y: -2 }, transition: { type: 'spring', stiffness: 100, damping: 15 }, children: _jsxs("div", { className: "flex flex-col sm:flex-row gap-5 items-center bg-[var(--mantle)] p-4 rounded-xl border transition-all duration-500 shadow-sm", style: { borderColor: 'var(--surface1)' }, onMouseEnter: (e) => {
                                                        e.currentTarget.style.borderColor = accentColor;
                                                        e.currentTarget.style.boxShadow = `0 4px 20px -5px ${accentColor}25`;
                                                    }, onMouseLeave: (e) => {
                                                        e.currentTarget.style.borderColor = 'var(--surface1)';
                                                        e.currentTarget.style.boxShadow = 'none';
                                                    }, children: [_jsxs("div", { className: "space-y-1.5 flex-1 w-full", children: [_jsxs("div", { className: "flex items-center gap-2", children: [_jsx("span", { className: "text-[9px] font-mono tracking-wider uppercase px-1.5 py-0.5 rounded border border-[var(--surface0)] bg-[var(--base)]", style: { color: accentColor }, children: "Course by" }), _jsx("p", { className: "text-xs font-mono text-[var(--subtext0)]", children: "Vanderbilt University" })] }), _jsx("h5", { className: "text-base font-medium text-[var(--text)] leading-tight", children: "AI Agents and Agentic AI with Python & Generative AI" }), _jsx("p", { className: "text-xs text-[var(--subtext1)] font-light leading-normal", children: "A hands-on Vanderbilt course on Python AI agents, tools, and agentic system design for real automation." }), _jsx("div", { className: "pt-1", children: _jsx("a", { href: "https://www.coursera.org/account/accomplishments/verify/HRM7CH675ISL", target: "_blank", rel: "noopener noreferrer", className: "inline-flex items-center gap-1 text-xs font-mono transition-opacity hover:opacity-80", style: { color: accentColor, borderBottom: `1px dashed ${accentColor}` }, children: "Verify Credential \u2197" }) })] }), _jsx(motion.div, { whileHover: { scale: 1.05 }, className: "w-28 sm:w-32 shrink-0 aspect-[4/3] rounded border border-[var(--surface2)] shadow-sm overflow-hidden bg-[var(--base)]", children: _jsx("img", { src: "certificate.png", alt: "Agentic AI Certification", className: "w-full h-full object-cover opacity-90" }) })] }) })] })] })] })] })] }));
}
