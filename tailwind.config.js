/** @type {import('tailwindcss').Config} */
export default {
	content: ['./dist/**/*.{html,js}'],
	theme: {
		extend: {
			fontFamily: {
				sans: ['Manrope', 'sans-serif'],
			},
			fontSize: {
				'6xl': ['4.5rem', '5.625rem'], // 72px / 90px
				'5xl': ['3.75rem', '4.5rem'], // 60px / 72px
				'4xl': ['3rem', '4rem'], // 48x / 64px
				'3xl': ['2.25rem', '2.75rem'], // 36px / 44px
				'2xl': ['1.5rem', '2rem'], // 24px / 32px
				xl: ['1.25rem', '1.875rem'], // 20px / 30px
				lg: ['1.125rem', '1.75rem'], // 18px / 28px
				l: ['0.938', '1.5rem'], // 15px / 24px (есть в Tailwind)
				base: ['1rem', '1.5rem'], // 16px / 24px (есть в Tailwind)
				sm: ['0.875rem', '1.25rem'], // 14px / 20px (есть в Tailwind)
				smx: ['0.8125rem', '1.125rem'], // 13px / 18px (новый)
				xs: ['0.75rem', '1rem'], // 12px / 16px (новый)
			},
			colors: {
				primary: '#030303',
				shaft: '#242323',
				dove: '#6B6B6B',
				chalice: '#B1B1B1',
				mercury: '#E5E5E5',
				alabaster: '#F7F7F7',
				cinnabar: '#E23B38',
				chablis: '#FFF0EF',
				flamingo: '#F4631C',
				sunshade: '#FF9626',
				texas: '#FFAC51',
				macaroni: '#FFC17B',
				flesh: '#FFD4A8',
				serenade: '#FFF4E8',
				salad: '#479950',
				frost: '#E9F8E1',
				supernova: '#FCCE00',
				tainoi: '#FFD154',
				salomie: '#FFDF88',
				honey: '#FFE8A9',
				varden: '#FFF7E2',
				overlay: 'rgba(3, 3, 3, 0.20)',
			},
			boxShadow: {
				small: '0px 2px 6px 0px rgba(100, 105, 115, 0.08)',
				middle: '0px 2px 6px 0px rgba(100, 105, 115, 0.20)',
			},
		},
	},
	plugins: [],
};
