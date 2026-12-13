/** @type {import('tailwindcss').Config} */
module.exports = {
	content: [
		'./pages/**/*.{js,ts,jsx,tsx}',
		'./components/**/*.{js,ts,jsx,tsx}',
	],
	darkMode: 'class',
	theme: {
		extend: {
			colors: {
				paper: 'rgb(var(--paper) / <alpha-value>)',
				ink: 'rgb(var(--ink) / <alpha-value>)',
				muted: 'rgb(var(--muted) / <alpha-value>)',
				line: 'rgb(var(--line) / <alpha-value>)',
				accent: 'rgb(var(--accent) / <alpha-value>)',
				chip: 'rgb(var(--chip) / <alpha-value>)',
			},
			fontFamily: {
				serif: ['var(--font-serif)', 'Georgia', 'serif'],
				sans: ['var(--font-sans)', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
				mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
				hand: ['var(--font-hand)', 'Comic Sans MS', 'cursive'],
			},
			maxWidth: {
				page: '68rem',
			},
		},
	},
	plugins: [],
};
