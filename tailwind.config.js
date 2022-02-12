module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'blue': '#216BB2'
      },
      backgroundImage: {
        'tulsa-3': "url('./assets/images/tulsa-3.png')"
      },
      backgroundColor: {
        'blue': '#216BB2'
      },
      height: {
        '115': '57.5rem'
      },
      width: {
        '240': '60rem',
        '400': '100rem',
        '420': '105rem',
      },
      spacing: {
        '52%': '52%',
        '59%': '59%'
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
