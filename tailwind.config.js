/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/app/**/*.{ts,tsx,js,jsx}',
    './src/components/**/*.{ts,tsx,js,jsx}',
    './src/**/*.{ts,tsx,js,jsx}',
    './public/**/*.svg',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0f172a', // deep slate for headings
        accent: '#7c3aed', // violet accent (approx)
      },
    },
  },
  plugins: [],
};
