import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
const containerVariants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: { staggerChildren: 0.15, delayChildren: 0.1 },
    },
};
const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    show: {
        opacity: 1,
        y: 0,
        transition: { type: 'spring', stiffness: 40, damping: 20 },
    },
};
export default function Contact() {
    const { accent } = useTheme();
    const accentColor = `var(--${accent})`;
    const contactLinks = [
        {
            name: "Email",
            handle: "faisaldev24@gmail.com",
            url: "mailto:faisaldev24@gmail.com",
            icon: (_jsxs("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round", children: [_jsx("path", { d: "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" }), _jsx("polyline", { points: "22,6 12,13 2,6" })] }))
        },
        {
            name: "LinkedIn",
            handle: "Faisal Khan",
            url: "https://www.linkedin.com/in/faisal-khan-5875572a0",
            icon: (_jsxs("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round", children: [_jsx("path", { d: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" }), _jsx("rect", { x: "2", y: "9", width: "4", height: "12" }), _jsx("circle", { cx: "4", cy: "4", r: "2" })] }))
        },
        {
            name: "GitHub",
            handle: "FaisalKhan444",
            url: "https://github.com/FaisalKhan444",
            icon: (_jsx("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round", children: _jsx("path", { d: "M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" }) }))
        }
    ];
    return (_jsx(motion.section, { id: "contact", initial: "hidden", whileInView: "show", viewport: { once: false, amount: 0.3 }, className: "relative w-full py-32 flex items-center justify-center overflow-hidden", style: { backgroundColor: 'var(--base)' }, children: _jsxs(motion.div, { variants: containerVariants, className: "w-full max-w-[1100px] px-6 md:px-12 flex flex-col lg:flex-row gap-16 lg:gap-24 relative z-10", children: [_jsxs("div", { className: "lg:w-[450px] flex-shrink-0 flex flex-col items-start gap-6", children: [_jsxs(motion.div, { variants: itemVariants, className: "flex items-center gap-4 text-[var(--subtext0)] text-sm tracking-widest uppercase font-medium", children: [_jsx("span", { className: "w-12 h-px bg-[var(--subtext0)] opacity-50" }), "Connect"] }), _jsxs(motion.h2, { variants: itemVariants, className: "text-5xl md:text-7xl font-bold tracking-tight text-[var(--text)] leading-[1.1]", children: ["Let's work ", _jsx("br", {}), " together", _jsx("span", { style: { color: accentColor }, children: "." })] }), _jsx(motion.div, { variants: itemVariants, className: "mt-2 space-y-6", children: _jsx("p", { className: "text-lg md:text-xl leading-relaxed text-[var(--subtext1)] font-light", children: "I enjoy building things and solving hard problems. Want to collaborate or start a project? Let's connect." }) })] }), _jsx(motion.div, { variants: containerVariants, className: "flex-1 flex flex-col justify-center w-full", children: contactLinks.map((link) => (_jsxs(motion.a, { href: link.url, target: "_blank", rel: "noopener noreferrer", variants: itemVariants, whileHover: { x: 10, transition: { duration: 0.2 } }, className: "group relative flex items-center justify-between py-8 border-b border-[var(--surface0)] last:border-none w-full", children: [_jsxs("div", { className: "flex items-center gap-6", children: [_jsx("div", { className: "w-14 h-14 flex items-center justify-center rounded-full bg-[var(--surface0)] text-[var(--text)] transition-all duration-300 group-hover:scale-110 shadow-sm", style: {
                                            '--hover-bg': accentColor,
                                        }, onMouseEnter: (e) => {
                                            e.currentTarget.style.backgroundColor = 'var(--hover-bg)';
                                            e.currentTarget.style.color = 'var(--crust)';
                                        }, onMouseLeave: (e) => {
                                            e.currentTarget.style.backgroundColor = 'var(--surface0)';
                                            e.currentTarget.style.color = 'var(--text)';
                                        }, children: link.icon }), _jsxs("div", { className: "flex flex-col", children: [_jsx("span", { className: "text-2xl font-semibold text-[var(--text)] group-hover:text-[var(--text)] transition-colors", children: link.name }), _jsx("span", { className: "text-sm text-[var(--subtext0)] mt-1 font-light", children: link.handle })] })] }), _jsx("svg", { xmlns: "http://www.w3.org/2000/svg", className: "w-8 h-8 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300", style: { color: accentColor }, fill: "none", viewBox: "0 0 24 24", stroke: "currentColor", strokeWidth: 1.5, children: _jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M17 8l4 4m0 0l-4 4m4-4H3" }) })] }, link.name))) })] }) }));
}
