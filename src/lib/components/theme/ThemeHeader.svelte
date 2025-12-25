<script lang="ts">
	import { Select } from '$lib/components/ui/select';
	import { Button } from '$lib/components/ui/button';
	import { themes, setTheme, setColorScheme, themeState } from '$lib/theme/svelte/adapter.svelte';
	import type { ColorScheme } from '$lib/theme/core/types';

	let { onCustomize, isSidebarOpen = false } = $props<{
		onCustomize?: () => void;
		isSidebarOpen?: boolean;
	}>();

	// Data for Selects
	const modeItems = [
		{ value: 'light', label: 'Light' },
		{ value: 'dark', label: 'Dark' },
		{ value: 'system', label: 'System' }
	];

	const themeItems = Object.values(themes).map((t) => ({ value: t.id, label: t.name ?? t.id }));

	// Local state for Selects
	let selectedScheme = $state(themeState.colorScheme);
	let selectedTheme = $state(themeState.themeId);

	// Derived visibility for Customize button
	// "customize button should be displayed when theme is customizable and aside is closed"
	let showCustomizeButton = $derived(selectedTheme === 'custom' && !isSidebarOpen);

	// Sync local -> global (updates store + localStorage)
	$effect(() => {
		if (selectedScheme !== themeState.colorScheme) {
			setColorScheme(selectedScheme as ColorScheme);
		}
	});

	$effect(() => {
		if (selectedTheme !== themeState.themeId) {
			setTheme(selectedTheme);
		}
	});

	// Sync global -> local (reacts to external changes)
	$effect(() => {
		if (themeState.colorScheme !== selectedScheme) selectedScheme = themeState.colorScheme;
		if (themeState.themeId !== selectedTheme) selectedTheme = themeState.themeId;
	});
</script>

<header
	class="shape-box-md p-shape-box fixed top-0 left-0 right-0 z-30 border-b surface-elevated flex flex-wrap items-center justify-between gap-4 rounded-none!"
>
	<div class="flex items-center gap-4">
		<h2 class="heading-md">Design System</h2>
	</div>

	<div class="flex items-center gap-2">
		<Select items={modeItems} bind:value={selectedScheme} class="w-[120px]" />

		<div class="bg-border mx-2 h-4 w-px"></div>

		<Select items={themeItems} bind:value={selectedTheme} class="w-[160px]" />

		{#if showCustomizeButton}
			<div class="bg-border mx-2 h-4 w-px"></div>
			<Button surface="subtle" onclick={onCustomize}>Customize</Button>
		{/if}
	</div>
</header>
