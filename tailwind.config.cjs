module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f0fdf8',
          100: '#dcf7ec',
          DEFAULT: '#00d1b2'
        },
        accent: '#06b6d4',
        cta: '#10b981',
        danger: '#ef4444'
      }
    }
  },
  plugins: []
}
