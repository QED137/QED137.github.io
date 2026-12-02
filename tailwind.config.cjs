module.exports = {
  content: [
    './*.html',
    './about/**/*.html',
    './blogs/**/*.html',
    './projects/**/*.html',
    './scripts/**/*.js',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#ecfdf5',
          100: '#d1fae5',
          400: '#34c79f',
          500: '#29a587',
          600: '#1f8a72',
          700: '#176b59',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        soft: '0 10px 30px rgba(2,6,23,0.08)',
        lift: '0 18px 44px rgba(2,6,23,0.14)',
      },
    },
  },
  plugins: [],
};
