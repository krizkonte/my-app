<script lang="ts">
	import ThemeHeader from '$lib/components/theme/ThemeHeader.svelte';
	import ThemeCustomizer from '$lib/theme/svelte/ThemeCustomizer.svelte';
	import { themeState } from '$lib/theme/svelte/adapter.svelte';
	import { Button } from '$lib/components/ui/button';
	import { Select } from '$lib/components/ui/select';
	import { Icon } from '$lib/components/ui/icon';

	let showCustomizer = $state(false);

	function toggleCustomizer() {
		showCustomizer = !showCustomizer;
	}

	$effect(() => {
		if (themeState.themeId !== 'custom') {
			showCustomizer = false;
		}
	});
</script>

```html
<div class="min-h-screen flex flex-col relative overflow-x-hidden mt-10">
	<ThemeHeader onCustomize={toggleCustomizer} isSidebarOpen={showCustomizer} />

	<div class="flex flex-wrap relative">
		<!-- Main Content -->
		<main
			class="flex-1 min-w-0 transition-all duration-300 flex flex-col gap-4 px-4 md:px-8 pb-8 sm: py-10"
			class:mr-80={showCustomizer}
		>
			<article>
				<div class="shape-box-lg p-shape-box surface-base border w-full h-fit flex flex-col gap-10">
					<div class="flex flex-col gap-1">
						<h5 class="heading-md">Typography System</h5>
						<p class="body-sm text-content">
							Display, heading, and body styles with functional semantic intents.
						</p>
					</div>

					<div class="flex flex-col sm:flex-row flex-wrap gap-x-16 gap-y-10 items-start">
						<div id="column1" class="flex gap-2 flex-col">
							<h2 class="display-xl">Display XL</h2>
							<h3 class="display-lg">Display LG</h3>
							<h4 class="display-md">Display MD</h4>
						</div>
						<div id="column2" class="flex gap-2 flex-col">
							<h1 class="heading-2xl">Heading 2XL</h1>
							<h2 class="heading-xl">Heading XL</h2>
							<h3 class="heading-lg">Heading LG</h3>
							<h4 class="heading-md">Heading MD</h4>
							<h5 class="heading-sm">Heading SM</h5>
							<h6 class="heading-xs">Heading XS</h6>
						</div>
						<div id="column3" class="flex gap-2 flex-col">
							<p class="body-lg">Body LG</p>
							<p class="body-md">Body MD</p>
							<p class="body-sm">Body SM</p>
							<p class="caption-md">Caption MD</p>
							<p class="caption-sm">Caption SM</p>
						</div>
						<div id="column4" class="flex gap-2 flex-col">
							<p class="body-md intent-neutral text-intent">Intent Neutral</p>
							<p class="body-md intent-brand text-intent">Intent Brand</p>
							<p class="body-md intent-danger text-intent">Intent Danger</p>
							<p class="body-md intent-success text-intent">Intent Success</p>
							<p class="body-md intent-warning text-intent">Intent Warning</p>
							<p class="body-md intent-info text-intent">Intent Info</p>

							<a href="/">Semantic Link</a>
						</div>
					</div>
				</div>
			</article>

			<article>
				<div class="shape-box-lg p-shape-box surface-base border w-full h-fit flex flex-col gap-6">
					<div class="flex flex-col gap-1">
						<h5 class="heading-md">Select Examples</h5>
						<p class="body-sm text-content">
							Interactive components and dropdown state variations.
						</p>
					</div>

					<div class="flex flex-col lg:flex-row lg:flex-wrap gap-10">
						<!-- LEFT COLUMN: All Select Variations -->
						<div class="flex flex-col xl:flex-row xl:flex-wrap gap-x-12 gap-y-10 flex-1 min-w-0">
							<!-- Interactive Selectors Grid Wrapper -->
							<div class="max-w-[900px] min-w-0 md:min-w-[400px] w-full flex-1">
								<div class="heading-xs mb-6">State Variations</div>
								<div class="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6 h-fit">
									<!-- Basic Select -->
									<div class="flex flex-col gap-2">
										<label for="select-basic" class="body-sm font-medium text-fluent"
											>Basic Select</label
										>
										<div class="max-w-[420px]">
											<Select
												id="select-basic"
												items={[
													{ value: 'option1', label: 'Option 1' },
													{ value: 'option2', label: 'Option 2' },
													{ value: 'option3', label: 'Option 3' }
												]}
												placeholder="Choose an option"
											/>
										</div>
									</div>

									<!-- Select Content Test -->
									<div class="flex flex-col gap-2">
										<label for="select-content-test" class="body-sm font-medium text-fluent"
											>Select Content Test</label
										>
										<div class="max-w-[420px]">
											<Select
												id="select-content-test"
												items={[
													{ value: 'item1', label: 'Option 1' },
													{
														value: 'item2',
														label:
															'Option 2 with a very long text that should definitely truncate if the container is narrow enough and the styles are correctly applied'
													},
													{ value: 'item3', label: 'Option 3 🚀' },
													{ value: 'item4', label: 'Disabled Option', disabled: true },
													{ value: 'item5', label: 'Option 5' },
													{ value: 'item6', label: 'Option 6' },
													{ value: 'item7', label: 'Option 7' },
													{ value: 'item8', label: 'Option 8' },
													{ value: 'item9', label: 'Option 9' },
													{ value: 'item10', label: 'Option 10' },
													{ value: 'item11', label: 'Option 11' },
													{ value: 'item12', label: 'Option 12' },
													{ value: 'item13', label: 'Option 13' },
													{ value: 'item14', label: 'Option 14' },
													{ value: 'item15', label: 'Option 15' },
													{ value: 'item16', label: 'Option 16' },
													{ value: 'item17', label: 'Option 17' },
													{ value: 'item18', label: 'Option 18' },
													{ value: 'item19', label: 'Option 19' },
													{ value: 'item20', label: 'Option 20' }
												]}
												placeholder="Test list styles"
											/>
										</div>
									</div>

									<!-- Disabled Select -->
									<div class="flex flex-col gap-2">
										<label for="select-disabled" class="body-sm font-medium opacity-50 text-fluent"
											>Disabled Select</label
										>
										<div class="max-w-[420px]">
											<Select
												id="select-disabled"
												items={[
													{ value: 'option1', label: 'Option 1' },
													{ value: 'option2', label: 'Option 2' }
												]}
												placeholder="This is disabled"
												disabled={true}
											/>
										</div>
									</div>

									<!-- Select with disabled options -->
									<div class="flex flex-col gap-2">
										<label for="select-disabled-options" class="body-sm font-medium text-fluent"
											>With Disabled Options</label
										>
										<div class="max-w-[420px]">
											<Select
												id="select-disabled-options"
												items={[
													{ value: 'available1', label: '✓ Available Option 1' },
													{ value: 'unavailable', label: '✗ Unavailable', disabled: true },
													{ value: 'available2', label: '✓ Available Option 2' },
													{ value: 'soldout', label: '✗ Sold Out', disabled: true }
												]}
												placeholder="Some options disabled"
											/>
										</div>
									</div>
								</div>
							</div>

							<!-- Surface Examples -->
							<div
								class="border-t xl:border-t-0 xl:border-l border-semantic pt-8 xl:pt-0 xl:pl-10 flex-1 min-w-0"
							>
								<div class="heading-xs mb-6">Select on Different Surfaces</div>
								<div
									class="grid grid-cols-[repeat(auto-fill,minmax(min(100%,240px),1fr))] gap-x-8 gap-y-10 items-start"
								>
									<!-- Surface Elevated -->
									<div class="flex flex-col gap-1.5 min-w-0">
										<div class="caption-md opacity-60">Surface Elevated</div>
										<div class="surface-elevated p-shape-box shape-box-md w-full">
											<Select
												placeholder="Choose option..."
												items={[
													{ value: '1', label: 'Option 1' },
													{ value: '2', label: 'Option 2' },
													{ value: '3', label: 'Option 3' }
												]}
											/>
										</div>
									</div>

									<!-- Surface Sunken -->
									<div class="flex flex-col gap-1.5 min-w-0">
										<div class="caption-md opacity-60">Surface Sunken</div>
										<div class="surface-sunken p-shape-box shape-box-md w-full">
											<Select
												placeholder="Choose option..."
												items={[
													{ value: '1', label: 'Option 1' },
													{ value: '2', label: 'Option 2' },
													{ value: '3', label: 'Option 3' }
												]}
											/>
										</div>
									</div>

									<!-- Surface App -->
									<div class="flex flex-col gap-1.5 min-w-0">
										<div class="caption-md opacity-60">Surface App</div>
										<div class="surface-app p-shape-box shape-box-md w-full">
											<Select
												placeholder="Choose option..."
												items={[
													{ value: '1', label: 'Option 1' },
													{ value: '2', label: 'Option 2' },
													{ value: '3', label: 'Option 3' }
												]}
											/>
										</div>
									</div>

									<!-- Surface Subtle -->
									<div class="flex flex-col gap-1.5 min-w-0">
										<div class="caption-md opacity-60">Surface Subtle</div>
										<div class="surface-subtle intent-neutral p-shape-box shape-box-md w-full">
											<Select
												placeholder="Choose option..."
												items={[
													{ value: '1', label: 'Option 1' },
													{ value: '2', label: 'Option 2' },
													{ value: '3', label: 'Option 3' }
												]}
											/>
										</div>
									</div>

									<!-- Surface Accent -->
									<div class="flex flex-col gap-1.5 min-w-0">
										<div class="caption-md opacity-60">Surface Accent</div>
										<div class="surface-accent intent-brand p-shape-box shape-box-md w-full">
											<Select
												placeholder="Choose option..."
												items={[
													{ value: '1', label: 'Option 1' },
													{ value: '2', label: 'Option 2' },
													{ value: '3', label: 'Option 3' }
												]}
											/>
										</div>
									</div>
								</div>
							</div>
						</div>

						<!-- RIGHT COLUMN: Side Preview -->
						<div class="w-full lg:w-80 shrink-0 flex flex-col gap-2 border-l border-semantic pl-10">
							<div class="heading-xs text-fluent mb-4">Inline Item Styles Preview</div>
							<div
								class="shape-menu p-shape-menu surface-elevated custom-scrollbar relative z-10 w-full max-h-80 overflow-y-auto border shadow-md"
							>
								<div class="flex flex-col">
									<div
										class="surface-ghost text-fluent interactive relative flex w-full cursor-default select-none items-center rounded-(--input-corner-sm) py-1.5 pl-8 pr-2 text-sm outline-none"
									>
										<div class="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
											<Icon name="check" size="sm" />
										</div>
										<span class="line-clamp-1"
											>Selected Item with a very long text to test if it truncates correctly in the
											static preview</span
										>
									</div>
									<div
										class="shape-menu-item p-shape-menu-item surface-ghost text-fluent interactive relative flex w-full cursor-default select-none items-center py-1.5 pl-8 pr-2 text-sm outline-none"
										style="background-color: var(--semantic-bg-hover);"
									>
										<span class="line-clamp-1"
											>Hovered Item with more long text to see the truncation happening here too</span
										>
									</div>
									<div
										class="shape-menu-item p-shape-menu-item surface-ghost text-fluent interactive relative flex w-full cursor-default select-none items-center py-1.5 pl-8 pr-2 text-sm outline-none opacity-50 pointer-events-none"
									>
										Disabled Item
									</div>
									<div
										class="surface-ghost text-fluent interactive relative flex w-full cursor-default select-none items-center rounded-(--input-corner-sm) py-1.5 pl-8 pr-2 text-sm outline-none"
									>
										Standard Item
									</div>
									{#each Array(10) as _, i}
										<div
											class="shape-menu-item p-shape-menu-item surface-ghost text-fluent interactive relative flex w-full cursor-default select-none items-center py-1.5 pl-8 pr-2 text-sm outline-none"
										>
											Extra item {i + 1} for scrolling
										</div>
									{/each}
								</div>
							</div>
						</div>
					</div>
				</div>
			</article>

			<article>
				<div
					class="shape-box-lg surface-base border w-full h-fit flex flex-col gap-8 gradient-dots p-6 md:p-10"
				>
					<div class="flex flex-col gap-1">
						<h5 class="heading-md">Button Components</h5>
						<p class="body-sm text-content">
							Multiple surface variants, sizes, and interactive state configurations.
						</p>
					</div>

					<div class="flex flex-col lg:flex-row gap-8">
						<!-- LEFT COLUMN: All Button Variations (50%) -->
						<div class="flex flex-col gap-8 flex-1 lg:max-w-[50%]">
							<!-- Surface Variants: Accent, Subtle, Ghost -->
							<div class="flex flex-col sm:flex-row flex-wrap gap-x-12 gap-y-10 items-start">
								<!-- Accent -->
								<div class="flex flex-col gap-3 min-w-fit">
									<h5 class="heading-sm">Accent</h5>
									<div class="flex flex-col gap-2 items-start">
										<Button surface="accent" intent="brand">Brand</Button>
										<Button surface="accent" intent="success">Success</Button>
										<Button surface="accent" intent="danger">Danger</Button>
										<Button surface="accent" intent="neutral">Neutral</Button>
										<Button surface="accent" intent="info">Info</Button>
										<Button surface="accent" intent="warning">Warning</Button>
									</div>
								</div>

								<!-- Subtle -->
								<div class="flex flex-col gap-3 min-w-fit">
									<h5 class="heading-sm">Subtle</h5>
									<div class="flex flex-col gap-2 items-start">
										<Button surface="subtle" intent="brand">Brand</Button>
										<Button surface="subtle" intent="success">Success</Button>
										<Button surface="subtle" intent="danger">Danger</Button>
										<Button surface="subtle" intent="neutral">Neutral</Button>
										<Button surface="subtle" intent="warning">Warning</Button>
										<Button surface="subtle" intent="info">Info</Button>
									</div>
								</div>

								<!-- Ghost -->
								<div class="flex flex-col gap-3 min-w-fit">
									<h5 class="heading-sm">Ghost</h5>
									<div class="flex flex-col gap-2 items-start">
										<Button surface="ghost" intent="brand">Brand</Button>
										<Button surface="ghost" intent="success">Success</Button>
										<Button surface="ghost" intent="danger">Danger</Button>
										<Button surface="ghost" intent="neutral">Neutral</Button>
										<Button surface="ghost" intent="warning">Warning</Button>
										<Button surface="ghost" intent="info">Info</Button>
									</div>
								</div>

								<!-- Ghost Color -->
								<div class="flex flex-col gap-3 min-w-fit">
									<h5 class="heading-sm">Ghost + Intent</h5>
									<div class="flex flex-col gap-2 items-start">
										<Button surface="ghost-intent" intent="brand">Brand</Button>
										<Button surface="ghost-intent" intent="success">Success</Button>
										<Button surface="ghost-intent" intent="danger">Danger</Button>
										<Button surface="ghost-intent" intent="neutral">Neutral</Button>
										<Button surface="ghost-intent" intent="warning">Warning</Button>
										<Button surface="ghost-intent" intent="info">Info</Button>
									</div>
								</div>
							</div>

							<!-- Sizes & Icon Variations -->
							<div
								class="flex flex-col sm:flex-row flex-wrap gap-x-12 gap-y-10 items-start border-t border-semantic pt-8"
							>
								<!-- Sizes -->
								<div class="flex flex-col gap-3 min-w-fit">
									<h5 class="heading-sm">Sizes</h5>
									<div class="flex gap-4">
										<div class="flex flex-col gap-2 items-start">
											<Button size="sm" intent="brand">Small</Button>
											<Button size="md" intent="brand">Medium</Button>
											<Button size="lg" intent="brand">Large</Button>
										</div>
										<div class="flex flex-col gap-2 items-start">
											<Button size="sm" surface="subtle" intent="brand">Small</Button>
											<Button size="md" surface="subtle" intent="brand">Medium</Button>
											<Button size="lg" surface="subtle" intent="brand">Large</Button>
										</div>
										<div class="flex flex-col gap-2 items-start">
											<Button size="sm" surface="ghost" intent="brand">Small</Button>
											<Button size="md" surface="ghost" intent="brand">Medium</Button>
											<Button size="lg" surface="ghost" intent="brand">Large</Button>
										</div>
									</div>
								</div>

								<!-- Icon Only -->
								<div class="flex flex-col gap-3">
									<h5 class="heading-sm">Icon Only</h5>
									<div class="flex flex-col gap-2 items-start">
										<Button size="sm" intent="success" icon="check_circle" />
										<Button size="md" intent="warning" icon="warning" />
										<Button size="lg" intent="brand" icon="diamond" />
									</div>
								</div>

								<!-- Icon and Text -->
								<div class="flex flex-col gap-3">
									<h5 class="heading-sm">Icon and Text</h5>
									<div class="flex flex-col gap-2 items-start">
										<Button size="sm" intent="warning" icon="warning">Warning Alert</Button>
										<Button size="md" intent="danger" icon="dangerous">Delete Item</Button>
										<Button size="lg" intent="info" icon="info">More Information</Button>
									</div>
								</div>
							</div>

							<!-- Binary Actions Row -->
							<div class="flex flex-col gap-4 border-t border-semantic pt-8">
								<div class="flex flex-col gap-1">
									<h5 class="heading-sm">Full Width Binary Actions</h5>
									<p class="text-xs opacity-50">
										Uses <code>interaction-soft</code> (no scale) by default.
									</p>
								</div>
								<div class="flex gap-4 max-w-sm">
									<Button surface="subtle" fullWidth>Cancel</Button>
									<Button intent="brand" fullWidth>Confirm Changes</Button>
								</div>
							</div>
						</div>

						<!-- RIGHT COLUMN: Surface Intent Matrix (50%) -->
						<div class="flex flex-col gap-4 border-l border-semantic pl-8 flex-1 lg:max-w-[50%]">
							<h5 class="heading-sm pb-2">Surface Intent Matrix</h5>

							<div class="flex flex-row flex-wrap gap-x-12 gap-y-10 pb-4">
								{#each [{ surface: 'accent', label: 'Accent' }, { surface: 'subtle', label: 'Subtle' }, { surface: 'ghost', label: 'Ghost' }, { surface: 'ghost', label: 'Ghost + Text Intent', useTextIntent: true }] as { surface, label, useTextIntent }}
									<div class="flex flex-col gap-4">
										<div class="flex flex-col gap-1">
											<h6
												class="text-[10px] font-bold opacity-70 uppercase tracking-widest border-b border-semantic/50 pb-1"
											>
												{label}
											</h6>

											<!-- Header Labels per Surface Block -->
											<div class="flex gap-2 text-[9px] font-bold opacity-40 uppercase pt-2">
												<div class="w-[72px] text-center">Default</div>
												<div class="w-[72px] text-center">Hover</div>
												<div class="w-[72px] text-center">Active</div>
											</div>
										</div>

										<div class="flex flex-col gap-2">
											{#each ['neutral', 'brand', 'success', 'danger', 'warning', 'info'] as intent}
												<div class="flex gap-2 items-center">
													<!-- Samples -->
													<div
														class="surface-{surface} intent-{intent} {useTextIntent
															? 'text-intent'
															: ''} w-[72px] h-10 rounded flex items-center justify-center caption-md shape-box-sm shadow-sm border border-gray-400/10 transition-colors duration-200"
														title="{intent} Base"
													>
														{intent}
													</div>
													<div
														class="surface-{surface} intent-{intent} {useTextIntent
															? 'text-intent'
															: ''} w-[72px] h-10 rounded flex items-center justify-center caption-md shape-box-sm shadow-sm border border-gray-400/10"
														style="background-color: var(--semantic-bg-hover);"
														title="{intent} Hover"
													>
														{intent}
													</div>
													<div
														class="surface-{surface} intent-{intent} {useTextIntent
															? 'text-intent'
															: ''} w-[72px] h-10 rounded flex items-center justify-center caption-md shape-box-sm shadow-sm border border-gray-400/10"
														style="background-color: var(--semantic-bg-active);"
														title="{intent} Active"
													>
														{intent}
													</div>
												</div>
											{/each}
										</div>
									</div>
								{/each}
							</div>
						</div>
					</div>
				</div>
			</article>

			<article>
				<div class="shape-box-lg p-shape-box surface-base border w-full h-fit flex flex-col gap-8">
					<div class="flex flex-col gap-1">
						<h5 class="heading-md">Surface & Intent Engine</h5>
						<p class="body-sm text-content">
							The foundational layering system and semantic color-mix distributions.
						</p>
					</div>

					<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-8">
						<!-- 1. App Level -->
						<div id="column1" class="surface-app shape-box-md p-shape-box *:interactive">
							<div class="pb-4">
								<h5>Surface App</h5>
								<p class="text-fluent">Fluent</p>
								<p class="text-content">Content</p>
								<p class="text-spot">Spot</p>
							</div>
							<div class="flex flex-col gap-4">
								<div class="surface-sunken shape-box-sm p-shape-box">Surface Sunken</div>
								<div class="surface-base shape-box-sm p-shape-box">Surface Base</div>
								<div class="surface-elevated shape-box-sm p-shape-box">Surface Elevated</div>
								<div class="surface-accent shape-box-sm p-shape-box">Surface Accent</div>
								<div class="surface-subtle shape-box-sm p-shape-box">Surface Subtle</div>
								<div class="surface-ghost intent-danger shape-box-sm p-shape-box">
									Surface Ghost
								</div>
								<div
									class="surface-ghost intent-danger text-spot interactive shape-box-sm p-shape-box"
									aria-disabled="true"
								>
									Surface Ghost Disabled
								</div>
								<div class="interactive shape-box-sm p-shape-box" aria-disabled="true">
									Interactive Disabled
								</div>
							</div>
						</div>

						<!-- 2. Sunken Level -->
						<div id="column2" class="surface-sunken shape-box-md p-shape-box *:interactive">
							<div class="pb-4">
								<h5>Surface Sunken</h5>
								<p class="text-fluent">Fluent</p>
								<p class="text-content">Content</p>
								<p class="text-spot">Spot</p>
							</div>
							<div class="flex flex-col gap-4">
								<div class="surface-app shape-box-sm p-shape-box">Surface App</div>
								<div class="surface-base shape-box-sm p-shape-box">Surface Base</div>
								<div class="surface-elevated shape-box-sm p-shape-box">Surface Elevated</div>
								<div class="surface-accent shape-box-sm p-shape-box">Surface Accent</div>
								<div class="surface-subtle shape-box-sm p-shape-box">Surface Subtle</div>
								<div class="surface-ghost intent-danger text-spot shape-box-sm p-shape-box">
									Surface Ghost
								</div>
								<div
									class="surface-ghost intent-danger text-spot interactive shape-box-sm p-shape-box"
									aria-disabled="true"
								>
									Surface Ghost Disabled
								</div>
								<div class="interactive shape-box-sm p-shape-box" aria-disabled="true">
									Interactive Disabled
								</div>
							</div>
						</div>

						<!-- 3. Base Level (New) -->
						<div id="column3" class="surface-base shape-box-md p-shape-box *:interactive">
							<div class="pb-4">
								<h5>Surface Base</h5>
								<p class="text-fluent">Fluent</p>
								<p class="text-content">Content</p>
								<p class="text-spot">Spot</p>
							</div>
							<div class="flex flex-col gap-4">
								<div class="surface-app shape-box-sm p-shape-box">Surface App</div>
								<div class="surface-sunken shape-box-sm p-shape-box">Surface Sunken</div>
								<div class="surface-elevated shape-box-sm p-shape-box">Surface Elevated</div>
								<div class="surface-accent shape-box-sm p-shape-box">Surface Accent</div>
								<div class="surface-subtle shape-box-sm p-shape-box">Surface Subtle</div>
								<div class="surface-ghost intent-danger text-spot shape-box-sm p-shape-box">
									Surface Ghost
								</div>
								<div
									class="surface-ghost intent-danger text-spot interactive shape-box-sm p-shape-box"
									aria-disabled="true"
								>
									Surface Ghost Disabled
								</div>
								<div class="interactive shape-box-sm p-shape-box" aria-disabled="true">
									Interactive Disabled
								</div>
							</div>
						</div>

						<!-- 4. Elevated Level -->
						<div id="column4" class="surface-elevated shape-box-md p-shape-box *:interactive">
							<div class="pb-4">
								<h5>Surface Elevated</h5>
								<p class="text-fluent">Fluent</p>
								<p class="text-content">Content</p>
								<p class="text-spot">Spot</p>
							</div>
							<div class="flex flex-col gap-4">
								<div class="surface-app shape-box-sm p-shape-box">Surface App</div>
								<div class="surface-sunken shape-box-sm p-shape-box">Surface Sunken</div>
								<div class="surface-base shape-box-sm p-shape-box">Surface Base</div>
								<div class="surface-accent shape-box-sm p-shape-box">Surface Accent</div>
								<div class="surface-subtle shape-box-sm p-shape-box">Surface Subtle</div>
								<div class="surface-ghost intent-danger text-spot shape-box-sm p-shape-box">
									Surface Ghost
								</div>
								<div
									class="surface-ghost intent-danger text-spot interactive shape-box-sm p-shape-box"
									aria-disabled="true"
								>
									Surface Ghost Disabled
								</div>
								<div class="interactive shape-box-sm p-shape-box" aria-disabled="true">
									Interactive Disabled
								</div>
							</div>
						</div>

						<!-- 5. Subtle Level -->
						<div
							id="column5"
							class="surface-subtle intent-neutral shape-box-md p-shape-box *:interactive"
						>
							<div class="pb-4">
								<h5>Surface Subtle</h5>
								<p class="text-fluent">Fluent</p>
								<p class="text-content">Content</p>
								<p class="text-spot">Spot</p>
							</div>
							<div class="flex flex-col gap-4">
								<div class="surface-app shape-box-sm p-shape-box">Surface App</div>
								<div class="surface-sunken shape-box-sm p-shape-box">Surface Sunken</div>
								<div class="surface-base shape-box-sm p-shape-box">Surface Base</div>
								<div class="surface-elevated shape-box-sm p-shape-box">Surface Elevated</div>
								<div class="surface-accent shape-box-sm p-shape-box">Surface Accent</div>
								<div class="surface-ghost shape-box-sm p-shape-box">Surface Ghost</div>
								<div
									class="surface-ghost interactive shape-box-sm p-shape-box"
									aria-disabled="true"
								>
									Surface Ghost Disabled
								</div>
								<div class="interactive shape-box-sm p-shape-box" aria-disabled="true">
									Interactive Disabled
								</div>
							</div>
						</div>
						<!-- 6. Accent Level -->
						<div
							id="column6"
							class="surface-accent intent-neutral shape-box-md p-shape-box *:interactive"
						>
							<div class="pb-4">
								<h5>Surface Accent</h5>
								<p class="text-fluent">Fluent</p>
								<p class="text-content">Content</p>
								<p class="text-spot">Spot</p>
							</div>
							<div class="flex flex-col gap-4">
								<div class="surface-app shape-box-sm p-shape-box">Surface App</div>
								<div class="surface-sunken shape-box-sm p-shape-box">Surface Sunken</div>
								<div class="surface-base shape-box-sm p-shape-box">Surface Base</div>
								<div class="surface-elevated shape-box-sm p-shape-box">Surface Elevated</div>
								<div class="surface-subtle shape-box-sm p-shape-box">Surface Subtle</div>
								<div class="surface-ghost shape-box-sm p-shape-box">Surface Ghost</div>
								<div
									class="surface-ghost interactive shape-box-sm p-shape-box"
									aria-disabled="true"
								>
									Surface Ghost Disabled
								</div>
								<div class="interactive shape-box-sm p-shape-box" aria-disabled="true">
									Interactive Disabled
								</div>
							</div>
						</div>
					</div>
				</div>
			</article>
		</main>

		<!-- Right Sidebar -->
		<aside
			class="fixed top-24 right-0 bottom-0 w-80 border-l surface-elevated transition-transform duration-300 z-20 flex flex-col shadow-xl"
			class:translate-x-full={!showCustomizer}
			class:translate-x-0={showCustomizer}
		>
			<div class="surface-elevated flex items-center justify-between p-4 border-b shrink-0">
				<h3 class="heading-sm">Customizer</h3>
				<Button surface="ghost" size="sm" intent="danger" onclick={() => (showCustomizer = false)}
					>✕</Button
				>
			</div>

			<div class="flex-1 overflow-y-auto p-4 custom-scrollbar">
				<ThemeCustomizer />
			</div>
		</aside>
	</div>
</div>
