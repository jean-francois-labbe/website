const defaultTheme = require('tailwindcss/defaultTheme')
const colors = require('tailwindcss/colors')

module.exports = {
  content: [
    "src/**/*.html",
    "src/**/*.liquid",
    "src/**/*.md",
  ],
  theme: {
    extend: {
      colors: {
        gray: colors.neutral,
        red: {
          '400': '#E0393E',
          '500': '#E0393E',
          '600': '#C9282D',
        },
      },
      fontFamily: {
        sans: defaultTheme.fontFamily.sans,
      },
      listStyleType: {
        square: 'circle',
      },
      screens: {
        'print': {'raw': 'print'},
      },
      typography: (theme) => ({
        DEFAULT: {
          css: {
            'pre code::before': {
              content: 'none',
            },
            'pre code::after': {
              content: 'none',
            },
          },
        },
      }),
    },
  },
  variants: {},
  plugins: [
    require('@tailwindcss/typography'),
  ],
};
