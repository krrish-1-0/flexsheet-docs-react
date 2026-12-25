/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      colors: {
        fs: {
          canvas: 'var(--fs-canvas)',
          chrome: 'var(--fs-chrome)',
          surface: 'var(--fs-surface)',
          elevated: 'var(--fs-elevated)',
          border: 'var(--fs-border)',
          'border-strong': 'var(--fs-border-strong)',
          ink: 'var(--fs-ink)',
          muted: 'var(--fs-muted)',
          subtle: 'var(--fs-subtle)',
          accent: 'var(--fs-accent)',
          'accent-hover': 'var(--fs-accent-hover)',
          'accent-soft': 'var(--fs-accent-soft)',
        },
      },
    },
  },
  plugins: [],
};
