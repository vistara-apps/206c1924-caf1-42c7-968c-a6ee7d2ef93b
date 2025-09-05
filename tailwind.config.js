/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(210, 15%, 98%)',
        accent: 'hsl(30, 95%, 50%)',
        primary: 'hsl(210, 95%, 45%)',
        surface: 'hsl(0, 0%, 100%)',
        'text-primary': 'hsl(210, 15%, 15%)',
        'text-secondary': 'hsl(210, 15%, 45%)',
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
        'xl': '24px',
      },
      spacing: {
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '28px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(210, 15%, 20%, 0.1)',
        'modal': '0 12px 32px hsla(210, 15%, 20%, 0.16)',
      },
      animation: {
        'pulse-red': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
}
