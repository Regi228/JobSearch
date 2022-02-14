module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        blue: '#216BB2',
        cyan: '#30BFD4',
        green: '#5CCC6E',
        gray: '#C4C4C4'

      },
      backgroundImage: {
        'tulsa-3': "url('./assets/images/tulsa-3.png')",
        'explore-tulsa': "url('./assets/images/explore-tulsa.png')",
      },
      spacing: {
        '52%': '52%',
        '59%': '59%',
        '22': '5.5rem',
        '44': '11rem',
        '116': '29rem',
        '188': '47rem',
        '210': '52.5rem',
        '230': '57.5rem',
        '240': '60rem',
        '320': '80rem',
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
      'roboto': ['Roboto', 'Helvetica', 'Arial', 'sans-serif'],
      'spaceGrotesk': ['Space Grotesk', 'Helvetica', 'Arial', 'sans-serif']
    }
  },
  plugins: [],
}
