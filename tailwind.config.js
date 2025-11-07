/** @type {import('tailwindcss').Config} */
// module.exports = {

//   content: [
//     "./src/**/*.{js,ts,jsx,tsx}", // ✅ if you’re using /src folder
//     "./app/**/*.{js,ts,jsx,tsx}", // ✅ if using Next.js App Router
//     "./pages/**/*.{js,ts,jsx,tsx}", // ✅ if using Pages Router
//     "./components/**/*.{js,ts,jsx,tsx}", // ✅ scan all components
//     "./utilities/**/*.{js,ts,jsx,tsx}",
//   ],
//   theme: {
//     extend: {
//       colors: {
//         primary: "#49BBBD",
//         secondary: "#7FCDCF",
//         accent: "#00CBB8",
//         text: "#696984",
//       },
//       fontFamily: {
//         heading: ["var(--font-poppins)", "sans-serif"],
//         body: ["var(--font-nunito)", "var(--font-roboto)", "sans-serif"],
//       },
//       container: {
//         center: true,
//         padding: {
//           "2xl": "9rem",
//         },
//         screens: {
//           "2xl": "1676px", // from your Figma width
//         },
//       },
//     },
//   },
//   plugins: [],
// };




module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}", // ✅ if you’re using /src folder
    "./app/**/*.{js,ts,jsx,tsx}", // ✅ if using Next.js App Router
    "./pages/**/*.{js,ts,jsx,tsx}", // ✅ if using Pages Router
    "./components/**/*.{js,ts,jsx,tsx}", // ✅ scan all components
    "./utilities/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#49BBBD",
        secondary: "#7FCDCF",
        accent: "#00CBB8",
        text: "#696984",
      },
      fontFamily: {
        heading: ["var(--font-poppins)", "sans-serif"],
        body: ["var(--font-nunito)", "var(--font-roboto)", "sans-serif"],
      },
      container: {
  center: false, // disables margin-left/right: auto
  padding: {
    DEFAULT: '1rem', // or whatever fits your layout
    sm: '1rem',
    md: '2rem',
    lg: '3rem',
    xl: '8rem',
    '2xl': '9rem',
  },
  screens: {
    '2xl': '1676px', // custom width
  },
},
    },
  },
  plugins: [],
};