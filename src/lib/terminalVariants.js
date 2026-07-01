// Shared animation variants — used by Terminal.tsx and any future terminal-like widgets
export const terminalVariants = {
    hidden: {
        opacity: 0,
        y: -50,
        scale: 0.93,
        rotateX: 6,
        filter: 'blur(8px)',
    },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        rotateX: 0,
        filter: 'blur(0px)',
        transition: {
            type: 'spring',
            stiffness: 55,
            damping: 13,
            mass: 1.1,
            delay: 0.35,
        },
    },
};
export const childVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.25, ease: [0.16, 1, 0.3, 1] },
    },
};
