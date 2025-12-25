<script lang="ts">
	import { setTheme, themes } from '$lib/theme/svelte/adapter.svelte';
	import type { ThemeConfig } from '$lib/theme/core/types';
	import { onMount, onDestroy } from 'svelte';

	// State
	let running = $state(false);
	let elementCount = $state(500); // Matches Scenario A default
	let selectedScenario = $state('A');
	let fps = $state(0);
	let avgFrameTime = $state(0);
	let p95FrameTime = $state(0);
	let frameTimes: number[] = [];
	let currentThemeId = $state('');
	let totalFrames = $state(0);

	// Scenario Definitions
	const scenarios = {
		A: { label: 'A: 500 Nodes (Fixed)', count: 500, alternate: false, interaction: false },
		B: { label: 'B: 1000 Nodes (Fixed)', count: 1000, alternate: false, interaction: false },
		C: { label: 'C: 1000 Nodes (Alternating)', count: 1000, alternate: true, interaction: false },
		D: {
			label: 'D: 1000 Nodes (Alternating + Hover)',
			count: 1000,
			alternate: true,
			interaction: true
		}
	};

	function selectScenario(key: string) {
		selectedScenario = key;
		const config = scenarios[key as keyof typeof scenarios];
		elementCount = config.count;
		stopTest();
		// Auto-start for better UX
		setTimeout(() => {
			startTest();
		}, 100);
	}

	let items = $derived(Array.from({ length: elementCount }));

	// Benchmark Logic
	let rafId: number;
	let lastTime = 0;
	let frames = 0;
	let accumulatedTime = 0;
	let themeIndex = 0;

	// Ensure cleanup
	onDestroy(() => {
		stopTest();
	});

	function startTest() {
		if (running) return;
		running = true;

		// Reset metrics
		frames = 0;
		accumulatedTime = 0;
		frameTimes = [];
		totalFrames = 0;

		// Start loop synced with next frame
		rafId = requestAnimationFrame((timestamp) => {
			lastTime = timestamp;
			loop(timestamp);
		});
	}

	function loop(now: number) {
		if (!running) return;

		// Calculate delta
		const delta = now - lastTime;
		lastTime = now;

		// Skip massive deltas (e.g. from tab switching or debugging pauses)
		if (delta < 2000) {
			frames++;
			totalFrames++;
			accumulatedTime += delta;
			frameTimes.push(delta);

			runScenarioLogic();
		}

		// Update stats every 500ms
		if (accumulatedTime >= 500) {
			updateStats();
		}

		rafId = requestAnimationFrame(loop);
	}

	function runScenarioLogic() {
		const config = scenarios[selectedScenario as keyof typeof scenarios];

		// Alternating Theme Logic (Scenarios C & D)
		if (config.alternate && themes && themes.length > 0) {
			themeIndex = (themeIndex + 1) % themes.length;
			const nextTheme = themes[themeIndex];
			if (nextTheme) {
				setTheme(nextTheme.id);
				currentThemeId = nextTheme.id;
			}
		}
	}

	function updateStats() {
		fps = Math.round((frames * 1000) / accumulatedTime);
		avgFrameTime = accumulatedTime / frames;

		// P95 calculation
		if (frameTimes.length > 0) {
			// Optimization: Approximate P95 if array is huge or just sort specific sample?
			// For ~30 frames (500ms at 60fps), sorting is cheap.
			const sorted = [...frameTimes].sort((a, b) => a - b);
			const p95Idx = Math.floor(sorted.length * 0.95);
			p95FrameTime = sorted[p95Idx] || 0;
		}

		// Reset counters for next batch
		frames = 0;
		accumulatedTime = 0;
		frameTimes = [];
	}

	function stopTest() {
		running = false;
		if (typeof rafId !== 'undefined') {
			cancelAnimationFrame(rafId);
		}
	}

	// Interaction Simulation Timer
	let isHoverSimulated = $state(false);
	$effect(() => {
		if (running && scenarios[selectedScenario as keyof typeof scenarios].interaction) {
			const interval = setInterval(() => {
				isHoverSimulated = !isHoverSimulated;
			}, 150);
			return () => clearInterval(interval);
		} else {
			isHoverSimulated = false;
		}
	});
</script>

<div class="space-y-6">
	<div class="flex items-center justify-between">
		<div>
			<h1 class="heading-lg">Rendering Benchmark</h1>
			<p class="body-sm text-spot">
				<a href="/bench" class="hover:underline">Benchmarks</a> / Rendering
			</p>
		</div>
		<div class="flex gap-2">
			{#each Object.entries(scenarios) as [key, config]}
				<button
					class="px-3 py-1 rounded border text-sm transition-colors {selectedScenario === key
						? 'surface-accent intent-brand font-bold'
						: 'surface-base hover:bg-neutral-alpha-10'}"
					onclick={() => selectScenario(key)}
				>
					{config.label}
				</button>
			{/each}
		</div>
	</div>

	<!-- Control Panel -->
	<div
		class="surface-elevated p-4 rounded-lg border grid grid-cols-2 md:grid-cols-5 gap-4 items-center"
	>
		<div class="flex flex-col">
			<span class="text-spot body-xs uppercase tracking-wide">Status</span>
			<span class="heading-md {running ? 'text-success-default' : 'text-spot'}">
				{running ? 'RUNNING' : 'IDLE'}
			</span>
		</div>

		<div class="flex flex-col">
			<span class="text-spot body-xs uppercase tracking-wide">FPS</span>
			<span class="heading-md tabular-nums">{fps}</span>
		</div>

		<div class="flex flex-col">
			<span class="text-spot body-xs uppercase tracking-wide">Avg Frame (ms)</span>
			<span class="heading-md tabular-nums">{avgFrameTime.toFixed(2)}</span>
		</div>

		<div class="flex flex-col">
			<span class="text-spot body-xs uppercase tracking-wide">P95 Frame (ms)</span>
			<span
				class="heading-md tabular-nums {p95FrameTime > 16.6
					? 'text-danger-default'
					: 'text-success-default'}"
			>
				{p95FrameTime.toFixed(2)}
			</span>
		</div>

		<div class="flex flex-col">
			<span class="text-subtle body-xs uppercase tracking-wide">Frames Processed</span>
			<span class="heading-md tabular-nums text-subtle">{totalFrames}</span>
		</div>

		<div class="col-span-full pt-4 border-t flex justify-between items-center">
			<div class="text-sm text-subtle">
				Theme: <span class="font-mono text-fluent">{currentThemeId || 'Fixed'}</span> | Elements:
				<span class="font-mono text-fluent">{elementCount * 6}</span>
			</div>

			<button
				class="btn-primary min-w-[120px] {running
					? 'bg-danger-solid hover:bg-danger-hover'
					: 'bg-brand-solid hover:bg-brand-hover'} text-white px-4 py-2 rounded font-medium transition-colors"
				onclick={running ? stopTest : startTest}
			>
				{running ? 'STOP TEST' : 'START TEST'}
			</button>
		</div>
	</div>

	<!-- Render Grid -->
	<div
		class="grid grid-cols-[repeat(auto-fill,minmax(12px,1fr))] gap-px opacity-90 transition-opacity duration-300"
	>
		{#each items as _, i}
			{@const intent = ['brand', 'success', 'warning', 'danger', 'info', 'neutral'][i % 6]}
			<!-- 
                Simulating "hover" by toggling a class that triggers style changes 
                if scenario D is active and running
            -->
			{@const interactClass =
				running &&
				scenarios[selectedScenario as keyof typeof scenarios].interaction &&
				isHoverSimulated
					? 'brightness-110 scale-95'
					: ''}

			<div
				class="aspect-square surface-accent intent-{intent} rounded-xs {interactClass} transition-transform duration-75"
			></div>
			<div
				class="aspect-square surface-subtle intent-{intent} rounded-xs {interactClass} transition-transform duration-75"
			></div>
			<div
				class="aspect-square surface-base intent-{intent} rounded-xs {interactClass} transition-transform duration-75"
			></div>
			<div
				class="aspect-square surface-app intent-{intent} rounded-xs border {interactClass} transition-transform duration-75"
			></div>
			<div
				class="aspect-square surface-elevated intent-{intent} rounded-xs {interactClass} transition-transform duration-75"
			></div>
			<div
				class="aspect-square surface-ghost intent-{intent} rounded-xs {interactClass} transition-transform duration-75"
			></div>
		{/each}
	</div>
</div>
