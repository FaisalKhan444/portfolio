import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useCallback, useEffect, useRef, useState } from 'react';
import { createCommands, parseInput } from './terminalCommands';
import { useTheme as useThemeContext } from '../../context/ThemeContext';
const Prompt = ({ cmd = '' }) => (_jsxs("span", { className: "font-mono text-[var(--accent)]", children: [_jsx("span", { className: "text-[var(--subtext1)]", children: "faisal" }), _jsx("span", { className: "text-[var(--overlay1)]", children: "@" }), _jsx("span", { className: "text-[var(--accent)]", children: "kali" }), _jsx("span", { className: "text-[var(--overlay1)]", children: " \u276F" }), cmd && _jsxs("span", { className: "text-[var(--text)]", children: [" ", cmd] })] }));
export const Terminal = ({ className, autoCommand }) => {
    const { theme, setTheme, accent } = useThemeContext();
    const commands = createCommands(setTheme, theme);
    // Start with a clean slate to prevent duplicate commands
    const [lines, setLines] = useState([]);
    const [input, setInput] = useState('');
    const [history, setHistory] = useState([]);
    const [, setHistIndex] = useState(null);
    const [hasAutoRun, setHasAutoRun] = useState(false);
    const inputRef = useRef(null);
    const containerRef = useRef(null);
    // Ensure fresh focus AFTER mount
    useEffect(() => {
        const t = setTimeout(() => {
            inputRef.current?.focus();
        }, 50);
        return () => clearTimeout(t);
    }, []);
    const runCommand = useCallback(async (raw) => {
        const { name, args } = parseInput(raw);
        if (!name)
            return;
        // --- Zero Network Fetch Intercept ---
        if (name === 'fetch') {
            const fetchOutput = `0~~   0~~                0~~    
0~~  0~~                 0~~   0~~
0~~ 0~~        0~~ 0~~   0~~    
0~ 0~~       0~~   0~~   0~~   0~~
0~~  0~~    0~~    0     0~~   0~~
0~~   0~~   0~~    0~~   0~~   0~~
0~~     0~~   0~~~ 0~~~  0~~   0~~

┌──────────────────────────────────┐
│ faisal@kali                      │
├──────────────────────────────────┤
│ theme    → mocha                 │
│ os       → Kali Linux            │
│ wm       → i3                    │
│ editor   → nvim                  │
│ term     → kitty                 │
│ uptime   → ∞                     │
└──────────────────────────────────┘`;
            setLines([{ type: 'out', value: fetchOutput }]);
            return;
        }
        const handler = commands[name];
        if (!handler) {
            setLines((l) => [
                ...l,
                { type: 'cmd', value: raw },
                { type: 'out', value: `command not found: ${name}` },
            ]);
            return;
        }
        const res = await handler(args);
        if (!res)
            return;
        if (Array.isArray(res)) {
            // Handle clear command
            if (res[0] === '__clear__') {
                setLines([]);
                return;
            }
            // Handle navigation to sections
            if (res[0].startsWith('__SCROLL_TO__')) {
                const targetId = res[0].replace('__SCROLL_TO__', '');
                document.querySelector(targetId)?.scrollIntoView({ behavior: 'smooth' });
                setLines((l) => [
                    ...l,
                    { type: 'cmd', value: raw },
                    { type: 'out', value: `navigating to ${targetId}...` },
                ]);
                return;
            }
            // Handle email link
            if (res[0].startsWith('__MAILTO__')) {
                const mailUrl = res[0].replace('__MAILTO__', '');
                window.location.href = mailUrl;
                setLines((l) => [
                    ...l,
                    { type: 'cmd', value: raw },
                    { type: 'out', value: `opening default mail client...` },
                ]);
                return;
            }
        }
        // Standard output rendering
        const outputLines = Array.isArray(res)
            ? res.map((r) => {
                if (typeof r === 'string' && r.startsWith('__LINK__')) {
                    return { type: 'out', value: `link    → ${r.replace('__LINK__', '')}` };
                }
                return { type: 'out', value: r };
            })
            : [];
        setLines((l) => [
            ...l,
            { type: 'cmd', value: raw },
            ...outputLines,
        ]);
    }, [commands, theme] // Added theme as dependency for accurate fetch outputs
    );
    // Single unified startup sequence
    useEffect(() => {
        if (hasAutoRun)
            return;
        const t = setTimeout(() => {
            setHasAutoRun(true);
            const cmdToRun = autoCommand || 'fetch'; // Default to fetch
            setHistory((h) => [...h, cmdToRun]);
            runCommand(cmdToRun);
        }, 600);
        return () => clearTimeout(t);
    }, [autoCommand, hasAutoRun, runCommand]);
    // Scroll handler
    useEffect(() => {
        containerRef.current?.scrollTo({
            top: containerRef.current.scrollHeight,
            behavior: 'smooth',
        });
    }, [lines]);
    const onSubmit = (e) => {
        e?.preventDefault();
        if (!input.trim())
            return setInput('');
        setHistory((h) => [...h, input]);
        setHistIndex(null);
        runCommand(input);
        setInput('');
    };
    const onKeyDown = (e) => {
        if (e.key === 'ArrowUp') {
            e.preventDefault();
            setHistIndex((i) => {
                const next = i === null ? history.length - 1 : Math.max(0, i - 1);
                setInput(history[next] ?? '');
                return next;
            });
        }
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            setHistIndex((i) => {
                if (i === null)
                    return null;
                const next = Math.min(history.length - 1, i + 1);
                setInput(history[next] ?? '');
                return next;
            });
        }
    };
    const Prompt = ({ cmd = '' }) => (_jsxs("span", { className: "font-mono text-[var(--accent)]", children: [_jsx("span", { className: "text-[var(--subtext1)]", children: "faisal" }), _jsx("span", { className: "text-[var(--overlay1)]", children: "@" }), _jsx("span", { className: "text-[var(--accent)]", children: "kali" }), _jsx("span", { className: "text-[var(--overlay1)]", children: " \u276F" }), cmd && _jsxs("span", { className: "text-[var(--text)]", children: [" ", cmd] })] }));
    return (_jsxs("div", { className: `rounded-xl overflow-hidden border backdrop-blur-md shadow-lg ${className ?? ''}`, style: {
            width: '100%',
            maxWidth: '600px',
            height: '360px',
            background: 'color-mix(in srgb, var(--mantle) 60%, transparent)',
            boxShadow: `0 10px 30px color-mix(in srgb, var(--${accent}) 20%, transparent)`,
            display: 'flex',
            flexDirection: 'column',
        }, children: [_jsx("div", { className: "px-4 py-3 border-b", children: _jsxs("div", { className: "flex items-center gap-2", children: [_jsx("span", { className: "w-3 h-3 rounded-full bg-[var(--red)]" }), _jsx("span", { className: "w-3 h-3 rounded-full bg-[var(--yellow)]" }), _jsx("span", { className: "w-3 h-3 rounded-full bg-[var(--green)]" }), _jsx("div", { className: "ml-3 text-sm font-mono text-[var(--subtext1)]", children: "faisal@kali" })] }) }), _jsx("div", { ref: containerRef, className: "p-4 flex-1 overflow-y-auto text-sm font-mono", children: lines.map((l, i) => (_jsx("div", { className: "mb-1", children: l.type === 'cmd' ? (_jsx(Prompt, { cmd: l.value })) : (_jsx("div", { className: "whitespace-pre text-[var(--text)]", children: Array.isArray(l.value) ? l.value.join('\n') : l.value })) }, i))) }), _jsx("form", { onSubmit: onSubmit, className: "px-4 py-3 border-t", children: _jsxs("div", { className: "flex items-center gap-2 font-mono text-sm", children: [_jsx(Prompt, {}), _jsx("input", { ref: inputRef, value: input, onChange: (e) => setInput(e.target.value), onKeyDown: onKeyDown, className: "flex-1 bg-transparent outline-none text-[var(--text)]", placeholder: "type command or help" })] }) })] }));
};
export default Terminal;
