<script lang="ts">
	import { fade } from 'svelte/transition';
	import { calcularColorTexto } from '$lib/utils/contrast';

	let {
		startDay = $bindable<number | null>(null),
		endDay = $bindable<number | null>(null),
		color = '#d169ff',
		allowPast = false,
		allowFuture = true,
		month = $bindable(new Date().getMonth()),
		year = $bindable(new Date().getFullYear()),
		minDate = '',
		maxDate = '',
		required = false,
		disabled = false,
		placeholder = 'Selecciona una fecha',
		autoClose = true,
		width = 100,
		onchange
	}: {
		startDay?: number | null;
		endDay?: number | null;
		color?: string;
		allowPast?: boolean;
		allowFuture?: boolean;
		month?: number;
		year?: number;
		minDate?: string;
		maxDate?: string;
		required?: boolean;
		disabled?: boolean;
		placeholder?: string;
		autoClose?: boolean;
		width?: number;
		onchange?: (range: { startDay: number | null; endDay: number | null; month: number; year: number }) => void;
	} = $props();

	const meses = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
	const anios = Array.from({ length: 11 }, (_, i) => 2020 + i);

	let open = $state(false);
	let colorTextoRango = $derived(calcularColorTexto(color));

	function pad(n: number): string {
		return n < 10 ? '0' + n : '' + n;
	}

	let textoMostrar = $derived.by(() => {
		if (startDay !== null && endDay !== null) {
			const anioStr = String(year).slice(-2);
			const mesStr = pad(month + 1);
			return `${pad(startDay)}/${mesStr}/${anioStr}-${pad(endDay)}/${mesStr}/${anioStr}`;
		}
		if (startDay !== null) {
			const anioStr = String(year).slice(-2);
			const mesStr = pad(month + 1);
			return `${pad(startDay)}/${mesStr}/${anioStr}`;
		}
		return placeholder;
	});

	function toggleDropdown() {
		if (disabled) return;
		open = !open;
	}

	function seleccionarDia(dia: number) {
		const hoy = new Date();
		const hoyInicio = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate());
		const fechaCelda = new Date(year, month, dia);
		const esPasada = fechaCelda < hoyInicio;
		const esFutura = fechaCelda > hoyInicio;
		if ((esPasada && !allowPast) || (esFutura && !allowFuture)) return;

		if (startDay !== null && endDay !== null) {
			startDay = dia;
			endDay = null;
		} else if (startDay === null) {
			startDay = dia;
		} else {
			if (dia < startDay) {
				endDay = startDay;
				startDay = dia;
			} else if (dia === startDay) {
				startDay = null;
			} else {
				endDay = dia;
			}
		}
		onchange?.({ startDay, endDay, month, year });
		if (autoClose && startDay !== null && endDay !== null) {
			open = false;
		}
	}

	function getDiasEnMes(m: number, a: number): number {
		return new Date(a, m + 1, 0).getDate();
	}

	let diasEnMes = $derived(getDiasEnMes(month, year));
</script>

<div class="ir-wrapper" style="width: {width}%;">
	<div
		class="ir-trigger"
		class:ir-disabled={disabled}
		onclick={toggleDropdown}
		role="button"
		tabindex="0"
		onkeydown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleDropdown(); } }}
	>
		<span class="ir-trigger-text" class:ir-placeholder={startDay === null && endDay === null}>
			{textoMostrar}
		</span>
		<span class="icono-calendario-svg">
			<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
				<rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
				<line x1="16" y1="2" x2="16" y2="6"></line>
				<line x1="8" y1="2" x2="8" y2="6"></line>
				<line x1="3" y1="10" x2="21" y2="10"></line>
			</svg>
		</span>
	</div>

	{#if open}
		<div class="ir-dropdown" transition:fade={{ duration: 150 }}>
			<div class="ir-nav-row">
				<div class="mini-sel-container">
					<select class="mini-sel-nav" bind:value={month} {disabled}>
						{#each meses as mes, i}
							<option value={i}>{mes}</option>
						{/each}
					</select>
					<span class="arrow-icon">▼</span>
				</div>
				<div class="mini-sel-container">
					<select class="mini-sel-nav" bind:value={year}>
						{#each anios as anio}
							<option value={anio}>{anio}</option>
						{/each}
					</select>
					<span class="arrow-icon">▼</span>
				</div>
			</div>

			<div class="calendario-mini-nav">
				<div class="bloque-fecha">
					<span class="label-f">Desde</span>
					<span class="valor-f">
						{startDay ? (startDay < 10 ? '0' + startDay : startDay) : '__'}/{month + 1 < 10 ? '0' + (month + 1) : month + 1}/{year}
					</span>
				</div>
				<div class="bloque-fecha">
					<span class="label-f">Hasta</span>
					<span class="valor-f">
						{endDay ? (endDay < 10 ? '0' + endDay : endDay) : '__'}/{month + 1 < 10 ? '0' + (month + 1) : month + 1}/{year}
					</span>
				</div>
			</div>

			<div class="grid-dias-range">
				{#each ['L', 'M', 'M', 'J', 'V', 'S', 'D'] as d}
					<div class="dia-label-head">{d}</div>
				{/each}
				{#each Array(diasEnMes) as _, i}
					{@const dia = i + 1}
					{@const esExtremo = dia === startDay || dia === endDay}
					{@const estaEnRango = endDay !== null && startDay !== null && dia > startDay && dia < endDay}
					{@const hoy = new Date()}
					{@const hoyInicio = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate())}
					{@const fechaCelda = new Date(year, month, dia)}
					{@const esPasada = fechaCelda < hoyInicio}
					{@const esFutura = fechaCelda > hoyInicio}
					{@const bloqueado = (esPasada && !allowPast) || (esFutura && !allowFuture)}
					<button
						class="dia-celda"
						class:rango-activo={estaEnRango || esExtremo}
						class:punto-fijo={esExtremo}
						class:fecha-bloqueada={bloqueado}
						disabled={bloqueado}
						style="--rango-color: {color}; --texto-dinamico: {esExtremo ? colorTextoRango : 'inherit'}; aspect-ratio: 1; border-radius: 50% !important; opacity: {bloqueado ? 0.3 : 1}; cursor: {bloqueado ? 'not-allowed' : 'pointer'};"
						onclick={() => seleccionarDia(dia)}
					>
						{dia < 10 ? '0' + dia : dia}
					</button>
				{/each}
			</div>
		</div>
	{/if}
</div>

<style>
	.ir-wrapper {
		position: relative;
		width: 100%;
	}

	.ir-trigger {
		display: flex;
		justify-content: space-between;
		align-items: center;
		background-color: #ffffff;
		border: 1px solid #cccccc;
		border-radius: 10px;
		padding: 10px 14px;
		width: 100%;
		box-sizing: border-box;
		font-family: sans-serif;
		cursor: pointer;
		transition: border-color 0.2s;
	}
	.ir-trigger:hover {
		border-color: #999999;
	}
	.ir-trigger.ir-disabled {
		opacity: 0.5;
		cursor: not-allowed;
	}

	.ir-trigger-text {
		color: #333333;
		font-size: 14px;
		font-weight: 500;
	}
	.ir-trigger-text.ir-placeholder {
		color: #999999;
		font-weight: 400;
	}

	.icono-calendario-svg {
		color: #888888;
		display: flex;
		align-items: center;
		flex-shrink: 0;
		margin-left: 8px;
	}

	.ir-dropdown {
		position: absolute;
		top: calc(100% + 8px);
		left: 0;
		right: 0;
		z-index: 1000;
		background: white;
		border: 1px solid #e5e5e5;
		border-radius: 24px;
		padding: 20px;
		box-shadow: 0 12px 40px rgba(0, 0, 0, 0.12);
	}

	.ir-nav-row {
		display: flex;
		gap: 10px;
		width: 100%;
		margin-bottom: 15px;
	}

	.mini-sel-container {
		flex: 1;
		position: relative;
		display: flex;
		align-items: center;
		background: #f0f0f0;
		border-radius: 10px;
		overflow: hidden;
	}

	.mini-sel-nav {
		width: 100%;
		background: transparent;
		border: none;
		padding: 8px 12px;
		font-size: 0.8rem;
		font-weight: 600;
		cursor: pointer;
		appearance: none;
		outline: none;
		color: #333;
	}

	.arrow-icon {
		position: absolute;
		right: 10px;
		font-size: 0.6rem;
		color: #888;
		pointer-events: none;
	}

	.calendario-mini-nav {
		display: flex;
		gap: 10px;
		margin-bottom: 15px;
	}

	.bloque-fecha {
		display: flex;
		flex-direction: column;
		align-items: center;
		flex: 1;
	}

	.label-f {
		font-size: 11px;
		color: #8c8c8c;
		font-weight: 600;
		margin-bottom: 2px;
	}

	.valor-f {
		font-size: 13.5px;
		color: #222222;
		font-weight: 500;
		font-family: sans-serif;
	}

	.grid-dias-range {
		display: grid;
		grid-template-columns: repeat(7, 1fr);
		text-align: center;
	}

	.dia-label-head {
		font-size: 0.7rem;
		font-weight: bold;
		color: #bbb;
		margin-bottom: 10px;
	}

	.dia-celda {
		padding: 10px 0;
		font-size: 0.8rem;
		color: #555;
		background: transparent;
		border: none;
		cursor: pointer;
		transition: 0.2s;
	}

	.dia-celda.rango-activo {
		background-color: #d9cece;
	}

	.dia-celda.punto-fijo {
		background-color: var(--rango-color) !important;
		color: var(--texto-dinamico) !important;
		font-weight: bold;
		border-radius: 50%;
		aspect-ratio: 1;
	}
</style>
