<script lang="ts">
	interface Props {
		fadingOut?: boolean;
	}

	let { fadingOut = false }: Props = $props();
</script>

<div class="theme-loader" class:fading-out={fadingOut} aria-hidden={fadingOut}>
	<div class="spinner"></div>
</div>

<style>
	:global(:root) {
		--loader-fade-duration: 200ms;
		--loader-fade-easing: ease-out;
		--loader-z-index: 9999;
	}

	.theme-loader {
		position: fixed;
		inset: 0;
		z-index: var(--loader-z-index);
		display: flex;
		align-items: center;
		justify-content: center;
		background-color: white;
		color: black;
		transition:
			opacity var(--loader-fade-duration) var(--loader-fade-easing),
			visibility var(--loader-fade-duration) var(--loader-fade-easing);
		opacity: 1;
		visibility: visible;
	}

	.theme-loader.fading-out {
		opacity: 0;
		visibility: hidden;
		pointer-events: none;
	}

	/* Dark mode preference via Media Query */
	@media (prefers-color-scheme: dark) {
		.theme-loader {
			background-color: black;
			color: white;
		}
	}

	.spinner {
		width: 48px;
		height: 48px;
		border: 4px solid currentColor;
		border-bottom-color: transparent;
		border-radius: 50%;
		display: inline-block;
		box-sizing: border-box;
		animation: rotation 1s linear infinite;
	}

	@keyframes rotation {
		0% {
			transform: rotate(0deg);
		}
		100% {
			transform: rotate(360deg);
		}
	}
</style>
