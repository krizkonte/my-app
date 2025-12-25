<script lang="ts">
	import { onMount, onDestroy } from 'svelte';

	let loadLevel = $state<'none' | 'light' | 'medium' | 'heavy'>('none');
	let inputDelay = $state(0);
	let maxInputDelay = $state(0);
	let lastEventTime = $state(0);

	// Visualization of Jank
	let rotation = $state(0);
	let frameId: number;

	// Load Generator
	let intervalId: ReturnType<typeof setInterval> | undefined;

	function blockMainThread(ms: number) {
		const start = performance.now();
		while (performance.now() - start < ms) {
			// Busy wait
		}
	}

	$effect(() => {
		clearInterval(intervalId);

		if (loadLevel === 'none') return;

		const intervalTime = loadLevel === 'heavy' ? 50 : loadLevel === 'medium' ? 100 : 200;
		const blockTime = loadLevel === 'heavy' ? 40 : loadLevel === 'medium' ? 20 : 5;

		intervalId = setInterval(() => {
			blockMainThread(blockTime);
		}, intervalTime);

		return () => clearInterval(intervalId);
	});

	// Validating Responsiveness
	function measureInputDelay(e: Event) {
		// event.timeStamp is high-res timestamp of when event occurred
		// performance.now() is now
		const now = performance.now();
		const delay = now - e.timeStamp;

		inputDelay = delay;
		if (delay > maxInputDelay) maxInputDelay = delay;

		lastEventTime = now;
	}

	function resetMetrics() {
		inputDelay = 0;
		maxInputDelay = 0;
	}

	// Animation Loop for Visual Verification
	function loop() {
		rotation = (rotation + 5) % 360;
		frameId = requestAnimationFrame(loop);
	}

	onMount(() => {
		frameId = requestAnimationFrame(loop);
	});

	onDestroy(() => {
		cancelAnimationFrame(frameId);
		clearInterval(intervalId);
	});
</script>

<div class="space-y-8">
	<div class="flex justify-between items-end">
		<div>
			<h1 class="heading-lg">Responsiveness Benchmark</h1>
			<p class="body-sm text-spot">
				<a href="/bench" class="hover:underline">Benchmarks</a> / Responsiveness
			</p>
		</div>

		<div class="flex flex-col items-end">
			<div class="w-8 h-8 rounded bg-brand-solid" style="transform: rotate({rotation}deg);"></div>
			<span class="text-xs text-spot mt-1">Jank Indicator</span>
		</div>
	</div>

	<!-- Settings -->
	<div class="surface-elevated p-6 rounded-lg border space-y-4">
		<h2 class="heading-md">1. Artificial Load</h2>
		<p class="text-spot body-sm">Simulate main thread blocking tasks.</p>

		<div class="flex gap-2">
			{#each ['none', 'light', 'medium', 'heavy'] as level}
				<button
					class="px-4 py-2 rounded capitalize transition-colors {loadLevel === level
						? 'surface-accent intent-danger font-bold'
						: 'surface-base hover:bg-neutral-alpha-10'}"
					onclick={() => {
						loadLevel = level as any;
						resetMetrics();
					}}
				>
					{level}
				</button>
			{/each}
		</div>

		<div class="text-xs font-mono text-spot mt-2">
			{#if loadLevel === 'none'}
				Idle.
			{:else if loadLevel === 'light'}
				Block 5ms every 200ms
			{:else if loadLevel === 'medium'}
				Block 20ms every 100ms
			{:else}
				Block 40ms every 50ms (Critical)
			{/if}
		</div>
	</div>

	<!-- Interaction Zone -->
	<div class="surface-elevated p-6 rounded-lg border space-y-6">
		<div class="flex justify-between items-center">
			<h2 class="heading-md">2. Interaction Zone</h2>
			<button class="text-sm text-brand-default hover:underline" onclick={resetMetrics}
				>Reset Metrics</button
			>
		</div>

		<div class="grid grid-cols-1 md:grid-cols-2 gap-8">
			<!-- Typing -->
			<div class="space-y-2">
				<label for="test-input" class="font-bold block">Test Typing</label>
				<input
					id="test-input"
					type="text"
					placeholder="Type rapidly here..."
					class="w-full p-2 rounded surface-base border focus:border-brand-default outline-none"
					oninput={measureInputDelay}
					onkeydown={measureInputDelay}
				/>
				<p class="text-xs text-spot">Type fast and watch the Input Delay metric.</p>
			</div>

			<!-- Clicking -->
			<div class="space-y-2">
				<span class="font-bold block">Test Clicking</span>
				<button
					class="w-full p-2 rounded surface-accent intent-info active:scale-95 transition-transform font-medium"
					onmousedown={measureInputDelay}
					onclick={measureInputDelay}
				>
					Click Me Rapidly
				</button>
				<p class="text-xs text-spot">Click fast to test event handler latency.</p>
			</div>
		</div>

		<!-- Metrics -->
		<div class="grid grid-cols-2 gap-4 pt-4 border-t">
			<div class="p-4 rounded surface-app border text-center">
				<div class="text-spot text-xs uppercase tracking-wide">Last Input Delay</div>
				<div
					class="heading-lg tabular-nums {inputDelay > 50
						? 'text-danger-default'
						: 'text-success-default'}"
				>
					{inputDelay.toFixed(1)}ms
				</div>
			</div>

			<div class="p-4 rounded surface-app border text-center">
				<div class="text-spot text-xs uppercase tracking-wide">Max Delay (Peak)</div>
				<div
					class="heading-lg tabular-nums {maxInputDelay > 50
						? 'text-danger-default'
						: 'text-success-default'}"
				>
					{maxInputDelay.toFixed(1)}ms
				</div>
			</div>
		</div>

		<div class="text-xs text-spot">
			* <span class="font-bold">Input Delay</span> = Time between user action (OS event) and JavaScript
			handler execution. >100ms feels laggy.
		</div>
	</div>
</div>
