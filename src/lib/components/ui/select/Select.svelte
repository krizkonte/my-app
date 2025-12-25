<script lang="ts">
	import { Select } from 'bits-ui';
	import { cn } from '$lib/utils/cn';
	import { Icon } from '$lib/components/ui/icon';

	let {
		items = [],
		value = $bindable(''),
		placeholder = 'Select an option',
		disabled = false,
		class: className,
		...restProps
	} = $props<{
		items: { value: string; label: string; disabled?: boolean }[];
		value?: string;
		placeholder?: string;
		disabled?: boolean;
		class?: string;
		[key: string]: any;
	}>();

	const selectedLabel = $derived(
		items.find((i: { value: string }) => i.value === value)?.label ?? placeholder
	);
</script>

<Select.Root type="single" bind:value {disabled}>
	<Select.Trigger
		class={cn(
			'shape-input-md surface-base border interactive interaction-soft flex h-10 w-full items-center justify-between text-sm placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50 [&>span]:line-clamp-1',
			className
		)}
		{...restProps}
	>
		<span class="select-none">{selectedLabel}</span>
		<Icon name="expand_more" size="sm" class="opacity-50" />
	</Select.Trigger>
	<Select.Portal>
		<Select.Content
			class="shape-menu p-shape-menu surface-elevated relative z-50 w-(--bits-select-anchor-width) border shadow-md"
			sideOffset={4}
		>
			<!-- Botão Up flutuante no topo -->
			<Select.ScrollUpButton
				class="shape-menu-item p-shape-menu-item absolute top-0 left-0 right-0 z-10 flex items-center justify-center py-1 bg-linear-to-b from-(--semantic-bg) to-transparent pointer-events-auto"
			>
				<Icon name="expand_less" size="sm" class="opacity-70" />
			</Select.ScrollUpButton>

			<Select.Viewport class="custom-scrollbar max-h-80 overflow-y-auto">
				{#each items as item (item.value)}
					<Select.Item
						value={item.value}
						disabled={item.disabled}
						class="shape-menu-item p-shape-menu-item surface-ghost text-fluent interactive relative flex w-full cursor-default select-none items-center py-1.5 pl-8 pr-2 text-sm outline-none data-disabled:pointer-events-none data-disabled:opacity-50"
					>
						{#snippet children({ selected })}
							{#if selected}
								<div class="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
									<Icon name="check" size="sm" />
								</div>
							{/if}
							<span class="truncate block w-full min-w-0">{item.label}</span>
						{/snippet}
					</Select.Item>
				{/each}
			</Select.Viewport>

			<!-- Botão Down flutuante no fundo -->
			<Select.ScrollDownButton
				class="shape-menu-item p-shape-menu-item absolute bottom-0 left-0 right-0 z-10 flex items-center justify-center py-1 bg-linear-to-t from-(--semantic-bg) to-transparent pointer-events-auto"
			>
				<Icon name="expand_more" size="sm" class="opacity-70" />
			</Select.ScrollDownButton>
		</Select.Content>
	</Select.Portal>
</Select.Root>
