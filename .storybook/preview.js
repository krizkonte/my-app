import '../src/app.css';
import { brands } from 'virtual:brands';

// Generate toolbar items dynamically from brands
const brandItems = brands.map((b) => ({ value: b.id, title: b.name }));
const defaultBrand = brands[0]?.id ?? 'default';

// Helper to load font for a brand
function loadBrandFont(brandId) {
	const brand = brands.find((b) => b.id === brandId);
	if (!brand?.fontUrl) return;

	const existingLink = document.querySelector(`link[data-brand-font="${brandId}"]`);
	if (existingLink) return;

	const link = document.createElement('link');
	link.rel = 'stylesheet';
	link.href = brand.fontUrl;
	link.setAttribute('data-brand-font', brandId);
	document.head.appendChild(link);
}

/** @type { import('@storybook/sveltekit').Preview } */
const preview = {
	parameters: {
		controls: {
			matchers: {
				color: /(background|color)$/i,
				date: /Date$/i
			}
		},
		backgrounds: { disabled: true },
		a11y: {
			config: {
				rules: [
					{
						id: 'color-contrast-enhanced',
						enabled: true
					}
				]
			}
		}
	},

	globalTypes: {
		brand: {
			name: 'Brand',
			description: 'Global brand for components',
			defaultValue: defaultBrand,
			toolbar: {
				icon: 'paintbrush',
				items: brandItems,
				showName: true,
				dynamicTitle: true
			}
		},
		theme: {
			name: 'Theme',
			description: 'Global theme for components',
			defaultValue: 'light',
			toolbar: {
				icon: 'circlehollow',
				items: [
					{ value: 'light', title: 'Light', icon: 'sun' },
					{ value: 'dark', title: 'Dark', icon: 'moon' }
				],
				showName: true,
				dynamicTitle: true
			}
		}
	},

	decorators: [
		(Story, context) => {
			const { brand, theme } = context.globals;
			const activeBrand = brand || defaultBrand;
			const activeTheme = theme || 'light';

			if (typeof document !== 'undefined') {
				const root = document.documentElement;

				// DOM only - no Svelte store sync
				root.setAttribute('data-brand', activeBrand);
				loadBrandFont(activeBrand);

				root.classList.remove('light', 'dark');
				root.classList.add(activeTheme);
				root.style.colorScheme = activeTheme;
			}

			return Story();
		}
	]
};

export default preview;
