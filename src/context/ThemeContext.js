import { jsx as _jsx } from "react/jsx-runtime";
// src/context/ThemeContext.tsx
import { createContext, useContext, useEffect, useState } from 'react';
const ThemeContext = createContext(undefined);
export const ThemeProvider = ({ children }) => {
    const [theme, setThemeState] = useState(() => {
        if (typeof window !== 'undefined') {
            const saved = localStorage.getItem('theme');
            if (saved === 'latte' || saved === 'mocha')
                return saved;
        }
        return 'mocha';
    });
    const [accent, setAccentState] = useState(() => {
        if (typeof window !== 'undefined') {
            const saved = localStorage.getItem('accent');
            if (saved)
                return saved;
        }
        return 'blue';
    });
    const setTheme = (newTheme) => {
        setThemeState(newTheme);
        localStorage.setItem('theme', newTheme);
    };
    const setAccent = (newAccent) => {
        setAccentState(newAccent);
        localStorage.setItem('accent', newAccent);
    };
    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
        document.documentElement.setAttribute('data-accent', accent);
    }, [theme, accent]);
    return (_jsx(ThemeContext.Provider, { value: { theme, accent, setTheme, setAccent }, children: children }));
};
export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (context === undefined) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
};
