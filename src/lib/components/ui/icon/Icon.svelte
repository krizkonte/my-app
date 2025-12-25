<script lang="ts">
	import { cn } from '$lib/utils/cn';
	import { getCurrentTheme } from '$lib/theme/svelte/adapter.svelte';

	type IconProps = {
		/** Material Symbols name (e.g., 'home', 'settings', 'check_circle') */
		name: string;
		/** Size of the icon */
		size?: 'sm' | 'md' | 'lg' | 'xl';

		/** Override text color with semantic intent */
		intent?: 'brand' | 'success' | 'warning' | 'danger' | 'info' | 'neutral';
		/** Apply emphasis styling (more saturated color) */
		emphasis?: boolean;
		/** Disabled state */
		disabled?: boolean;
		/** Inline mode - aligns with text baseline */
		inline?: boolean;
		/** Additional CSS classes */
		class?: string;
		/** Accessibility label for standalone icons */
		label?: string;
		/** Manual fill override (0 or 1) */
		fill?: 0 | 1;
		/** Manual weight override (100-700) */
		weight?: number;
		/** Manual grade override (-25 to 200) */
		grade?: number;
	};

	let {
		name,
		size = 'md',

		intent,
		emphasis = false,
		disabled = false,
		inline = false,
		class: className,
		label,
		fill,
		weight,
		grade
	}: IconProps = $props();

	// Size in pixels
	const sizePx: Record<string, number> = {
		sm: 18,
		md: 24,
		lg: 36,
		xl: 48
	};

	// Determine base configuration from Prop or Brand
	let baseConfig = $derived.by(() => {
		// 1. Theme Defaults (Reactive)
		const theme = getCurrentTheme();
		if (theme) {
			return {
				// Use defaults if theme properties are undefined
				fill: theme.iconFill ?? 0, // Default to Outlined (0)
				weight: theme.iconWeight ?? 400,
				grade: theme.iconGrade ?? 0
			};
		}

		// 2. Fallback
		return { fill: 0, weight: 400, grade: 0 };
	});

	// Resolve final values (Prop overrides > Base Config)
	let effectiveFill = $derived(fill ?? baseConfig.fill);
	let effectiveWeight = $derived(weight ?? baseConfig.weight);
	let effectiveGrade = $derived(grade ?? baseConfig.grade);

	// Optical Size calculation
	let opticalSize = $derived(Math.max(20, Math.min(48, sizePx[size])));

	const intentClasses = {
		brand: 'intent-brand',
		success: 'intent-success',
		warning: 'intent-warning',
		danger: 'intent-danger',
		info: 'intent-info',
		neutral: 'intent-neutral'
	};
</script>

<span
	class={cn(
		`material-symbols-outlined`,
		'leading-none select-none',
		inline ? 'inline-flex align-text-bottom' : 'inline-block',
		// If intent is provided, apply surface-ghost with that intent to set colors
		// If no intent, it inherently inherits text color from parent
		intent && [intentClasses[intent], 'surface-ghost'],
		emphasis && 'text-spot', // Use text-spot for emphasis if needed, but surface-ghost handles main color
		disabled && 'pointer-events-none opacity-40',
		className
	)}
	style="
    font-size: {sizePx[size]}px;
    font-variation-settings: 'FILL' {effectiveFill}, 'wght' {effectiveWeight}, 'GRAD' {effectiveGrade}, 'opsz' {opticalSize};
  "
	aria-hidden={!label}
	aria-label={label}
	role={label ? 'img' : undefined}
>
	{name}
</span>
