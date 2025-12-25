<script lang="ts">
	import { Button } from 'bits-ui';
	import { cn } from '$lib/utils/cn';
	import { Icon } from '$lib/components/ui/icon';
	import type { Snippet } from 'svelte';

	type ButtonProps = Button.RootProps & {
		surface?: 'accent' | 'ghost' | 'ghost-intent' | 'subtle';
		intent?: 'brand' | 'danger' | 'success' | 'warning' | 'info' | 'neutral';
		size?: 'sm' | 'md' | 'lg';
		fullWidth?: boolean;
		/** Material Icons name for left-aligned or icon-only button */
		icon?: string;
		children?: Snippet;
	};

	let {
		class: className,
		surface = 'accent',
		intent,
		size = 'md',
		fullWidth = false,
		icon,
		ref = $bindable(null),
		children,
		...restProps
	}: ButtonProps = $props();

	// Determine button content type
	const isIconOnly = $derived(icon && !children);
	const hasIconAndText = $derived(icon && children);

	const baseClasses =
		'interactive inline-flex items-center justify-center whitespace-nowrap select-none transition-all';

	const surfaceClasses = {
		accent: 'surface-accent',
		ghost: 'surface-ghost',
		'ghost-intent': 'surface-ghost text-intent',
		subtle: 'surface-subtle'
	};

	const intentClasses = {
		brand: 'intent-brand',
		danger: 'intent-danger',
		success: 'intent-success',
		warning: 'intent-warning',
		info: 'intent-info',
		neutral: 'intent-neutral'
	};

	// Icon-only buttons are square; icon+text have asymmetric padding; text-only have symmetric padding
	const sizeClasses = $derived({
		sm: cn(
			'shape-button-sm',
			isIconOnly
				? 'size-8 button-text-md'
				: hasIconAndText
					? 'h-8 pl-2 pr-3 gap-1.5 button-text-md'
					: 'h-8 px-3 gap-1.5 button-text-md'
		),
		md: cn(
			'shape-button-md',
			isIconOnly
				? 'size-10 button-text-md'
				: hasIconAndText
					? 'h-10 pl-2 pr-3 gap-2 button-text-md'
					: 'h-10 px-3 gap-2 button-text-md'
		),
		lg: cn(
			'shape-button-lg',
			isIconOnly
				? 'size-12 button-text-lg'
				: hasIconAndText
					? 'h-12 pl-2 pr-3 gap-2 button-text-lg'
					: 'h-12 px-4 gap-2 button-text-lg'
		)
	});

	// Map button size to icon size
	const iconSizeMap = {
		sm: 'md' as const,
		md: 'md' as const,
		lg: 'lg' as const
	};
</script>

<Button.Root
	bind:ref
	class={cn(
		baseClasses,
		fullWidth ? 'interaction-soft' : 'interaction-bouncy',
		surfaceClasses[surface],
		intent && intentClasses[intent],
		sizeClasses[size],
		fullWidth && 'w-full',
		className
	)}
	{...restProps}
>
	{#if icon}
		<Icon name={icon} size={iconSizeMap[size]} />
	{/if}
	{#if children}
		{@render children()}
	{/if}
</Button.Root>
