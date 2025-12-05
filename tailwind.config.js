/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{html,js,svelte,ts}'],
	theme: {
		extend: {
			colors: {
				brand: {
					primary: '#d22f27', // vervang met exacte rood van de oude site
					secondary: '#f5a623', // vervang met exacte accentkleur
					dark: '#0f0f0f',
					light: '#f9f7f4'
				}
			},
			fontFamily: {
				display: ['"Space Grotesk"', 'Inter', 'sans-serif'],
				body: ['Inter', 'system-ui', 'sans-serif']
			}
		}
	},
	plugins: []
};
