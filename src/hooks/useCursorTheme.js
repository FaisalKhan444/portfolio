import { useMemo } from 'react';
import { useTheme } from '../context/ThemeContext';
// Catppuccin color palettes updated to match index.css custom pink/purple light mode
const COLORS = {
    latte: {
        rosewater: '#dc8a78',
        flamingo: '#dd7878',
        pink: '#ea76cb',
        mauve: '#8839ef',
        red: '#d20f39',
        maroon: '#e64553',
        peach: '#fe640b',
        yellow: '#df8e1d',
        green: '#40a02b',
        // The pinkish overrides from your index.css:
        teal: '#d966a5', // Soft berry pink
        sky: '#e082c0', // Bright pastel pink
        sapphire: '#c966ba', // Medium magenta
        blue: '#b545a6', // Deep rich magenta/purple
        lavender: '#a752bc', // Amethyst purple
    },
    mocha: {
        rosewater: '#f5e0dc',
        flamingo: '#f2cdcd',
        pink: '#f5c2e7',
        mauve: '#cba6f7',
        red: '#f38ba8',
        maroon: '#eba0ac',
        peach: '#fab387',
        yellow: '#f9e2af',
        green: '#a6e3a1',
        teal: '#94e2d5',
        sky: '#89dceb',
        sapphire: '#74c7ec',
        blue: '#89b4fa',
        lavender: '#b4befe',
    },
};
export const useCursorTheme = () => {
    const { theme, accent } = useTheme();
    const cursorUrl = useMemo(() => {
        // Falls back to the newly updated pink/purple '--blue' if the accent color is missing
        const color = COLORS[theme]?.[accent] || COLORS[theme]?.blue || '#b545a6';
        // Create tilted and tinted kali.svg as data URL
        const svgString = `<svg version="1.1" xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 512 512"><g transform="rotate(-15 256 256)"><path d="M186.5749664,162.1522217c18.1462555,15.3119202,47.4286499,31.2741089,72.8443756,41.2323303c-21.8627777-15.8652802-43.6183624-33.7482147-65.3347321-57.154892c18.0764465-38.5456619,39.6597595-91.7860489,61.9125214-146.1313171c36.2790833,92.6975708,103.8991699,232.2012177,194.4854431,397.7175293c-24.6089478-13.5125732-46.9073181-21.2070618-69.9294128-27.1514282c7.6297302,4.355011,25.6652222,14.1963806,37.2369995,22.1072998c18.2805481,12.4972839,35.1973572,26.1633911,51.106781,39.2492065C483.0965576,458.1317749,497.471283,484.7801514,512,511.9016418c-72.2558289-41.8372192-142.4728088-75.7279663-200-86.1953125c18.8333435-104.471344-54.8805847-166.1076355-96.760025-99.6094055c-16.1255188,25.6020813-20.4871674,67.7855835-12.8402405,99.1325684C129.6666718,439.2349854,58.5026627,478.4394836,0,511.9016418C68.1430206,388.4253845,137.0383453,263.2532959,186.5749664,162.1522217z" fill="${color}" /></g></svg>`;
        const encoded = btoa(svgString);
        return `url('data:image/svg+xml;base64,${encoded}') 4 12, auto`;
    }, [theme, accent]);
    return cursorUrl;
};
