<script lang="ts">
	import { fade } from 'svelte/transition';

	let {
		items = [],
		multiple = false,
		searchable = true,
		width = 100,
		selected = $bindable<string | string[] | null>(null),
		placeholder = 'Seleccione...',
		required = false,
		disabled = false,
		maxSelections = 0,
		minSelections = 0,
		allowClear = true,
		onchange
	}: {
		items?: Array<{ id: number | string; label: string }>;
		multiple?: boolean;
		searchable?: boolean;
		width?: number;
		selected?: string | string[] | null;
		placeholder?: string;
		required?: boolean;
		disabled?: boolean;
		maxSelections?: number;
		minSelections?: number;
		allowClear?: boolean;
		onchange?: (selected: string | string[] | null) => void;
	} = $props();

	let open = $state(false);
	let valorBusqueda = $state('');

	function toggleOpen() {
		if (!disabled) open = !open;
	}

	function selectAndClose(opcion: { id: number | string; label: string }) {
		seleccionarOpcion(opcion);
		if (!multiple) open = false;
	}

	// Normalizar selected para múltiple
	let seleccionMultiple = $derived.by(() => {
		if (multiple) {
			if (Array.isArray(selected)) return selected;
			return [];
		}
		return [];
	});

	let seleccionSimple = $derived.by(() => {
		if (!multiple) {
			if (typeof selected === 'string') return selected;
			return null;
		}
		return null;
	});

	let datosFiltrados = $derived(
		searchable
			? items.filter((d) => d.label.toLowerCase().includes(valorBusqueda.toLowerCase()))
			: items
	);

	let errorSeleccion = $derived(
		(required && (multiple ? (Array.isArray(selected) ? selected.length : 0) === 0 : !selected)) ||
		(multiple && maxSelections > 0 && Array.isArray(selected) && selected.length > maxSelections) ||
		(multiple && minSelections > 0 && Array.isArray(selected) && selected.length < minSelections)
	);

	function seleccionarOpcion(opcion: { id: number | string; label: string }) {
		if (disabled) return;
		if (multiple) {
			const arr = Array.isArray(selected) ? [...selected] : [];
			if (arr.includes(opcion.label)) {
				selected = arr.filter((item) => item !== opcion.label);
			} else {
				if (maxSelections > 0 && arr.length >= maxSelections) return;
				selected = [...arr, opcion.label];
			}
		} else {
			selected = opcion.label;
			valorBusqueda = '';
		}
		onchange?.(selected);
	}

	function eliminarItemSeleccionado(label: string) {
		if (Array.isArray(selected)) {
			selected = selected.filter((item) => item !== label);
			onchange?.(selected);
		}
	}

	function limpiarSeleccion() {
		if (multiple) {
			selected = [];
		} else {
			selected = null;
		}
		valorBusqueda = '';
		onchange?.(selected);
	}
</script>

<div class="ux-select-wrapper" style="width: {width}%; {disabled ? 'opacity: 0.5; pointer-events: none;' : ''}">
	<div class="ux-sel-header" style="min-height: 40px; padding: 5px; flex-wrap: wrap; display: flex; gap: 5px; align-items: center; cursor: pointer;" onclick={toggleOpen} onkeydown={(e) => e.key === 'Enter' && toggleOpen()} role="combobox" aria-expanded={open} tabindex="0">
		{#if multiple}
			{#if seleccionMultiple.length === 0}
				<span style="color: #999; padding: 5px;">{placeholder}</span>
			{:else}
				{#each seleccionMultiple as label}
					<span class="etiqueta-chip" style="background: #e0e0e0; padding: 2px 8px; border-radius: 12px; display: flex; align-items: center; gap: 5px; font-size: 12px;">
						{label}
						<button style="border:none; background:none; cursor:pointer; font-weight:bold;" onclick={(e) => { e.stopPropagation(); eliminarItemSeleccionado(label); }}>×</button>
					</span>
				{/each}
			{/if}
		{:else}
			<span style="padding: 5px;">{seleccionSimple || placeholder}</span>
		{/if}
		<span class="ux-sel-arrow" style="margin-left: auto; transition: transform 0.2s; transform: rotate({open ? '180deg' : '0deg'});">▼</span>
	</div>

	{#if open}
		<div class="ux-sel-content" transition:fade={{ duration: 100 }}>
			{#if searchable}
				<div class="ux-sel-search-field">
					<div style="position: relative; width: 100%; display: flex; align-items: center;">
						<input type="text" placeholder="Filtrar..." bind:value={valorBusqueda} style="padding-left: 10px; width: 100%;" />
					</div>
				</div>
			{/if}

			<div class="ux-sel-options-container">
				{#each datosFiltrados as item}
					<button
						class="ux-sel-item-btn"
						class:is-active={multiple ? seleccionMultiple.includes(item.label) : seleccionSimple === item.label}
						onclick={() => selectAndClose(item)}
					>
						{item.label}
					</button>
				{/each}
				{#if datosFiltrados.length === 0}
					<div class="ux-sel-disabled-msg">Sin resultados</div>
				{/if}
			</div>
		</div>
	{/if}
</div>

<style>
	.ux-select-wrapper {
		background: #ffffff;
		border: 1px solid #e0e0e0;
		border-radius: 14px;
		overflow: hidden;
		box-shadow: 0 8px 25px rgba(0, 0, 0, 0.04);
	}

	.ux-sel-header {
		padding: 14px 18px;
		background: #fff;
		border-bottom: 1px solid #f2f2f2;
		display: flex;
		justify-content: space-between;
		align-items: center;
		font-size: 0.9rem;
		color: #444;
		font-weight: 500;
	}

	.ux-sel-arrow {
		color: #ccc;
		font-size: 0.6rem;
	}

	.ux-sel-content {
		padding: 10px;
		background: #fff;
	}

	.ux-sel-search-field {
		background: #f7f7f7;
		padding: 8px 12px;
		border-radius: 8px;
		margin-bottom: 10px;
		border: 1px solid #eee;
	}

	.ux-sel-search-field input {
		background: transparent;
		border: none;
		outline: none;
		width: 100%;
		font-size: 0.85rem;
		color: #333;
	}

	.ux-sel-options-container {
		max-height: 180px;
		overflow-y: auto;
	}

	.ux-sel-item-btn {
		width: 100%;
		text-align: left;
		padding: 10px 12px;
		border: none;
		background: transparent;
		border-radius: 6px;
		font-size: 0.85rem;
		cursor: pointer;
		display: flex;
		justify-content: space-between;
		color: #555;
		transition: background 0.2s;
	}

	.ux-sel-item-btn:hover {
		background: #f5f5f5;
		color: #000;
	}

	.ux-sel-item-btn.is-active {
		background: #fdf2f9;
		color: #ae6abf;
		font-weight: 600;
	}

	.ux-sel-disabled-msg {
		padding: 20px;
		text-align: center;
		color: #bbb;
		font-size: 0.8rem;
		font-style: italic;
		background: #fafafa;
		border-radius: 8px;
	}
</style>
