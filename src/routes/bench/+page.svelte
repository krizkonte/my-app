<script lang="ts">
	// Dashboard page for the benchmark suite
</script>

<div class="p-8 space-y-8 max-w-4xl mx-auto surface-app min-h-screen">
	<div class="space-y-2">
		<h1 class="heading-xl">System Benchmarks</h1>
		<p class="body-md text-spot">
			Performance validation suite for Rendering, Computation, and Responsiveness.
		</p>
	</div>

	<div class="grid grid-cols-1 md:grid-cols-3 gap-6">
		<a
			href="/bench/render"
			class="surface-elevated p-6 rounded-lg border hover:border-accent-default transition-colors group"
		>
			<div class="flex flex-col h-full space-y-4">
				<div
					class="surface-accent intent-brand w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl"
				>
					R
				</div>
				<div>
					<h2 class="heading-md group-hover:text-brand-default">Rendering</h2>
					<p class="body-sm text-spot mt-2">
						Stress test DOM nodes, style recalculations, and theme switching performance.
					</p>
				</div>
				<div class="mt-auto pt-4 border-t border-dashed border-subtle">
					<span class="caption font-mono text-spot">FPS, Frame Time, Nodes</span>
				</div>
			</div>
		</a>

		<a
			href="/bench/compute"
			class="surface-elevated p-6 rounded-lg border hover:border-accent-default transition-colors group"
		>
			<div class="flex flex-col h-full space-y-4">
				<div
					class="surface-accent intent-info w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl"
				>
					C
				</div>
				<div>
					<h2 class="heading-md group-hover:text-info-default">Computation</h2>
					<p class="body-sm text-spot mt-2">
						Measure raw JavaScript processing power for sync/async operations and data
						transformations.
					</p>
				</div>
				<div class="mt-auto pt-4 border-t border-dashed border-subtle">
					<span class="caption font-mono text-spot">Ops/sec, Latency</span>
				</div>
			</div>
		</a>

		<a
			href="/bench/response"
			class="surface-elevated p-6 rounded-lg border hover:border-accent-default transition-colors group"
		>
			<div class="flex flex-col h-full space-y-4">
				<div
					class="surface-accent intent-warning w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl"
				>
					UX
				</div>
				<div>
					<h2 class="heading-md group-hover:text-warning-default">Responsiveness</h2>
					<p class="body-sm text-spot mt-2">
						Evaluate main thread blocking and input delay during heavy user interaction.
					</p>
				</div>
				<div class="mt-auto pt-4 border-t border-dashed border-subtle">
					<span class="caption font-mono text-spot">Input Delay, Jitter</span>
				</div>
			</div>
		</a>
	</div>
</div>
