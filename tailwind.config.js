/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        blanc: '#FFFFFF',
        or: '#C9A66B',
        'or-fonce': '#B08F52',
        noir: '#1C1B1A',
        texte: '#3D3D3D',
        sable: '#F2EDE7',
      },
      fontFamily: {
        titre: ['Marcellus', 'serif'],
        corps: ['Inter', 'sans-serif'],
      },
      maxWidth: {
        contenu: '1200px',
      },
      letterSpacing: {
        titre: '0.02em',
      },
    },
  },
  plugins: [],
}

