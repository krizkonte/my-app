export interface ThemeConfig {
	id: string;
	name?: string;
	type?: 'static' | 'dynamic';
	fonts: string[];

	iconFill?: number;
	iconWeight?: number;
	iconGrade?: number;
	solidContrast?: Record<string, string>;
	cardOutline?: string;
}

export const themes: ThemeConfig[] = [
	{
		id: 'base', // Added base theme (Default)
		name: 'Base',
		fonts: [], // Uses system fonts or default stack
		iconFill: 0,
		iconWeight: 400
	},
	{
		id: 'Simples',

		fonts: [
			'https://fonts.googleapis.com/css2?family=Inter:ital,wght@0,400;0,500;0,600;0,700;1,400'
		],
		iconFill: 1,
		solidContrast: {
			warning: 'lighter'
		}
	},
	{
		id: 'Elegante',

		fonts: [
			'https://fonts.googleapis.com/css2?family=Alegreya:ital,wght@0,400;0,700;1,400',
			'https://fonts.googleapis.com/css2?family=Open+Sans:ital,wght@0,400;0,700;1,400'
		],
		iconWeight: 300,
		iconGrade: -25
	},
	{
		id: 'Casual',

		fonts: [
			'https://fonts.googleapis.com/css2?family=Sour+Gummy:ital,wght@0,100..900;1,100..900',
			'https://fonts.googleapis.com/css2?family=Vend+Sans:wght@100..900'
		],

		iconFill: 1,
		solidContrast: {
			default: 'darker'
		}
	},
	{
		id: 'custom', // Added custom theme trigger
		name: 'Customizable',
		fonts: [],
		type: 'dynamic' // Marker for dynamic handling
	}
];
