module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      boxShadow: {
        "resultCardShadow": "0px .4rem .4rem rgba(0, 0, 0, 0.25)",
      },
      colors: {
        cyan: '#30BFD4',
        blue: '#216BB2',
        darkBlue: '#001B3C',
        green: '#5CCC6E',
        smokeGray: '#EDEDED',
        lightGray: '#C4C4C4',
        gray: '#919191',
        medGray: '#7F7F7F',
        slateGray: '#3c3c4b',
        darkGray: '#292938',
        charcoalGray: '#333332'
      },
      backgroundImage: {
        'tulsa-3': "url('./assets/images/tulsa-3.png')",
        'explore-tulsa': "url('./assets/images/explore-tulsa.png')",
      },
      spacing: {
        '10%': '10%',
        '40%': '40%',
        '44%': '44%',
        '55%': '55%',
        '57%': '57%',
        '59%': '59%',
        '80%': '80%',
        '14': '3.5rem',
        '15': '3.75rem',
        '19': '4.75rem',
        '22': '5.5rem',
        '30': '7.5rem',
        '44': '11rem',
        '45': '11.25rem',
        '50': '12.5rem',
        '54': '13rem',
        '62': '15.5rem',
        '66': '16.5rem',
        '76': '19rem',
        '100': '25rem',
        '105': '26.25rem',
        '110': '27.5rem',
        '116': '29rem',
        '120': '30rem',
        '140': '35rem',
        '160': '40rem',
        '180': '45rem',
        '188': '47rem',
        '210': '52.5rem',
        '216': '54rem',
        '230': '57.5rem',
        '240': '60rem',
        '315': '78.75rem',
        '320': '80rem',
        '340': '85rem',
        '346': '86.5rem',
        '400': '100rem',
        '420': '105rem',
        '660': '165rem'
      }
    },
    fontSize: {
      sm: '1.2rem',
      base: '1.4rem',
      md: '1.8rem',
      ml: '2rem',
      lg: '2.2rem',
      xl: '2.4rem',
      '2xl': '3.6rem',
      '3xl': '5.6rem'
    },
    fontFamily: {
      'roboto': ['Roboto', 'Helvetica', 'Arial', 'sans-serif'],
      'spaceGrotesk': ['Space Grotesk', 'Helvetica', 'Arial', 'sans-serif']
    },     
    screens: {
      '2xs': '400px',
      'xs': '480px',
      'sm': '640px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1280px',
    }
  },
  plugins: [],
}
