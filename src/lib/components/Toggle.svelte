<script lang="ts">
	import { calcularColorTexto } from '$lib/utils/contrast';

	let {
		active = $bindable(false),
		colorOn = '#ae6abf',
		colorOff = '#3f3f46',
		size = 80,
		disabled = false,
		label = '',
		onchange
	}: {
		active?: boolean;
		colorOn?: string;
		colorOff?: string;
		size?: number;
		disabled?: boolean;
		label?: string;
		onchange?: (value: boolean) => void;
	} = $props();

	function toggle() {
		if (disabled) return;
		active = !active;
		onchange?.(active);
	}

	let bolitaColor = $derived(calcularColorTexto(active ? colorOn : colorOff));
	let altura = $derived(size / 2);
	let bolitaSize = $derived(altura - 10);
	let bolitaOffset = $derived(active ? size / 2 + 5 : 5);
</script>

<div class="toggle-wrapper">
	<button
		class="toggle-track"
		style="width: {size}px; height: {altura}px; background-color: {active ? colorOn : colorOff}; {disabled ? 'opacity: 0.5; cursor: not-allowed;' : ''}"
		onclick={toggle}
		{disabled}
	>
		<div
			class="toggle-thumb"
			style="width: {bolitaSize}px; height: {bolitaSize}px; top: 5px; left: {bolitaOffset}px; background-color: {bolitaColor};"
		></div>
	</button>
	{#if label}
		<span class="toggle-label" style="color: {active ? colorOn : '#71717a'};">
			{label}
		</span>
	{/if}
</div>

<style>
	.toggle-wrapper {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 12px;
	}

	.toggle-track {
		position: relative;
		border-radius: 999px;
		border: none;
		cursor: pointer;
		transition: background-color 0.3s;
		box-shadow: 0 2px 8px rgba(0,0,0,0.15);
		padding: 0;
	}
	.toggle-track:hover:not(:disabled) {
		opacity: 0.9;
	}
	.toggle-track:active:not(:disabled) {
		transform: scale(0.95);
	}

	.toggle-thumb {
		position: absolute;
		border-radius: 50%;
		transition: left 0.3s;
		box-shadow: 0 2px 6px rgba(0,0,0,0.2);
	}

	.toggle-label {
		font-size: 0.8rem;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.05em;
		transition: color 0.3s;
	}
</style>
