module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        blue: '#216BB2',
        cyan: '#30BFD4'
      },
      backgroundImage: {
        'tulsa-3': "url('./assets/images/tulsa-3.png')"
      },
      spacing: {
        '52%': '52%',
        '59%': '59%',
        '44': '11rem',
        '115': '57.5rem',
        '188': '47rem',
        '240': '60rem',
        '346': '86.5rem',
        '400': '100rem',
        '420': '105rem',
        '660': '165rem'
      }
    },
    fontSize: {
      xl: '2.4rem',
      '2xl': '3.6rem',
      '3xl': '5.6rem'
    },
    fontFamily: {
      'spaceGrotesk': ['Space Grotesk', 'Helvetica', 'Arial', 'sans-serif']
    }
  },
  plugins: [],
}
