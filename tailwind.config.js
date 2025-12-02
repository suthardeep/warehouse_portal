/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}" , 
        "./node_modules/demaze-ui-lib/**/*.{js,ts,jsx,tsx}",

  ],
  theme: {
    extend: {
      keyframes: {
        slideIn: {
          "0%": { transform: "translateY(100%)" },
          "100%": { transform: "translateY(-100%)" },
        },
        wiggle: {
          "0%, 100%": { transform: "rotate(-3deg)" },
          "50%": { transform: "rotate(3deg)" },
        },
        shimmer: {
          "0%": {
            backgroundPosition: "-200% 0",
            transform: "translateX(-100%)",
          },
          "100%": {
            backgroundPosition: "200% 0",
            transform: "translateX(100%)",
          },
        },
      },
      colors: {
        "a-primary": "#794DFF",
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [
    function ({ addUtilities }) {
      addUtilities({
        ".no-scrollbar": {
          /* IE and Edge */
          "-ms-overflow-style": "none !important",
          /* Firefox */
          "scrollbar-width": "none !important",
          /* Safari and Chrome */
          "&::-webkit-scrollbar": {
            display: "none !important",
          },
        },
      });
    },
  ],
  safelist: [
    "hover:bg-primary-500/90", 
     'border-base-content/40',
  'text-base-content/40',
  
  'bg-base-1',
  'bg-base-2',
  'hover:bg-base-2',
  'bg-primary/10',
  'bg-neutral/20',
  'bg-neutral/10' ,
   {
    pattern: /(bg|hover:bg|text|border)-(primary|secondary)-(50|100|200|300|400|500|600|700|800|900)(\/[0-9]{2})?/,
  }
  ],
};
