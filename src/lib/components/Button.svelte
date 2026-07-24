<script lang="ts">
	import { calcularColorTexto } from '$lib/utils/contrast';

	let {
		text = 'Presionar Aquí',
		variant = 'primario',
		color = '#ae6abf',
		iconLeft = '',
		iconRight = '',
		disabled = false,
		fullWidth = false,
		size = 'md',
		type = 'button',
		onclick
	}: {
		text?: string;
		variant?: 'primario' | 'secundario' | 'info';
		color?: string;
		iconLeft?: string;
		iconRight?: string;
		disabled?: boolean;
		fullWidth?: boolean;
		size?: 'sm' | 'md' | 'lg';
		type?: 'button' | 'submit' | 'reset';
		onclick?: () => void;
	} = $props();

	let colorTextoContraste = $derived(calcularColorTexto(color));

	let estilos = $derived.by(() => {
		const base = 'display: inline-flex; align-items: center; justify-content: center; gap: 10px; font-family: "Afacad Flux", sans-serif; font-weight: 600; border-radius: 12px; cursor: pointer; transition: all 0.3s ease;';
		const sizes = { sm: 'padding: 8px 16px; font-size: 13px;', md: 'padding: 14px 28px; font-size: 16px;', lg: 'padding: 18px 36px; font-size: 18px;' };
		const variantes = {
			primario: `background-color: ${color}; color: ${colorTextoContraste}; border: none;`,
			secundario: `background-color: transparent; color: ${color}; border: 2px solid ${color};`,
			info: `background-color: #f3f4f6; color: #374151; border: 1px solid #d1d5db;`
		};
		return `${base} ${sizes[size] || sizes.md} ${variantes[variant] || variantes.primario} ${fullWidth ? 'width: 100%;' : ''} ${disabled ? 'opacity: 0.5; pointer-events: none;' : ''}`;
	});
</script>

<button class="btn-final" {type} {disabled} style={estilos} onclick={onclick}>
	{#if iconLeft}
		<span style="display: flex; align-items: center;">{@html iconLeft}</span>
	{/if}
	<span>{text}</span>
	{#if iconRight}
		<span style="display: flex; align-items: center;">{@html iconRight}</span>
	{/if}
</button>

<style>
	.btn-final {
		outline: none;
	}
	.btn-final:hover:not(:disabled) {
		box-shadow: 0 4px 14px rgba(0, 0, 0, 0.18);
	}
	.btn-final:active:not(:disabled) {
		filter: brightness(0.85);
	}
	.btn-final:focus-visible {
		outline: 2px solid #ae6abf;
		outline-offset: 2px;
	}
</style>
