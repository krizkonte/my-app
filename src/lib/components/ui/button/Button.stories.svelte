<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import { Button } from './index';

	type StoryArgs = {
		variant?: 'default' | 'danger';
		size?: 'xs' | 'sm' | 'md' | 'lg';
		fullWidth?: boolean;
	};

	const { Story } = defineMeta({
		title: 'UI/Button',
		component: Button,
		parameters: {
			controls: {
				include: ['variant', 'size', 'fullWidth', 'disabled', 'href', 'type', 'children']
			}
		},
		argTypes: {
			variant: {
				control: { type: 'select' },
				options: ['default', 'danger', 'ghost']
			},
			size: {
				control: { type: 'select' },
				options: ['xs', 'sm', 'md', 'lg']
			},
			fullWidth: {
				control: { type: 'boolean' }
			}
		}
	});
</script>

<Story name="Default">Default Button</Story>

<Story name="Danger" args={{ variant: 'danger' }}>
	{#snippet template(args)}
		<Button {...args}>Danger Button</Button>
	{/snippet}
</Story>

<Story name="LinkTest" args={{ href: 'https://example.com' }}>
	{#snippet template(args)}
		<Button {...args}>I am a Link</Button>
	{/snippet}
</Story>

<Story name="ExtraSmall" args={{ size: 'xs' }}>
	{#snippet template(args)}
		<Button {...args}>XS Button</Button>
	{/snippet}
</Story>

<Story name="Small" args={{ size: 'sm' }}>
	{#snippet template(args)}
		<Button {...args}>Small Button</Button>
	{/snippet}
</Story>

<Story name="Large" args={{ size: 'lg' }}>
	{#snippet template(args)}
		<Button {...args}>Large Button</Button>
	{/snippet}
</Story>

<Story name="FullWidth" args={{ fullWidth: true }}>
	{#snippet template(args)}
		<Button {...args}>Full Width Button</Button>
	{/snippet}
</Story>
