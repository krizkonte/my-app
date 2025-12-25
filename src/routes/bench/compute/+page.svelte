<script lang="ts">
	// Computation Benchmark
	import { onMount } from 'svelte';

	let results = $state<Record<string, { time: number; ops: number; memory?: number } | null>>({
		prime: null,
		transform: null,
		async: null
	});

	let running = $state<string | null>(null);

	// --- 1. Sync Test: CPU Intensive (Primes) ---
	function isPrime(num: number) {
		for (let i = 2, s = Math.sqrt(num); i <= s; i++) {
			if (num % i === 0) return false;
		}
		return num > 1;
	}

	async function runPrimeTest() {
		running = 'prime';
		results.prime = null;

		// Allow UI update before freezing
		await new Promise((r) => requestAnimationFrame(r));
		await new Promise((r) => setTimeout(r, 50));

		const start = performance.now();
		let count = 0;
		let num = 2;
		// Find first 20k primes
		while (count < 20000) {
			if (isPrime(num)) count++;
			num++;
		}
		const end = performance.now();

		results.prime = {
			time: end - start,
			ops: 20000
		};
		running = null;
	}

	// --- 2. Transform Test: Data Processing ---
	function runTransformTest() {
		running = 'transform';
		results.transform = null;

		// Generate heavy data
		const size = 1_000_000; // 1 Million items
		const rawData = new Float64Array(size).map((_, i) => i);

		setTimeout(() => {
			const start = performance.now();

			// Heavy chain: Filter evens -> Map (sqrt) -> Reduce (sum)
			// Using TypedArray methods is fast, but let's emulate business object processing logic slightly if possible,
			// or stick to raw JS array for meaningful bench. Let's use standard Array to test engine GC/object handling too.
			// Actually TypedArray is too synthetic. Let's make an array of objects.

			const complexData = Array.from({ length: 100_000 }, (_, i) => ({
				id: i,
				val: Math.random() * 100,
				type: i % 2 === 0 ? 'A' : 'B'
			}));

			const res = complexData
				.filter((item) => item.type === 'A')
				.map((item) => ({ ...item, val: Math.sqrt(item.val) }))
				.reduce((acc, item) => acc + item.val, 0);

			const end = performance.now();

			results.transform = {
				time: end - start,
				ops: 100_000
			};
			running = null;
		}, 50);
	}

	// --- 3. Async Test: Event Loop Spam ---
	async function runAsyncTest() {
		running = 'async';
		results.async = null;

		const count = 5000;
		const start = performance.now();

		const tasks = Array.from({ length: count }).map((_, i) => {
			return new Promise<void>((resolve) => {
				// Random timeout 0-50ms to scatter callbacks
				setTimeout(() => resolve(), Math.random() * 50);
			});
		});

		await Promise.all(tasks);
		const end = performance.now();

		results.async = {
			time: end - start,
			ops: count
		};
		running = null;
	}
</script>

<div class="space-y-6">
	<div>
		<h1 class="heading-lg">Computation Benchmark</h1>
		<p class="body-sm text-spot">
			<a href="/bench" class="hover:underline">Benchmarks</a> / Computation
		</p>
	</div>

	<div class="grid grid-cols-1 md:grid-cols-3 gap-6">
		<!-- Card 1: Main Thread Blocking -->
		<div class="surface-elevated p-6 rounded-lg border space-y-4">
			<div class="flex justify-between items-start">
				<h2 class="heading-md">Synchronous (CPU)</h2>
				<span class="text-xs font-mono bg-neutral-alpha-10 px-2 py-1 rounded">IsPrime x 20k</span>
			</div>
			<p class="body-sm text-spot h-12">
				Measures raw number crunching speed. WILL freeze the UI (simulating blocking logic).
			</p>

			<div class="bg-surface-app p-4 rounded text-center h-24 flex flex-col justify-center border">
				{#if running === 'prime'}
					<span class="text-brand-default animate-pulse">Running... (UI Blocked)</span>
				{:else if results.prime}
					<div class="heading-lg tabular-nums">{results.prime.time.toFixed(1)}ms</div>
					<div class="body-xs text-spot">
						{((results.prime.ops / results.prime.time) * 1000).toFixed(0)} ops/s
					</div>
				{:else}
					<span class="text-spot">Ready</span>
				{/if}
			</div>

			<button
				class="w-full btn-primary surface-accent intent-brand py-2 rounded font-medium disabled:opacity-50"
				onclick={runPrimeTest}
				disabled={!!running}
			>
				Run Sync Test
			</button>
		</div>

		<!-- Card 2: Memory & Transform -->
		<div class="surface-elevated p-6 rounded-lg border space-y-4">
			<div class="flex justify-between items-start">
				<h2 class="heading-md">Transformation</h2>
				<span class="text-xs font-mono bg-neutral-alpha-10 px-2 py-1 rounded">Array Ops x 100k</span
				>
			</div>
			<p class="body-sm text-spot h-12">
				Measures object creation, GC pressure, filter/map/reduce chains.
			</p>

			<div class="bg-surface-app p-4 rounded text-center h-24 flex flex-col justify-center border">
				{#if running === 'transform'}
					<span class="text-info-default animate-pulse">Processing...</span>
				{:else if results.transform}
					<div class="heading-lg tabular-nums">{results.transform.time.toFixed(1)}ms</div>
					<div class="body-xs text-spot">
						{((results.transform.ops / results.transform.time) * 1000).toFixed(0)} items/s
					</div>
				{:else}
					<span class="text-spot">Ready</span>
				{/if}
			</div>

			<button
				class="w-full btn-primary surface-accent intent-info py-2 rounded font-medium disabled:opacity-50"
				onclick={runTransformTest}
				disabled={!!running}
			>
				Run Data Test
			</button>
		</div>

		<!-- Card 3: Async Overhead -->
		<div class="surface-elevated p-6 rounded-lg border space-y-4">
			<div class="flex justify-between items-start">
				<h2 class="heading-md">Async / Concurrency</h2>
				<span class="text-xs font-mono bg-neutral-alpha-10 px-2 py-1 rounded">Promise.all x 5k</span
				>
			</div>
			<p class="body-sm text-spot h-12">Measures event loop task scheduling constraints.</p>

			<div class="bg-surface-app p-4 rounded text-center h-24 flex flex-col justify-center border">
				{#if running === 'async'}
					<span class="text-warning-default animate-pulse">Scheduling...</span>
				{:else if results.async}
					<div class="heading-lg tabular-nums">{results.async.time.toFixed(1)}ms</div>
					<div class="body-xs text-spot">overhead ratio</div>
				{:else}
					<span class="text-spot">Ready</span>
				{/if}
			</div>

			<button
				class="w-full btn-primary surface-accent intent-warning py-2 rounded font-medium disabled:opacity-50"
				onclick={runAsyncTest}
				disabled={!!running}
			>
				Run Async Test
			</button>
		</div>
	</div>
</div>
