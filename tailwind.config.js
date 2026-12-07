// Brand colours sampled from the Yours Wealth logo.
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: { deep: '#4A14E8', violet: '#9B7BFF', lilac: '#A9A8FB', mist: '#F3F1FF', navy: '#141B3F' },
      },
      fontFamily: { display: ['Outfit', 'sans-serif'], body: ['"DM Sans"', 'sans-serif'] },
    },
  },
  plugins: [],
}
