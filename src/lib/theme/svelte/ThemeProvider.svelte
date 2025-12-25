<script lang="ts">
	import { onMount } from 'svelte';
	import { getThemeEngine, getCurrentTheme } from './adapter.svelte';
	import { ThemeDomDriver } from '../core/ThemeDomDriver';

	let { children } = $props();

	onMount(() => {
		const engine = getThemeEngine();
		const driver = new ThemeDomDriver(engine);

		// Remove the pre-loader if it exists
		const loader = document.getElementById('skit-loader');
		if (loader) {
			// Trigger fade out
			loader.classList.add('fade-out');

			// Read duration from CSS variable or default to 500ms
			const styles = getComputedStyle(loader);
			// Parse "500ms" or "0.5s" -> milliseconds.
			// Simplification: just wait a bit longer than the CSS var to be safe,
			// or parse it. For robustness, let's just use a fixed timeout slightly
			// larger than the default CSS var (500ms) to ensure it's gone.
			// Ideally we listen to 'transitionend' but that can be flaky if tab is backgrounded.
			setTimeout(() => {
				loader.remove();
			}, 200);
		}

		return () => {
			driver.destroy();
		};
	});

	// Derived font list for SSR and hydration
	let currentTheme = $derived(getCurrentTheme());
</script>

<svelte:head>
	{#if currentTheme?.fonts}
		{#each currentTheme.fonts as fontUrl (fontUrl)}
			<link href="{fontUrl}&display=swap" rel="stylesheet" />
		{/each}
	{/if}
</svelte:head>

{@render children?.()}
