import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
const DURATION = 0.5;
const Loader = ({ onFinish }) => {
    const [loading, setLoading] = useState(true);
    const [ready, setReady] = useState(false);
    useEffect(() => {
        const t1 = setTimeout(() => setReady(true), DURATION * 500);
        const t2 = setTimeout(() => setLoading(false), DURATION * 1000);
        return () => { clearTimeout(t1); clearTimeout(t2); };
    }, []);
    return (_jsx(AnimatePresence, { mode: "wait", onExitComplete: () => onFinish?.(), children: loading && (_jsxs(motion.div, { className: "fixed inset-0 z-[999] overflow-hidden", exit: { y: '-100%', transition: { duration: DURATION, ease: [0.87, 0, 0.13, 1] } }, style: { background: 'var(--base)' }, children: [_jsx(motion.div, { className: "absolute bottom-0 left-0 w-full h-[3px]", style: { background: 'linear-gradient(90deg, var(--mauve), var(--blue), var(--mauve))' }, initial: { scaleX: 0, opacity: 0 }, animate: ready ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }, exit: { scaleX: 0, transition: { duration: DURATION, ease: [0.87, 0, 0.13, 1] } }, transition: { duration: 0.4, ease: [0.25, 1, 0.5, 1] } }), _jsxs(motion.div, { className: "absolute inset-0 flex flex-col items-center justify-center gap-3", exit: { y: '-100%', opacity: 0, transition: { duration: DURATION, ease: [0.87, 0, 0.13, 1] } }, children: [_jsxs(motion.h1, { className: "text-7xl md:text-8xl font-semibold tracking-tight", style: { color: 'var(--text)' }, initial: { y: 20, opacity: 0 }, animate: ready ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }, transition: { duration: 0.4, ease: [0.25, 1, 0.5, 1] }, children: [_jsx("span", { style: { color: 'var(--subtext1)' }, children: "dev." }), _jsx("span", { style: { color: 'var(--blue)' }, children: "faisal" })] }), _jsx(motion.p, { className: "text-sm tracking-[0.25em] uppercase font-medium", style: { color: 'var(--overlay1)' }, initial: { y: 10, opacity: 0 }, animate: ready ? { y: 0, opacity: 1 } : { y: 10, opacity: 0 }, transition: { duration: 0.4, delay: 0.08, ease: [0.25, 1, 0.5, 1] }, children: "loading portfolio" })] })] }, "loader")) }));
};
export default Loader;
