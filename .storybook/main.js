import { brandsPlugin } from '../vite-plugin-brands.js';

/** @type { import('@storybook/sveltekit').StorybookConfig } */
const config = {
	stories: ['../src/**/*.mdx', '../src/**/*.stories.@(js|ts|svelte)'],
	addons: [
		'@storybook/addon-svelte-csf',
		'@chromatic-com/storybook',
		'@storybook/addon-vitest',
		'@storybook/addon-a11y',
		'@storybook/addon-docs'
	],
	framework: '@storybook/sveltekit',

	viteFinal: async (config) => {
		// Add the brands plugin to Storybook's Vite config
		config.plugins = config.plugins || [];
		config.plugins.push(brandsPlugin());
		return config;
	}
};

export default config;
