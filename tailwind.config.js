/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{html,js,svelte,ts}'],
  theme: {
    extend: {
      colors: {
        primary: '#8B4513', // saddle-brown - 전통적인 갈색
        secondary: '#F5F5DC', // beige - 크림색
        accent: '#D2691E', // chocolate - 따뜻한 주황갈색
        traditional: {
          brown: '#8B4513',
          cream: '#F5F5DC',
          beige: '#F7E7CE',
          gold: '#DAA520',
          darkbrown: '#654321'
        }
      },
      fontFamily: {
        'sans': ['Noto Sans KR', 'Inter', 'system-ui', 'sans-serif'],
        'serif': ['Noto Serif KR', 'serif']
      }
    },
  },
  plugins: [],
}