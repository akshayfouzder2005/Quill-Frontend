/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'bg-base':  '#080807',
                'bg-1':     '#0f0f0d',
                'bg-2':     '#171714',
                'bg-3':     '#1f1f1b',
                'border-subtle':  '#1e1e1a',
                'border-default': '#272721',
                'border-strong':  '#383830',
                'text-primary':   '#f0eee8',
                'text-secondary': '#a8a69e',
                'text-tertiary':  '#5a5850',
                'gold':        '#C8A96E',
                'gold-light':  '#E8D5A3',
                'gold-dim':    '#8A6F3A',
                'danger':  '#e07070',
                'warning': '#e8b86d',
                'presence-rose':   '#f472b6',
                'presence-orange': '#fb923c',
                'presence-sky':    '#7dd3fc',
                'presence-gold':   '#fbbf24',
                'presence-sand':   '#d4a574',
                'presence-coral':  '#ff8b70',
            },
            fontFamily: {
                serif: ['"DM Serif Display"', 'Georgia', 'serif'],
                sans:  ['"Inter"', 'system-ui', 'sans-serif'],
                mono:  ['"DM Mono"', 'monospace'],
                tech:  ['"JetBrains Mono"', 'monospace'],
            },
            borderRadius: {
                'sm':  '4px',
                'md':  '6px',
                'lg':  '7px',
                'xl':  '10px',
                '2xl': '12px',
            },
            animation: {
                'blink':    'blink 1s step-end infinite',
                'fade-in':  'fadeIn 0.2s ease-out',
                'slide-in': 'slideIn 0.3s ease-out',
            },
            keyframes: {
                blink: {
                    '0%, 100%': { opacity: '1' },
                    '50%':      { opacity: '0' },
                },
                fadeIn: {
                    from: { opacity: '0', transform: 'translateY(6px)' },
                    to:   { opacity: '1', transform: 'translateY(0)' },
                },
                slideIn: {
                    from: { opacity: '0', transform: 'translateX(20px)' },
                    to:   { opacity: '1', transform: 'translateX(0)' },
                },
            },
        },
    },
    plugins: [
        require('@tailwindcss/typography'),
    ],
}