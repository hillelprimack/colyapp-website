/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: ["class"],
    content: [
        "./src/**/*.{js,jsx,ts,tsx}",
        "./public/index.html"
    ],
    theme: {
        extend: {
            fontFamily: {
                display: ['Fredoka', 'system-ui', 'sans-serif'],
                editorial: ['Fraunces', 'Georgia', 'serif'],
                sticker: ['"Bagel Fat One"', 'Fredoka', 'system-ui', 'sans-serif'],
                sans: ['Nunito', 'system-ui', 'sans-serif'],
            },
            borderRadius: {
                lg: 'var(--radius)',
                md: 'calc(var(--radius) - 2px)',
                sm: 'calc(var(--radius) - 4px)'
            },
            colors: {
                background: 'hsl(var(--background))',
                foreground: 'hsl(var(--foreground))',
                card: {
                    DEFAULT: 'hsl(var(--card))',
                    foreground: 'hsl(var(--card-foreground))'
                },
                popover: {
                    DEFAULT: 'hsl(var(--popover))',
                    foreground: 'hsl(var(--popover-foreground))'
                },
                primary: {
                    DEFAULT: 'hsl(var(--primary))',
                    foreground: 'hsl(var(--primary-foreground))'
                },
                secondary: {
                    DEFAULT: 'hsl(var(--secondary))',
                    foreground: 'hsl(var(--secondary-foreground))'
                },
                muted: {
                    DEFAULT: 'hsl(var(--muted))',
                    foreground: 'hsl(var(--muted-foreground))'
                },
                accent: {
                    DEFAULT: 'hsl(var(--accent))',
                    foreground: 'hsl(var(--accent-foreground))'
                },
                destructive: {
                    DEFAULT: 'hsl(var(--destructive))',
                    foreground: 'hsl(var(--destructive-foreground))'
                },
                border: 'hsl(var(--border))',
                input: 'hsl(var(--input))',
                ring: 'hsl(var(--ring))',
                chart: {
                    '1': 'hsl(var(--chart-1))',
                    '2': 'hsl(var(--chart-2))',
                    '3': 'hsl(var(--chart-3))',
                    '4': 'hsl(var(--chart-4))',
                    '5': 'hsl(var(--chart-5))'
                },
                // Coly brand palette — matching reference design
                coly: {
                    bg: '#FAF6EE',
                    cream: '#FAF6EE',
                    cream2: '#F3EEE2',
                    sand: '#F3EEE2',
                    surface: '#FFFFFF',
                    'surface-alt': '#F3EEE2',
                    green: '#6FB089',
                    'green-deep': '#4F8E6A',
                    'green-soft': '#E1EFE6',
                    'green-mint': '#D6E8DC',
                    yellow: '#F4C95D',
                    'yellow-soft': '#FBE9B8',
                    'yellow-deep': '#F4A23C',
                    coral: '#F4A28C',
                    'coral-soft': '#FDE2D7',
                    'coral-deep': '#E07B5F',
                    ink: '#2F3A2C',
                    'ink-soft': '#7A8576',
                    dark: '#1F1B1A',
                    'dark-text': '#F0E8DC',
                },
            },
            keyframes: {
                'accordion-down': { from: { height: '0' }, to: { height: 'var(--radix-accordion-content-height)' } },
                'accordion-up': { from: { height: 'var(--radix-accordion-content-height)' }, to: { height: '0' } },
                'bob': {
                    '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
                    '50%': { transform: 'translateY(-14px) rotate(-2deg)' },
                },
                'wiggle': {
                    '0%, 100%': { transform: 'rotate(0deg)' },
                    '25%': { transform: 'rotate(-6deg)' },
                    '75%': { transform: 'rotate(6deg)' },
                },
                'float-slow': {
                    '0%, 100%': { transform: 'translate(0, 0) rotate(0deg)' },
                    '33%': { transform: 'translate(8px, -10px) rotate(3deg)' },
                    '66%': { transform: 'translate(-8px, -6px) rotate(-3deg)' },
                },
                'spin-slow': {
                    '0%': { transform: 'rotate(0deg)' },
                    '100%': { transform: 'rotate(360deg)' },
                },
                'sticker-pop': {
                    '0%': { transform: 'scale(0.6) rotate(-8deg)', opacity: '0' },
                    '60%': { transform: 'scale(1.08) rotate(2deg)', opacity: '1' },
                    '100%': { transform: 'scale(1) rotate(-3deg)', opacity: '1' },
                },
                'confetti-fall': {
                    '0%': { transform: 'translateY(-20px) rotate(0deg)', opacity: '1' },
                    '100%': { transform: 'translateY(140px) rotate(540deg)', opacity: '0' },
                },
                'sparkle': {
                    '0%, 100%': { transform: 'scale(1) rotate(0deg)', opacity: '0.9' },
                    '50%': { transform: 'scale(1.25) rotate(15deg)', opacity: '1' },
                },
                'fade-in-up': {
                    '0%': { opacity: '0', transform: 'translateY(24px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                'pulse-soft': {
                    '0%, 100%': { transform: 'scale(1)', opacity: '0.6' },
                    '50%': { transform: 'scale(1.08)', opacity: '0.8' },
                },
            },
            animation: {
                'accordion-down': 'accordion-down 0.2s ease-out',
                'accordion-up': 'accordion-up 0.2s ease-out',
                'bob': 'bob 4s ease-in-out infinite',
                'wiggle': 'wiggle 0.6s ease-in-out',
                'float-slow': 'float-slow 9s ease-in-out infinite',
                'spin-slow': 'spin-slow 22s linear infinite',
                'sticker-pop': 'sticker-pop 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) both',
                'confetti-fall': 'confetti-fall 1.6s ease-out forwards',
                'sparkle': 'sparkle 2.5s ease-in-out infinite',
                'fade-in-up': 'fade-in-up 0.7s ease-out both',
                'pulse-soft': 'pulse-soft 3s ease-in-out infinite',
            },
        }
    },
    plugins: [require("tailwindcss-animate")],
};
