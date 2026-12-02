/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {backgroundImage: {
      'home-bg': "url('https://ik.imagekit.io/psltlu4ds/Webzspot/Webzspot/Image%20Assets/Background%20Lines.svg?updatedAt=1720950010929')",
      'bg-85': 'linear-gradient(to bottom, white 0%, white 15%, #263238 15%, #263238 100%)',
      'bg-60': 'linear-gradient(to bottom, white 0%, white 40%, #263238 40%, #263238 100%)',
    },},

  },
  plugins: [],
}