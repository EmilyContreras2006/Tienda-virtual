<script lang="ts">
	import { fade } from 'svelte/transition';
	import { calcularColorTexto } from '$lib/utils/contrast';
	import Button from './Button.svelte';
	import type { Snippet } from 'svelte';

	let {
		variant = 'base',
		title = 'Título del Modal',
		subtitle = '',
		body = '',
		centered = false,
		buttons = [],
		buttonColor = '#AE6ABF',
		overlayColor = '#000000',
		overlayOpacity = 0.6,
		backgroundColor = '#ffffff',
		customIcon = '',
		visible = $bindable(true),
		onclose,
		onbuttonclick,
		children
	}: {
		variant?: 'base' | 'success' | 'error' | 'info';
		title?: string;
		subtitle?: string;
		body?: string;
		centered?: boolean;
		buttons?: Array<{ texto: string; tipo: string }>;
		buttonColor?: string;
		overlayColor?: string;
		overlayOpacity?: number;
		backgroundColor?: string;
		customIcon?: string;
		visible?: boolean;
		onclose?: () => void;
		onbuttonclick?: (boton: { texto: string; tipo: string }) => void;
		children?: Snippet;
	} = $props();

	let colorTextoBotón = $derived(calcularColorTexto(buttonColor));
	let colorTextoCuerpo = $derived(calcularColorTexto(backgroundColor));
	let esCentrado = $derived(centered || variant !== 'base');

	let fondoOverlayRGBA = $derived.by(() => {
		let hex = overlayColor.replace('#', '');
		if (hex.length !== 6) return 'rgba(0, 0, 0, 0.6)';
		const r = parseInt(hex.substring(0, 2), 16);
		const g = parseInt(hex.substring(2, 4), 16);
		const b = parseInt(hex.substring(4, 6), 16);
		return `rgba(${r}, ${g}, ${b}, ${overlayOpacity})`;
	});

	function cerrar() {
		visible = false;
		onclose?.();
	}
</script>

{#if visible}
	<div class="mdl-overlay" style="background: {fondoOverlayRGBA};" transition:fade={{ duration: 200 }}>
		<div
			class="mdl-contenedor"
			class:mdl-centrado={esCentrado}
			style="background-color: {backgroundColor}; color: {colorTextoCuerpo}; transition: background-color 0.3s ease, color 0.3s ease;"
		>
			<div class="mdl-cerrar-wrapper">
				<Button text="×" variant="info" size="sm" onclick={cerrar} />
			</div>

			{#if variant !== 'base'}
				<div class="mdl-icono-wrapper mdl-ico-{variant}">
					{#if customIcon}
						{@html customIcon}
					{:else if variant === 'success'}
						<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
					{:else if variant === 'error'}
						<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
					{:else if variant === 'info'}
						<svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line><circle cx="12" cy="12" r="10"></circle></svg>
					{/if}
				</div>
			{/if}

			<div class="mdl-textos">
				{#if title}
					<h2 class="mdl-titulo" style="color: currentColor;">{title}</h2>
				{/if}
				{#if subtitle}
					<p class="mdl-subtitulo" style="color: currentColor; opacity: 0.85;">{subtitle}</p>
				{/if}
				{#if body}
					<p class="mdl-cuerpo" style="color: currentColor; opacity: 0.95;">{body}</p>
				{/if}
			</div>

			{#if children}
				<div class="mdl-formulario-ranura" transition:fade={{ duration: 200 }} style="background: transparent; padding: 0; margin-top: 15px; width: 100%; border: none;">
					{@render children()}
				</div>
			{/if}

			{#if buttons.length > 0}
				<div class="mdl-footer" class:mdl-foot-centrado={esCentrado}>
					{#each buttons as boton}
						{#if boton.tipo === 'primario'}
							<button
								class="mdl-btn mdl-btn-primario"
								style="background-color: {buttonColor}; border-color: {buttonColor}; color: {colorTextoBotón}; transition: all 0.3s ease;"
								onclick={() => onbuttonclick?.(boton)}
							>{boton.texto}</button>
						{:else}
							<button
								class="mdl-btn mdl-btn-secundario"
								style="color: {colorTextoCuerpo}; border-color: {colorTextoCuerpo}55; background: transparent;"
								onclick={() => onbuttonclick?.(boton)}
							>{boton.texto}</button>
						{/if}
					{/each}
				</div>
			{/if}
		</div>
	</div>
{/if}

<style>
	.mdl-overlay {
		position: fixed;
		inset: 0;
		display: flex;
		align-items: center;
		justify-content: center;
		z-index: 9999;
	}

	.mdl-contenedor {
		width: 100%;
		max-width: 460px;
		border-radius: 24px;
		padding: 2.2rem;
		box-shadow: 0 20px 40px rgba(0, 0, 0, 0.25);
		position: relative;
		display: flex;
		flex-direction: column;
		box-sizing: border-box;
		color: #222222;
		font-family: 'Segoe UI', sans-serif;
		text-align: left;
		align-items: flex-start;
		transition: all 0.2s ease-in-out;
	}

	.mdl-contenedor.mdl-centrado {
		text-align: center;
		align-items: center;
	}

	.mdl-cerrar-wrapper {
		position: absolute;
		top: 16px;
		right: 18px;
		z-index: 1;
	}
	.mdl-cerrar-wrapper :global(.btn-final) {
		min-width: 0 !important;
		padding: 4px 10px !important;
		font-size: 1.1rem !important;
		line-height: 1 !important;
		border-radius: 8px !important;
	}

	.mdl-icono-wrapper {
		width: 56px;
		height: 56px;
		border-radius: 50%;
		display: flex;
		align-items: center;
		justify-content: center;
		margin-bottom: 1.2rem;
	}
	.mdl-ico-success {
		background-color: #e6f7ed;
		color: #24b45e;
	}
	.mdl-ico-error {
		background-color: #fdecee;
		color: #ef4444;
	}
	.mdl-ico-info {
		background-color: #fef7e7;
		color: #f59e0b;
	}

	.mdl-textos {
		width: 100%;
	}
	.mdl-titulo {
		font-size: 1.35rem;
		font-weight: 700;
		margin: 0 0 6px 0;
		color: #111111;
	}
	.mdl-subtitulo {
		font-size: 0.9rem;
		color: #666666;
		margin: 0 0 12px 0;
		font-weight: 500;
	}
	.mdl-cuerpo {
		font-size: 0.88rem;
		color: #555555;
		margin: 0 0 1.5rem 0;
		line-height: 1.5;
	}
	.mdl-formulario-ranura {
		width: 100%;
		border-radius: 12px;
		box-sizing: border-box;
	}
	.mdl-footer {
		width: 100%;
		display: flex;
		gap: 12px;
		justify-content: flex-end;
		margin-top: auto;
	}
	.mdl-footer.mdl-foot-centrado {
		justify-content: center;
	}
	.mdl-btn {
		padding: 10px 22px;
		font-size: 0.85rem;
		font-weight: bold;
		border-radius: 10px;
		cursor: pointer;
		transition: all 0.15s ease;
		min-width: 90px;
		text-transform: capitalize;
	}
	.mdl-btn-primario {
		background-color: #ae6abf;
		color: #ffffff;
		border: none;
	}
	.mdl-btn-primario:hover {
		filter: brightness(0.85);
	}
	.mdl-btn-secundario {
		background-color: #ffffff;
		color: #555555;
		border: 1.5px solid #cccccc;
	}
	.mdl-btn-secundario:hover {
		background-color: #f5f5f5;
		border-color: #999999;
		color: #222222;
	}
</style>
