<script lang="ts">
	import { themeState, getThemeEngine } from './adapter.svelte';

	// Load initial values from engine if available (persisted state)
	const engine = getThemeEngine();
	const customTheme = engine.getThemeConfig('custom');
	const tokens = customTheme?.tokens as Record<string, any> | undefined;

	let brandHue = $state(tokens?.['--color-brand-hue'] ?? 250);
	let defaultChroma = $state(tokens?.['--color-default-chroma'] ?? 0.15); // Default chroma for most colors
	let neutralHue = $state(tokens?.['--color-neutral-hue'] ?? 240); // Cool gray default
	let neutralChroma = $state(tokens?.['--color-neutral-chroma'] ?? 0.01); // Low chroma for neutral
	let dangerHue = $state(tokens?.['--color-danger-hue'] ?? 25); // Red
	let warningHue = $state(tokens?.['--color-warning-hue'] ?? 60); // Yellow/Orange
	let successHue = $state(tokens?.['--color-success-hue'] ?? 142); // Green
	let infoHue = $state(tokens?.['--color-info-hue'] ?? 230); // Blue

	// Per-intent Chroma toggles
	let brandChromaEnabled = $state(tokens?.['--color-brand-chroma'] !== undefined);
	let dangerChromaEnabled = $state(tokens?.['--color-danger-chroma'] !== undefined);
	let warningChromaEnabled = $state(tokens?.['--color-warning-chroma'] !== undefined);
	let successChromaEnabled = $state(tokens?.['--color-success-chroma'] !== undefined);
	let infoChromaEnabled = $state(tokens?.['--color-info-chroma'] !== undefined);

	// New Chroma states
	// We init to undefined if not present in tokens, to allow fallback to default-chroma
	let brandChroma: number | undefined = $state(tokens?.['--color-brand-chroma']);
	let dangerChroma: number | undefined = $state(tokens?.['--color-danger-chroma']);
	let warningChroma: number | undefined = $state(tokens?.['--color-warning-chroma']);
	let successChroma: number | undefined = $state(tokens?.['--color-success-chroma']);
	let infoChroma: number | undefined = $state(tokens?.['--color-info-chroma']);

	// Shapes states
	let radiusBase = $state(parseFloat(tokens?.['--radius-base'] ?? '0.25'));
	let spacingBase = $state(parseFloat(tokens?.['--spacing-base'] ?? '0.25'));
	let initialShape = tokens?.['--corner-shape'] ?? 'round';
	if (initialShape.includes('superellipse')) initialShape = 'superellipse';
	let cornerShape = $state(initialShape);
	let cornerSmoothing = $state(parseFloat(tokens?.['--corner-smoothing'] ?? '0.6'));
	let boxCornerMultiplier = $state(parseFloat(tokens?.['--shape-box-corner-multiplier'] ?? '2'));
	let boxPaddingMultiplier = $state(parseFloat(tokens?.['--shape-box-padding-multiplier'] ?? '4'));
	let inputCornerMultiplier = $state(
		parseFloat(tokens?.['--shape-input-corner-multiplier'] ?? '1')
	);
	let buttonCornerMultiplier = $state(
		parseFloat(tokens?.['--shape-button-corner-multiplier'] ?? '2')
	);
	let buttonFontWeight = $state(tokens?.['--button-font-weight'] ?? '500');

	// Hue Shift states
	let globalHueShift = $state(parseFloat(tokens?.['--intent-base-hue-shift'] ?? '0'));
	let neutralHueShiftEnabled = $state(tokens?.['--color-shift-neutral'] !== undefined);
	let neutralHueShift = $state(parseFloat(tokens?.['--color-shift-neutral'] ?? '0'));
	let brandHueShiftEnabled = $state(tokens?.['--color-shift-brand'] !== undefined);
	let brandHueShift = $state(parseFloat(tokens?.['--color-shift-brand'] ?? '0'));
	let dangerHueShiftEnabled = $state(tokens?.['--color-shift-danger'] !== undefined);
	let dangerHueShift = $state(parseFloat(tokens?.['--color-shift-danger'] ?? '0'));
	let warningHueShiftEnabled = $state(tokens?.['--color-shift-warning'] !== undefined);
	let warningHueShift = $state(parseFloat(tokens?.['--color-shift-warning'] ?? '0'));
	let successHueShiftEnabled = $state(tokens?.['--color-shift-success'] !== undefined);
	let successHueShift = $state(parseFloat(tokens?.['--color-shift-success'] ?? '0'));
	let infoHueShiftEnabled = $state(tokens?.['--color-shift-info'] !== undefined);
	let infoHueShift = $state(parseFloat(tokens?.['--color-shift-info'] ?? '0'));

	// Surface States
	let surfaceAccentL = $state(parseFloat(tokens?.['--surface-base-lightness-accent'] ?? '0.5'));
	let surfaceSubtleL = $state(parseFloat(tokens?.['--surface-base-lightness-subtle'] ?? '0.88'));
	let surfaceGhostL = $state(parseFloat(tokens?.['--surface-base-lightness-ghost'] ?? '0.5'));
	let surfaceAppL = $state(parseFloat(tokens?.['--surface-base-lightness-app'] ?? '0.86'));
	let surfaceSunkenL = $state(parseFloat(tokens?.['--surface-base-lightness-sunken'] ?? '0.92'));
	let surfaceBaseL = $state(parseFloat(tokens?.['--surface-base-lightness-base'] ?? '0.96'));
	let surfaceElevatedL = $state(parseFloat(tokens?.['--surface-base-lightness-elevated'] ?? '1'));

	let surfaceAccentLDark = $state(
		parseFloat(tokens?.['--surface-base-lightness-accent-dark'] ?? '0.5')
	);
	let surfaceSubtleLDark = $state(
		parseFloat(tokens?.['--surface-base-lightness-subtle-dark'] ?? '0.25')
	);
	let surfaceGhostLDark = $state(
		parseFloat(tokens?.['--surface-base-lightness-ghost-dark'] ?? '0.6')
	);
	let surfaceAppLDark = $state(
		parseFloat(tokens?.['--surface-base-lightness-app-dark'] ?? '0.055')
	);
	let surfaceSunkenLDark = $state(
		parseFloat(tokens?.['--surface-base-lightness-sunken-dark'] ?? '0.098')
	);
	let surfaceBaseLDark = $state(
		parseFloat(tokens?.['--surface-base-lightness-base-dark'] ?? '0.125')
	);
	let surfaceElevatedLDark = $state(
		parseFloat(tokens?.['--surface-base-lightness-elevated-dark'] ?? '0.18')
	);

	let tintLow = $state(parseFloat(tokens?.['--tint-level-low'] ?? '0.05'));
	let tintLowDark = $state(parseFloat(tokens?.['--tint-level-low-dark'] ?? '0.1'));
	let tintMid = $state(parseFloat(tokens?.['--tint-level-mid'] ?? '0.15'));
	let tintMidDark = $state(parseFloat(tokens?.['--tint-level-mid-dark'] ?? '0.18'));
	let tintHigh = $state(parseFloat(tokens?.['--tint-level-high'] ?? '0.25'));
	let tintHighDark = $state(parseFloat(tokens?.['--tint-level-high-dark'] ?? '0.4'));

	let surfaceModifierChromaAccent = $state(
		parseFloat(tokens?.['--surface-modifier-chroma-accent'] ?? '0.6')
	);
	let surfaceModifierChromaSubtle = $state(
		parseFloat(tokens?.['--surface-modifier-chroma-subtle'] ?? '0.4')
	);
	let surfaceModifierChromaGhost = $state(
		parseFloat(tokens?.['--surface-modifier-chroma-ghost'] ?? '0.8')
	);
	let surfaceModifierChromaAccentDark = $state(
		parseFloat(tokens?.['--surface-modifier-chroma-accent-dark'] ?? '0.8')
	);
	let surfaceModifierChromaSubtleDark = $state(
		parseFloat(tokens?.['--surface-modifier-chroma-subtle-dark'] ?? '0.6')
	);
	let surfaceModifierChromaGhostDark = $state(
		parseFloat(tokens?.['--surface-modifier-chroma-ghost-dark'] ?? '0.8')
	);

	let surfaceModifierLightnessHover = $state(
		parseFloat(tokens?.['--surface-modifier-lightness-hover'] ?? '0.08')
	);
	let surfaceModifierLightnessActive = $state(
		parseFloat(tokens?.['--surface-modifier-lightness-active'] ?? '0.14')
	);

	// Tabs state
	let activeTab = $state<'colors' | 'shapes' | 'surfaces'>('colors');

	// Derived check if we are in custom mode
	let isCustom = $derived(themeState.themeId === 'custom');
	let isDark = $derived(themeState.effectiveScheme === 'dark');

	function resetToDefaults() {
		brandHue = 250;
		defaultChroma = 0.15;
		neutralHue = 240;
		neutralChroma = 0.01;
		dangerHue = 25;
		warningHue = 60;
		successHue = 142;
		infoHue = 230;

		brandChromaEnabled = false;
		dangerChromaEnabled = false;
		warningChromaEnabled = false;
		successChromaEnabled = false;
		infoChromaEnabled = false;

		brandChroma = undefined;
		dangerChroma = undefined;
		warningChroma = undefined;
		successChroma = undefined;
		infoChroma = undefined;

		radiusBase = 0.25;
		spacingBase = 0.25;
		cornerShape = 'superellipse';
		cornerSmoothing = 0.6;
		boxCornerMultiplier = 2;
		boxPaddingMultiplier = 4;
		inputCornerMultiplier = 1;
		buttonCornerMultiplier = 2;
		buttonFontWeight = '500';

		globalHueShift = 0;
		neutralHueShiftEnabled = false;
		neutralHueShift = 0;
		brandHueShiftEnabled = false;
		brandHueShift = 0;
		dangerHueShiftEnabled = false;
		dangerHueShift = 0;
		warningHueShiftEnabled = false;
		warningHueShift = 0;
		successHueShiftEnabled = false;
		successHueShift = 0;
		infoHueShiftEnabled = false;
		infoHueShift = 0;

		surfaceAccentL = 0.5;
		surfaceSubtleL = 0.88;
		surfaceGhostL = 0.5;
		surfaceAppL = 0.86;
		surfaceSunkenL = 0.92;
		surfaceBaseL = 0.96;
		surfaceElevatedL = 1;

		surfaceAccentLDark = 0.5;
		surfaceSubtleLDark = 0.25;
		surfaceGhostLDark = 0.6;
		surfaceAppLDark = 0.055;
		surfaceSunkenLDark = 0.098;
		surfaceBaseLDark = 0.125;
		surfaceElevatedLDark = 0.18;

		tintLow = 0.05;
		tintLowDark = 0.1;
		tintMid = 0.15;
		tintMidDark = 0.18;
		tintHigh = 0.25;
		tintHighDark = 0.4;

		surfaceModifierChromaAccent = 0.6;
		surfaceModifierChromaSubtle = 0.4;
		surfaceModifierChromaGhost = 0.8;
		surfaceModifierChromaAccentDark = 0.8;
		surfaceModifierChromaSubtleDark = 0.6;
		surfaceModifierChromaGhostDark = 0.8;

		surfaceModifierLightnessHover = 0.08;
		surfaceModifierLightnessActive = 0.14;

		applyCustomTheme();
	}

	function applyCustomTheme() {
		// engine variable is already available from top scope
		// const engine = getThemeEngine(); <- removed redundant call

		// Update the 'custom' theme definition with new tokens
		const newTokens: Record<string, any> = {
			'--color-brand-hue': brandHue,

			'--color-default-chroma': defaultChroma,

			'--color-neutral-hue': neutralHue,
			'--color-neutral-chroma': neutralChroma,

			'--color-danger-hue': dangerHue,

			'--color-warning-hue': warningHue,

			'--color-success-hue': successHue,
			'--color-info-hue': infoHue,

			'--intent-base-hue-shift': globalHueShift
		};

		if (neutralHueShiftEnabled) newTokens['--color-shift-neutral'] = neutralHueShift;
		if (brandHueShiftEnabled) newTokens['--color-shift-brand'] = brandHueShift;
		if (dangerHueShiftEnabled) newTokens['--color-shift-danger'] = dangerHueShift;
		if (warningHueShiftEnabled) newTokens['--color-shift-warning'] = warningHueShift;
		if (successHueShiftEnabled) newTokens['--color-shift-success'] = successHueShift;
		if (infoHueShiftEnabled) newTokens['--color-shift-info'] = infoHueShift;

		if (brandChromaEnabled && brandChroma !== undefined)
			newTokens['--color-brand-chroma'] = brandChroma;
		if (dangerChromaEnabled && dangerChroma !== undefined)
			newTokens['--color-danger-chroma'] = dangerChroma;
		if (warningChromaEnabled && warningChroma !== undefined)
			newTokens['--color-warning-chroma'] = warningChroma;
		if (successChromaEnabled && successChroma !== undefined)
			newTokens['--color-success-chroma'] = successChroma;
		if (infoChromaEnabled && infoChroma !== undefined)
			newTokens['--color-info-chroma'] = infoChroma;
		if (neutralChroma !== undefined) newTokens['--color-neutral-chroma'] = neutralChroma;

		// Surface tokens
		newTokens['--surface-base-lightness-accent'] = surfaceAccentL;
		newTokens['--surface-base-lightness-subtle'] = surfaceSubtleL;
		newTokens['--surface-base-lightness-ghost'] = surfaceGhostL;
		newTokens['--surface-base-lightness-app'] = surfaceAppL;
		newTokens['--surface-base-lightness-sunken'] = surfaceSunkenL;
		newTokens['--surface-base-lightness-base'] = surfaceBaseL;
		newTokens['--surface-base-lightness-elevated'] = surfaceElevatedL;

		newTokens['--surface-base-lightness-accent-dark'] = surfaceAccentLDark;
		newTokens['--surface-base-lightness-subtle-dark'] = surfaceSubtleLDark;
		newTokens['--surface-base-lightness-ghost-dark'] = surfaceGhostLDark;
		newTokens['--surface-base-lightness-app-dark'] = surfaceAppLDark;
		newTokens['--surface-base-lightness-sunken-dark'] = surfaceSunkenLDark;
		newTokens['--surface-base-lightness-base-dark'] = surfaceBaseLDark;
		newTokens['--surface-base-lightness-elevated-dark'] = surfaceElevatedLDark;

		newTokens['--tint-level-low'] = tintLow;
		newTokens['--tint-level-low-dark'] = tintLowDark;
		newTokens['--tint-level-mid'] = tintMid;
		newTokens['--tint-level-mid-dark'] = tintMidDark;
		newTokens['--tint-level-high'] = tintHigh;
		newTokens['--tint-level-high-dark'] = tintHighDark;

		newTokens['--surface-modifier-chroma-accent'] = surfaceModifierChromaAccent;
		newTokens['--surface-modifier-chroma-subtle'] = surfaceModifierChromaSubtle;
		newTokens['--surface-modifier-chroma-ghost'] = surfaceModifierChromaGhost;
		newTokens['--surface-modifier-chroma-accent-dark'] = surfaceModifierChromaAccentDark;
		newTokens['--surface-modifier-chroma-subtle-dark'] = surfaceModifierChromaSubtleDark;
		newTokens['--surface-modifier-chroma-ghost-dark'] = surfaceModifierChromaGhostDark;

		newTokens['--surface-modifier-lightness-hover'] = surfaceModifierLightnessHover;
		newTokens['--surface-modifier-lightness-active'] = surfaceModifierLightnessActive;

		// Shape tokens
		const shapeValue =
			cornerShape === 'superellipse' ? `superellipse(var(--corner-smoothing))` : cornerShape;

		newTokens['--radius-base'] = `${radiusBase}rem`;
		newTokens['--spacing-base'] = `${spacingBase}rem`;
		newTokens['--corner-shape'] = shapeValue;
		newTokens['--corner-smoothing'] = cornerSmoothing;
		newTokens['--shape-box-corner-multiplier'] = boxCornerMultiplier;
		newTokens['--shape-box-padding-multiplier'] = boxPaddingMultiplier;
		newTokens['--shape-input-corner-multiplier'] = inputCornerMultiplier;
		newTokens['--shape-button-corner-multiplier'] = buttonCornerMultiplier;
		newTokens['--button-font-weight'] = buttonFontWeight;

		engine.registerTheme({
			id: 'custom',
			name: 'Customizable',
			type: 'dynamic',
			fonts: [],
			tokens: newTokens
		});
	}

	// React to slider changes
	$effect(() => {
		// Trigger if any hue is present (reactivity handles the rest)
		if (
			brandHue ||
			brandChroma ||
			brandChromaEnabled ||
			neutralHue ||
			neutralChroma ||
			dangerHue ||
			dangerChroma ||
			dangerChromaEnabled ||
			warningHue ||
			warningChroma ||
			warningChromaEnabled ||
			successHue ||
			successChroma ||
			successChromaEnabled ||
			successChromaEnabled ||
			infoHue ||
			infoChroma ||
			infoChromaEnabled ||
			defaultChroma ||
			radiusBase ||
			spacingBase ||
			cornerShape ||
			cornerSmoothing ||
			boxCornerMultiplier ||
			boxPaddingMultiplier ||
			inputCornerMultiplier ||
			buttonCornerMultiplier ||
			buttonFontWeight ||
			globalHueShift ||
			neutralHueShiftEnabled ||
			neutralHueShift ||
			brandHueShiftEnabled ||
			brandHueShift ||
			dangerHueShiftEnabled ||
			dangerHueShift ||
			warningHueShiftEnabled ||
			warningHueShift ||
			successHueShiftEnabled ||
			successHueShift ||
			infoHueShiftEnabled ||
			infoHueShift ||
			surfaceAccentL ||
			surfaceSubtleL ||
			surfaceGhostL ||
			surfaceAppL ||
			surfaceSunkenL ||
			surfaceBaseL ||
			surfaceElevatedL ||
			surfaceAccentLDark ||
			surfaceSubtleLDark ||
			surfaceGhostLDark ||
			surfaceAppLDark ||
			surfaceSunkenLDark ||
			surfaceBaseLDark ||
			surfaceElevatedLDark ||
			tintLow ||
			tintLowDark ||
			tintMid ||
			tintMidDark ||
			tintHigh ||
			tintHighDark ||
			surfaceModifierChromaAccent ||
			surfaceModifierChromaSubtle ||
			surfaceModifierChromaGhost ||
			surfaceModifierChromaAccentDark ||
			surfaceModifierChromaSubtleDark ||
			surfaceModifierChromaGhostDark ||
			surfaceModifierLightnessHover ||
			surfaceModifierLightnessActive
		) {
			applyCustomTheme();
		}
	});
</script>

{#if isCustom}
	<div class="flex flex-col gap-6">
		<button
			class="surface-accent hover:opacity-90 active:scale-95 flex w-full items-center justify-center gap-2 rounded-lg py-2 text-xs font-bold uppercase transition-all"
			onclick={resetToDefaults}
		>
			<span class="material-symbols-outlined text-sm">restart_alt</span>
			Reset to Engine Defaults
		</button>

		<!-- Tabs Navigation -->
		<div class="surface-elevated flex rounded-lg border p-1 shadow-sm">
			<button
				class="flex-1 rounded-md py-2 text-sm font-semibold transition-all {activeTab === 'colors'
					? 'surface-accent shadow-sm'
					: 'text-content opacity-60 hover:opacity-100'}"
				onclick={() => (activeTab = 'colors')}
			>
				Colors
			</button>
			<button
				class="flex-1 rounded-md py-2 text-sm font-semibold transition-all {activeTab === 'shapes'
					? 'surface-accent shadow-sm'
					: 'text-content opacity-60 hover:opacity-100'}"
				onclick={() => (activeTab = 'shapes')}
			>
				Shapes
			</button>
			<button
				class="flex-1 rounded-md py-2 text-sm font-semibold transition-all {activeTab === 'surfaces'
					? 'surface-accent shadow-sm'
					: 'text-content opacity-60 hover:opacity-100'}"
				onclick={() => (activeTab = 'surfaces')}
			>
				Surfaces
			</button>
		</div>

		{#if activeTab === 'colors'}
			<div class="flex flex-col gap-4">
				<div class="grid grid-cols-1 gap-4">
					<!-- Global -->
					<div class="surface-elevated flex flex-col gap-3 rounded-lg border p-4">
						<h4 class="text-xs font-bold uppercase tracking-wider opacity-60">Global</h4>
						<div class="flex flex-col gap-1">
							<label for="default-chroma" class="text-sm font-semibold"
								>Default Chroma: {defaultChroma}</label
							>
							<input
								id="default-chroma"
								type="range"
								min="0"
								max="0.4"
								step="0.01"
								bind:value={defaultChroma}
								class="w-full cursor-pointer"
							/>
						</div>
						<div class="flex flex-col gap-1">
							<label for="global-hue-shift" class="text-sm font-semibold"
								>Global Hue Shift: {globalHueShift}</label
							>
							<input
								id="global-hue-shift"
								type="range"
								min="-20"
								max="20"
								step="1"
								bind:value={globalHueShift}
								class="w-full cursor-pointer"
							/>
						</div>
					</div>

					<!-- Neutral -->
					<div class="surface-elevated flex flex-col gap-3 rounded-lg border p-4">
						<h4 class="text-xs font-bold uppercase tracking-wider opacity-60">Neutral</h4>
						<div class="flex flex-col gap-1">
							<label for="neutral-hue" class="text-sm font-semibold">Hue: {neutralHue}</label>
							<input
								id="neutral-hue"
								type="range"
								min="0"
								max="360"
								bind:value={neutralHue}
								class="w-full cursor-pointer"
							/>
						</div>
						<div class="flex flex-col gap-1">
							<label for="neutral-chroma" class="text-sm font-semibold"
								>Chroma: {neutralChroma}</label
							>
							<input
								id="neutral-chroma"
								type="range"
								min="0"
								max="0.4"
								step="0.01"
								bind:value={neutralChroma}
								class="w-full cursor-pointer"
							/>
						</div>
						<div class="flex flex-col gap-3 pt-2">
							<div class="flex items-center gap-2">
								<input
									type="checkbox"
									id="neutral-hue-shift-toggle"
									bind:checked={neutralHueShiftEnabled}
								/>
								<label for="neutral-hue-shift-toggle" class="body-xs select-none opacity-80"
									>Manual Hue Shift</label
								>
							</div>
							{#if neutralHueShiftEnabled}
								<div class="flex flex-col gap-1">
									<label for="neutral-hue-shift" class="text-sm font-semibold"
										>Hue Shift: {neutralHueShift}</label
									>
									<input
										id="neutral-hue-shift"
										type="range"
										min="-20"
										max="20"
										step="1"
										bind:value={neutralHueShift}
										class="w-full cursor-pointer"
									/>
								</div>
							{/if}
						</div>
					</div>

					<!-- Brand -->
					<div class="surface-elevated flex flex-col gap-3 rounded-lg border p-4">
						<h4 class="text-xs font-bold uppercase tracking-wider opacity-60">Brand</h4>
						<div class="flex items-center gap-2">
							<input type="checkbox" id="brand-chroma-toggle" bind:checked={brandChromaEnabled} />
							<label for="brand-chroma-toggle" class="body-xs select-none opacity-80"
								>Manual Chroma</label
							>
						</div>
						<div class="flex flex-col gap-1">
							<label for="brand-hue" class="text-sm font-semibold">Hue: {brandHue}</label>
							<input
								id="brand-hue"
								type="range"
								min="0"
								max="360"
								bind:value={brandHue}
								class="w-full cursor-pointer"
							/>
						</div>
						{#if brandChromaEnabled}
							<div class="flex flex-col gap-1">
								<label for="brand-chroma" class="text-sm font-semibold"
									>Chroma: {brandChroma ?? defaultChroma}</label
								>
								<input
									id="brand-chroma"
									type="range"
									min="0"
									max="0.4"
									step="0.01"
									value={brandChroma ?? defaultChroma}
									oninput={(e) => (brandChroma = parseFloat(e.currentTarget.value))}
									class="w-full cursor-pointer"
								/>
							</div>
						{/if}
						<div class="flex flex-col gap-3 pt-2">
							<div class="flex items-center gap-2">
								<input
									type="checkbox"
									id="brand-hue-shift-toggle"
									bind:checked={brandHueShiftEnabled}
								/>
								<label for="brand-hue-shift-toggle" class="body-xs select-none opacity-80"
									>Manual Hue Shift</label
								>
							</div>
							{#if brandHueShiftEnabled}
								<div class="flex flex-col gap-1">
									<label for="brand-hue-shift" class="text-sm font-semibold"
										>Hue Shift: {brandHueShift}</label
									>
									<input
										id="brand-hue-shift"
										type="range"
										min="-20"
										max="20"
										step="1"
										bind:value={brandHueShift}
										class="w-full cursor-pointer"
									/>
								</div>
							{/if}
						</div>
					</div>

					<!-- Success -->
					<div class="surface-elevated flex flex-col gap-3 rounded-lg border p-4">
						<h4 class="text-xs font-bold uppercase tracking-wider opacity-60">Success</h4>
						<div class="flex items-center gap-2">
							<input
								type="checkbox"
								id="success-chroma-toggle"
								bind:checked={successChromaEnabled}
							/>
							<label for="success-chroma-toggle" class="body-xs select-none opacity-80"
								>Manual Chroma</label
							>
						</div>
						<div class="flex flex-col gap-1">
							<label for="success-hue" class="text-sm font-semibold">Hue: {successHue}</label>
							<input
								id="success-hue"
								type="range"
								min="0"
								max="360"
								bind:value={successHue}
								class="w-full cursor-pointer"
							/>
						</div>
						{#if successChromaEnabled}
							<div class="flex flex-col gap-1">
								<label for="success-chroma" class="text-sm font-semibold"
									>Chroma: {successChroma ?? defaultChroma}</label
								>
								<input
									id="success-chroma"
									type="range"
									min="0"
									max="0.4"
									step="0.01"
									value={successChroma ?? defaultChroma}
									oninput={(e) => (successChroma = parseFloat(e.currentTarget.value))}
									class="w-full cursor-pointer"
								/>
							</div>
						{/if}
						<div class="flex flex-col gap-3 pt-2">
							<div class="flex items-center gap-2">
								<input
									type="checkbox"
									id="success-hue-shift-toggle"
									bind:checked={successHueShiftEnabled}
								/>
								<label for="success-hue-shift-toggle" class="body-xs select-none opacity-80"
									>Manual Hue Shift</label
								>
							</div>
							{#if successHueShiftEnabled}
								<div class="flex flex-col gap-1">
									<label for="success-hue-shift" class="text-sm font-semibold"
										>Hue Shift: {successHueShift}</label
									>
									<input
										id="success-hue-shift"
										type="range"
										min="-20"
										max="20"
										step="1"
										bind:value={successHueShift}
										class="w-full cursor-pointer"
									/>
								</div>
							{/if}
						</div>
					</div>

					<!-- Danger -->
					<div class="surface-elevated flex flex-col gap-3 rounded-lg border p-4">
						<h4 class="text-xs font-bold uppercase tracking-wider opacity-60">Danger</h4>
						<div class="flex items-center gap-2">
							<input type="checkbox" id="danger-chroma-toggle" bind:checked={dangerChromaEnabled} />
							<label for="danger-chroma-toggle" class="body-xs select-none opacity-80"
								>Manual Chroma</label
							>
						</div>
						<div class="flex flex-col gap-1">
							<label for="danger-hue" class="text-sm font-semibold">Hue: {dangerHue}</label>
							<input
								id="danger-hue"
								type="range"
								min="0"
								max="360"
								bind:value={dangerHue}
								class="w-full cursor-pointer"
							/>
						</div>
						{#if dangerChromaEnabled}
							<div class="flex flex-col gap-1">
								<label for="danger-chroma" class="text-sm font-semibold"
									>Chroma: {dangerChroma ?? defaultChroma}</label
								>
								<input
									id="danger-chroma"
									type="range"
									min="0"
									max="0.4"
									step="0.01"
									value={dangerChroma ?? defaultChroma}
									oninput={(e) => (dangerChroma = parseFloat(e.currentTarget.value))}
									class="w-full cursor-pointer"
								/>
							</div>
						{/if}
						<div class="flex flex-col gap-3 pt-2">
							<div class="flex items-center gap-2">
								<input
									type="checkbox"
									id="danger-hue-shift-toggle"
									bind:checked={dangerHueShiftEnabled}
								/>
								<label for="danger-hue-shift-toggle" class="body-xs select-none opacity-80"
									>Manual Hue Shift</label
								>
							</div>
							{#if dangerHueShiftEnabled}
								<div class="flex flex-col gap-1">
									<label for="danger-hue-shift" class="text-sm font-semibold"
										>Hue Shift: {dangerHueShift}</label
									>
									<input
										id="danger-hue-shift"
										type="range"
										min="-20"
										max="20"
										step="1"
										bind:value={dangerHueShift}
										class="w-full cursor-pointer"
									/>
								</div>
							{/if}
						</div>
					</div>

					<!-- Warning -->
					<div class="surface-elevated flex flex-col gap-3 rounded-lg border p-4">
						<h4 class="text-xs font-bold uppercase tracking-wider opacity-60">Warning</h4>
						<div class="flex items-center gap-2">
							<input
								type="checkbox"
								id="warning-chroma-toggle"
								bind:checked={warningChromaEnabled}
							/>
							<label for="warning-chroma-toggle" class="body-xs select-none opacity-80"
								>Manual Chroma</label
							>
						</div>
						<div class="flex flex-col gap-1">
							<label for="warning-hue" class="text-sm font-semibold">Hue: {warningHue}</label>
							<input
								id="warning-hue"
								type="range"
								min="0"
								max="360"
								bind:value={warningHue}
								class="w-full cursor-pointer"
							/>
						</div>
						{#if warningChromaEnabled}
							<div class="flex flex-col gap-1">
								<label for="warning-chroma" class="text-sm font-semibold"
									>Chroma: {warningChroma ?? defaultChroma}</label
								>
								<input
									id="warning-chroma"
									type="range"
									min="0"
									max="0.4"
									step="0.01"
									value={warningChroma ?? defaultChroma}
									oninput={(e) => (warningChroma = parseFloat(e.currentTarget.value))}
									class="w-full cursor-pointer"
								/>
							</div>
						{/if}
						<div class="flex flex-col gap-3 pt-2">
							<div class="flex items-center gap-2">
								<input
									type="checkbox"
									id="warning-hue-shift-toggle"
									bind:checked={warningHueShiftEnabled}
								/>
								<label for="warning-hue-shift-toggle" class="body-xs select-none opacity-80"
									>Manual Hue Shift</label
								>
							</div>
							{#if warningHueShiftEnabled}
								<div class="flex flex-col gap-1">
									<label for="warning-hue-shift" class="text-sm font-semibold"
										>Hue Shift: {warningHueShift}</label
									>
									<input
										id="warning-hue-shift"
										type="range"
										min="-20"
										max="20"
										step="1"
										bind:value={warningHueShift}
										class="w-full cursor-pointer"
									/>
								</div>
							{/if}
						</div>
					</div>

					<!-- Info -->
					<div class="surface-elevated flex flex-col gap-3 rounded-lg border p-4">
						<h4 class="text-xs font-bold uppercase tracking-wider opacity-60">Info</h4>
						<div class="flex items-center gap-2">
							<input type="checkbox" id="info-chroma-toggle" bind:checked={infoChromaEnabled} />
							<label for="info-chroma-toggle" class="body-xs select-none opacity-80"
								>Manual Chroma</label
							>
						</div>
						<div class="flex flex-col gap-1">
							<label for="info-hue" class="text-sm font-semibold">Hue: {infoHue}</label>
							<input
								id="info-hue"
								type="range"
								min="0"
								max="360"
								bind:value={infoHue}
								class="w-full cursor-pointer"
							/>
						</div>
						{#if infoChromaEnabled}
							<div class="flex flex-col gap-1">
								<label for="info-chroma" class="text-sm font-semibold"
									>Chroma: {infoChroma ?? defaultChroma}</label
								>
								<input
									id="info-chroma"
									type="range"
									min="0"
									max="0.4"
									step="0.01"
									value={infoChroma ?? defaultChroma}
									oninput={(e) => (infoChroma = parseFloat(e.currentTarget.value))}
									class="w-full cursor-pointer"
								/>
							</div>
						{/if}
						<div class="flex flex-col gap-3 pt-2">
							<div class="flex items-center gap-2">
								<input
									type="checkbox"
									id="info-hue-shift-toggle"
									bind:checked={infoHueShiftEnabled}
								/>
								<label for="info-hue-shift-toggle" class="body-xs select-none opacity-80"
									>Manual Hue Shift</label
								>
							</div>
							{#if infoHueShiftEnabled}
								<div class="flex flex-col gap-1">
									<label for="info-hue-shift" class="text-sm font-semibold"
										>Hue Shift: {infoHueShift}</label
									>
									<input
										id="info-hue-shift"
										type="range"
										min="-20"
										max="20"
										step="1"
										bind:value={infoHueShift}
										class="w-full cursor-pointer"
									/>
								</div>
							{/if}
						</div>
					</div>
				</div>
			</div>
		{:else if activeTab === 'shapes'}
			<div class="flex flex-col gap-4">
				<!-- Corners -->
				<div class="surface-elevated flex flex-col gap-3 rounded-lg border p-4">
					<h4 class="text-xs font-bold uppercase tracking-wider opacity-60">Corners</h4>

					<div class="flex flex-col gap-1">
						<label for="radius-base" class="text-sm font-semibold"
							>Radius Base: {radiusBase}rem</label
						>
						<input
							id="radius-base"
							type="range"
							min="0"
							max="0.5"
							step="0.0625"
							bind:value={radiusBase}
							class="w-full cursor-pointer"
						/>
					</div>

					<div class="flex flex-col gap-1">
						<label for="corner-shape" class="text-sm font-semibold">Corner Shape</label>
						<select
							id="corner-shape"
							bind:value={cornerShape}
							class="surface-base rounded border px-2 py-1 text-sm outline-none"
						>
							<option value="round">Round</option>
							<option value="bevel">Bevel</option>
							<option value="superellipse">Superellipse</option>
						</select>
					</div>

					{#if cornerShape === 'superellipse'}
						<div class="flex flex-col gap-1">
							<label for="corner-smoothing" class="text-sm font-semibold"
								>Smoothing: {cornerSmoothing}</label
							>
							<input
								id="corner-smoothing"
								type="range"
								min="0"
								max="4"
								step="0.1"
								bind:value={cornerSmoothing}
								class="w-full cursor-pointer"
							/>
						</div>
					{/if}
				</div>

				<!-- Spacing -->
				<div class="surface-elevated flex flex-col gap-3 rounded-lg border p-4">
					<h4 class="text-xs font-bold uppercase tracking-wider opacity-60">Spacing</h4>

					<div class="flex flex-col gap-1">
						<label for="spacing-base" class="text-sm font-semibold"
							>Spacing Base: {spacingBase}rem ({Math.round(spacingBase * 16)}px)</label
						>
						<input
							id="spacing-base"
							type="range"
							min="0.1875"
							max="0.3125"
							step="0.01"
							bind:value={spacingBase}
							class="w-full cursor-pointer"
						/>
					</div>
				</div>

				<!-- Boxes -->
				<div class="surface-elevated flex flex-col gap-3 rounded-lg border p-4">
					<h4 class="text-xs font-bold uppercase tracking-wider opacity-60">Boxes</h4>

					<div class="flex flex-col gap-1">
						<label for="box-corner-mult" class="text-sm font-semibold"
							>Corner Multiplier: {boxCornerMultiplier}</label
						>
						<input
							id="box-corner-mult"
							type="range"
							min="0"
							max="8"
							step="0.5"
							bind:value={boxCornerMultiplier}
							class="w-full cursor-pointer"
						/>
					</div>

					<div class="flex flex-col gap-1">
						<label for="box-padding-mult" class="text-sm font-semibold"
							>Padding Multiplier: {boxPaddingMultiplier}</label
						>
						<input
							id="box-padding-mult"
							type="range"
							min="2.5"
							max="5"
							step="0.25"
							bind:value={boxPaddingMultiplier}
							class="w-full cursor-pointer"
						/>
					</div>
				</div>

				<!-- Buttons -->
				<div class="surface-elevated flex flex-col gap-3 rounded-lg border p-4">
					<h4 class="text-xs font-bold uppercase tracking-wider opacity-60">Buttons</h4>

					<div class="flex flex-col gap-1">
						<label for="button-corner-mult" class="text-sm font-semibold"
							>Corner Multiplier: {buttonCornerMultiplier}</label
						>
						<input
							id="button-corner-mult"
							type="range"
							min="0"
							max="8"
							step="0.5"
							bind:value={buttonCornerMultiplier}
							class="w-full cursor-pointer"
						/>
					</div>

					<div class="flex flex-col gap-1">
						<label for="button-weight" class="text-sm font-semibold">Font Weight</label>
						<select
							id="button-weight"
							bind:value={buttonFontWeight}
							class="surface-base rounded border px-2 py-1 text-sm outline-none"
						>
							<option value="300">Light (300)</option>
							<option value="400">Regular (400)</option>
							<option value="500">Medium (500)</option>
							<option value="600">Semibold (600)</option>
							<option value="700">Bold (700)</option>
							<option value="800">Extrabold (800)</option>
						</select>
					</div>
				</div>

				<!-- Inputs -->
				<div class="surface-elevated flex flex-col gap-3 rounded-lg border p-4">
					<h4 class="text-xs font-bold uppercase tracking-wider opacity-60">Inputs</h4>

					<div class="flex flex-col gap-1">
						<label for="input-corner-mult" class="text-sm font-semibold"
							>Corner Multiplier: {inputCornerMultiplier}</label
						>
						<input
							id="input-corner-mult"
							type="range"
							min="0"
							max="8"
							step="0.5"
							bind:value={inputCornerMultiplier}
							class="w-full cursor-pointer"
						/>
					</div>
				</div>
			</div>
		{:else if activeTab === 'surfaces'}
			<div class="flex flex-col gap-6">
				<!-- Global Section -->
				<div class="surface-elevated flex flex-col gap-3 rounded-lg border p-4">
					<h4 class="text-xs font-bold uppercase tracking-wider opacity-60">Global</h4>

					<!-- Interactions -->
					<div class="flex flex-col gap-3">
						<span class="text-[10px] font-bold uppercase opacity-30">Interactions</span>
						<div class="grid grid-cols-2 gap-4">
							{#each [{ id: 'm-hover', label: 'Hover ΔL', value: surfaceModifierLightnessHover, setter: (v: number) => (surfaceModifierLightnessHover = v) }, { id: 'm-active', label: 'Active ΔL', value: surfaceModifierLightnessActive, setter: (v: number) => (surfaceModifierLightnessActive = v) }] as mod}
								<div class="flex flex-col gap-1">
									<label for={mod.id} class="text-xs font-semibold">{mod.label}: {mod.value}</label>
									<input
										id={mod.id}
										type="range"
										min="0"
										max="0.3"
										step="0.01"
										value={mod.value}
										oninput={(e) => mod.setter(parseFloat(e.currentTarget.value))}
										class="w-full"
									/>
								</div>
							{/each}
						</div>
					</div>

					<hr class="opacity-5" />

					<!-- Tint Levels -->
					<div class="flex flex-col gap-3">
						<span class="text-[10px] font-bold uppercase opacity-30">Tint Levels</span>
						<div class="grid grid-cols-2 gap-4">
							<!-- Light Col -->
							<div
								class="flex flex-col gap-3 {!isDark
									? ''
									: 'opacity-40 grayscale pointer-events-none'}"
							>
								<span class="text-[10px] font-bold uppercase opacity-20">Light Mode</span>
								{#each [{ id: 'tint-l', label: 'Low', value: tintLow, setter: (v: number) => (tintLow = v) }, { id: 'tint-m', label: 'Mid', value: tintMid, setter: (v: number) => (tintMid = v) }, { id: 'tint-h', label: 'High', value: tintHigh, setter: (v: number) => (tintHigh = v) }] as tint}
									<div class="flex flex-col gap-1">
										<label for={tint.id} class="text-xs font-semibold"
											>{tint.label}: {tint.value}</label
										>
										<input
											id={tint.id}
											type="range"
											min="0"
											max="1"
											step="0.01"
											value={tint.value}
											oninput={(e) => tint.setter(parseFloat(e.currentTarget.value))}
											disabled={isDark}
											class="w-full"
										/>
									</div>
								{/each}
							</div>
							<!-- Dark Col -->
							<div
								class="flex flex-col gap-3 {isDark
									? ''
									: 'opacity-40 grayscale pointer-events-none'}"
							>
								<span class="text-[10px] font-bold uppercase opacity-20">Dark Mode</span>
								{#each [{ id: 'tint-ld', label: 'Low', value: tintLowDark, setter: (v: number) => (tintLowDark = v) }, { id: 'tint-md', label: 'Mid', value: tintMidDark, setter: (v: number) => (tintMidDark = v) }, { id: 'tint-hd', label: 'High', value: tintHighDark, setter: (v: number) => (tintHighDark = v) }] as tint}
									<div class="flex flex-col gap-1">
										<label for={tint.id} class="text-xs font-semibold"
											>{tint.label}: {tint.value}</label
										>
										<input
											id={tint.id}
											type="range"
											min="0"
											max="1"
											step="0.01"
											value={tint.value}
											oninput={(e) => tint.setter(parseFloat(e.currentTarget.value))}
											disabled={!isDark}
											class="w-full"
										/>
									</div>
								{/each}
							</div>
						</div>
					</div>
				</div>

				<hr class="opacity-10" />

				<!-- Structural Surfaces Section -->
				<div class="surface-elevated flex flex-col gap-4 rounded-lg border p-4">
					<h4 class="text-xs font-bold uppercase tracking-wider opacity-60">Structural Surfaces</h4>
					<div class="grid grid-cols-2 gap-4 border-b pb-2 opacity-30">
						<span class="text-[10px] font-bold uppercase">Light Mode</span>
						<span class="text-[10px] font-bold uppercase">Dark Mode</span>
					</div>
					<div class="flex flex-col gap-4">
						{#each [{ name: 'App', l: surfaceAppL, ld: surfaceAppLDark, id: 'app' }, { name: 'Sunken', l: surfaceSunkenL, ld: surfaceSunkenLDark, id: 'sun' }, { name: 'Base', l: surfaceBaseL, ld: surfaceBaseLDark, id: 'bas' }, { name: 'Elevated', l: surfaceElevatedL, ld: surfaceElevatedLDark, id: 'ele' }] as surf}
							<div class="flex flex-col gap-1">
								<span class="text-[10px] font-bold uppercase opacity-40">{surf.name}</span>
								<div class="grid grid-cols-2 gap-4">
									<div
										class="flex flex-col gap-1 {!isDark
											? ''
											: 'opacity-40 grayscale pointer-events-none'}"
									>
										<label for="l-{surf.id}" class="text-[10px] font-medium opacity-60"
											>Lightness: {surf.l}</label
										>
										<input
											id="l-{surf.id}"
											type="range"
											min="0"
											max="1"
											step="0.01"
											value={surf.l}
											oninput={(e) => {
												const v = parseFloat(e.currentTarget.value);
												if (surf.id === 'app') surfaceAppL = v;
												else if (surf.id === 'sun') surfaceSunkenL = v;
												else if (surf.id === 'bas') surfaceBaseL = v;
												else if (surf.id === 'ele') surfaceElevatedL = v;
											}}
											disabled={isDark}
											class="w-full"
										/>
									</div>
									<div
										class="flex flex-col gap-1 {isDark
											? ''
											: 'opacity-40 grayscale pointer-events-none'}"
									>
										<label for="ld-{surf.id}" class="text-[10px] font-medium opacity-60"
											>Lightness: {surf.ld}</label
										>
										<input
											id="ld-{surf.id}"
											type="range"
											min="0"
											max="1"
											step="0.01"
											value={surf.ld}
											oninput={(e) => {
												const v = parseFloat(e.currentTarget.value);
												if (surf.id === 'app') surfaceAppLDark = v;
												else if (surf.id === 'sun') surfaceSunkenLDark = v;
												else if (surf.id === 'bas') surfaceBaseLDark = v;
												else if (surf.id === 'ele') surfaceElevatedLDark = v;
											}}
											disabled={!isDark}
											class="w-full"
										/>
									</div>
								</div>
							</div>
						{/each}
					</div>
				</div>

				<!-- Semantic Surface Sections -->
				{#each [{ name: 'Accent', light: [{ id: 'l-acc', label: 'Lightness', value: surfaceAccentL, setter: (v: number) => (surfaceAccentL = v) }, { id: 'c-acc', label: 'Chroma', value: surfaceModifierChromaAccent, setter: (v: number) => (surfaceModifierChromaAccent = v) }], dark: [{ id: 'ld-acc', label: 'Lightness', value: surfaceAccentLDark, setter: (v: number) => (surfaceAccentLDark = v) }, { id: 'cd-acc', label: 'Chroma', value: surfaceModifierChromaAccentDark, setter: (v: number) => (surfaceModifierChromaAccentDark = v) }] }, { name: 'Subtle', light: [{ id: 'l-sub', label: 'Lightness', value: surfaceSubtleL, setter: (v: number) => (surfaceSubtleL = v) }, { id: 'c-sub', label: 'Chroma', value: surfaceModifierChromaSubtle, setter: (v: number) => (surfaceModifierChromaSubtle = v) }], dark: [{ id: 'ld-sub', label: 'Lightness', value: surfaceSubtleLDark, setter: (v: number) => (surfaceSubtleLDark = v) }, { id: 'cd-sub', label: 'Chroma', value: surfaceModifierChromaSubtleDark, setter: (v: number) => (surfaceModifierChromaSubtleDark = v) }] }, { name: 'Ghost', light: [{ id: 'l-gho', label: 'Lightness', value: surfaceGhostL, setter: (v: number) => (surfaceGhostL = v) }, { id: 'c-gho', label: 'Chroma', value: surfaceModifierChromaGhost, setter: (v: number) => (surfaceModifierChromaGhost = v) }], dark: [{ id: 'ld-gho', label: 'Lightness', value: surfaceGhostLDark, setter: (v: number) => (surfaceGhostLDark = v) }, { id: 'cd-gho', label: 'Chroma', value: surfaceModifierChromaGhostDark, setter: (v: number) => (surfaceModifierChromaGhostDark = v) }] }] as section}
					<div class="surface-elevated flex flex-col gap-3 rounded-lg border p-4">
						<h4 class="text-xs font-bold uppercase tracking-wider opacity-60">{section.name}</h4>
						<div class="grid grid-cols-2 gap-4">
							<!-- Light Col -->
							<div
								class="flex flex-col gap-3 {!isDark
									? ''
									: 'opacity-40 grayscale pointer-events-none'}"
							>
								<span class="text-[10px] font-bold uppercase opacity-25">Light Mode</span>
								{#each section.light as control}
									<div class="flex flex-col gap-1">
										<label for={control.id} class="text-xs font-semibold"
											>{control.label}: {control.value}</label
										>
										<input
											id={control.id}
											type="range"
											min="0"
											max={control.label === 'Chroma' ? 1.5 : 1}
											step="0.01"
											value={control.value}
											oninput={(e) => control.setter(parseFloat(e.currentTarget.value))}
											disabled={isDark}
											class="w-full"
										/>
									</div>
								{/each}
							</div>
							<!-- Dark Col -->
							<div
								class="flex flex-col gap-3 {isDark
									? ''
									: 'opacity-40 grayscale pointer-events-none'}"
							>
								<span class="text-[10px] font-bold uppercase opacity-25">Dark Mode</span>
								{#each section.dark as control}
									<div class="flex flex-col gap-1">
										<label for={control.id} class="text-xs font-semibold"
											>{control.label}: {control.value}</label
										>
										<input
											id={control.id}
											type="range"
											min="0"
											max={control.label === 'Chroma' ? 1.5 : 1}
											step="0.01"
											value={control.value}
											oninput={(e) => control.setter(parseFloat(e.currentTarget.value))}
											disabled={!isDark}
											class="w-full"
										/>
									</div>
								{/each}
							</div>
						</div>
					</div>
				{/each}
			</div>
		{/if}
	</div>
{/if}
