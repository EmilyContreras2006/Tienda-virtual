<script lang="ts">
	import { fade } from 'svelte/transition';

	let {
		value = $bindable(''),
		placeholder = 'Escribe aquí...',
		type = 'alphanumeric',
		allowSpecialChars = true,
		minLength = 0,
		maxLength = 100,
		pattern = '',
		patternMessage = 'Formato inválido',
		errorMessage = 'Dato inválido',
		width = 100,
		paddingY = 14,
		required = false,
		disabled = false,
		readonly = false,
		autocomplete = 'off',
		name = '',
		showCharCount = true,
		oninput
	}: {
		value?: string;
		placeholder?: string;
		type?: 'alphanumeric' | 'text' | 'number' | 'email' | 'url' | 'tel';
		allowSpecialChars?: boolean;
		minLength?: number;
		maxLength?: number;
		pattern?: string;
		patternMessage?: string;
		errorMessage?: string;
		width?: number;
		paddingY?: number;
		required?: boolean;
		disabled?: boolean;
		readonly?: boolean;
		autocomplete?: string;
		name?: string;
		showCharCount?: boolean;
		oninput?: (value: string) => void;
	} = $props();

	function manejarEntrada(evento: Event) {
		const elemento = evento.target as HTMLInputElement;
		let valorActual = elemento.value;
		if (type === 'text') {
			const textoLimpio = valorActual.replace(/[0-9]/g, '');
			value = textoLimpio;
			elemento.value = textoLimpio;
		} else if (type === 'number') {
			const soloNumeros = valorActual.replace(/[^0-9]/g, '');
			value = soloNumeros;
			elemento.value = soloNumeros;
		} else {
			value = valorActual;
		}
		oninput?.(value);
	}

	let errorTipo = $derived(
		(type === 'number' && /\D/.test(value)) || (type === 'text' && /[0-9]/.test(value))
	);
	let errorEspeciales = $derived(!allowSpecialChars && /[^a-zA-Z0-9 ]/.test(value));
	let errorMin = $derived(value.length > 0 && value.length < minLength);
	let errorMax = $derived(value.length > maxLength);
	let errorRequired = $derived(required && value.length === 0);
	let errorPattern = $derived(pattern !== '' && value.length > 0 && !new RegExp(pattern).test(value));
	let hayCualquierError = $derived(
		errorTipo || errorEspeciales || errorMin || errorMax || errorRequired || errorPattern
	);

	let mensajeAMostrar = $derived.by(() => {
		if (errorRequired) return 'Este campo es requerido';
		if (errorMin) return `Campo inválido (mín. ${minLength})`;
		if (errorMax) return `Máximo ${maxLength} caracteres`;
		if (errorPattern) return patternMessage;
		if (errorTipo) return type === 'number' ? 'Solo números' : type === 'email' ? 'Email inválido' : type === 'url' ? 'URL inválida' : 'Solo texto';
		if (errorEspeciales) return 'Sin caracteres especiales';
		return errorMessage;
	});
</script>

<div class="comp-input-wrapper">
	{#if showCharCount}
		<div class="info-superior-input">
			<span class="char-count-final" class:text-red={errorMax}>
				{value.length} caracteres detectados
			</span>
		</div>
	{/if}

	{#if hayCualquierError && value.length > 0}
		<div class="error-tooltip-figma" transition:fade={{ duration: 150 }}>
			<div class="error-icono-circular">
				<svg
					xmlns="http://www.w3.org/2000/svg"
					width="12"
					height="12"
					viewBox="0 0 24 24"
					fill="none"
					stroke="#ffffff"
					stroke-width="3"
					stroke-linecap="round"
					stroke-linejoin="round"
				>
					<line x1="18" y1="6" x2="6" y2="18"></line>
					<line x1="6" y1="6" x2="18" y2="18"></line>
				</svg>
			</div>
			<span class="error-texto-figma">{mensajeAMostrar}</span>
		</div>
	{/if}

	<input
		type={type === 'email' ? 'email' : type === 'url' ? 'url' : type === 'tel' ? 'tel' : 'text'}
		class="input-estilo-final"
		class:error-active={hayCualquierError && value.length > 0}
		{placeholder}
		{disabled}
		{readonly}
		{autocomplete}
		{name}
		{required}
		minlength={minLength > 0 ? minLength : undefined}
		maxlength={maxLength}
		{pattern}
		style="width: {width}%; padding: {paddingY}px 16px;"
		{value}
		oninput={manejarEntrada}
	/>
</div>

<style>
	.comp-input-wrapper {
		width: 100%;
		display: flex;
		flex-direction: column;
	}

	.info-superior-input {
		display: flex;
		justify-content: flex-end;
		margin-bottom: 8px;
		width: 100%;
	}

	.char-count-final {
		font-size: 0.85rem;
		color: #a5a5a5;
		font-weight: 500;
	}

	.text-red {
		color: #ff4d4d;
	}

	.input-estilo-final {
		border-radius: 18px;
		border: 2px solid #e0e0e0;
		transition: 0.2s;
		box-sizing: border-box;
		background: white;
		font-size: 1rem;
		color: #333;
		outline: none;
		font-family: inherit;
	}

	.input-estilo-final:focus {
		border-color: #000;
		box-shadow: 0 0 0 3px rgba(0, 0, 0, 0.08);
	}

	.input-estilo-final.error-active {
		border-color: #ff4d4d !important;
		box-shadow: 0 0 0 3px rgba(255, 77, 77, 0.15) !important;
	}

	.input-estilo-final:disabled {
		opacity: 0.5;
		cursor: not-allowed;
	}

	.error-tooltip-figma {
		position: relative;
		display: inline-flex;
		align-items: center;
		gap: 8px;
		background-color: #d8d8d8;
		padding: 6px 14px;
		border-radius: 8px;
		margin-bottom: 10px;
		box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
		width: fit-content;
		animation: tooltip-bounce 0.3s ease-out;
	}

	.error-tooltip-figma::after {
		content: '';
		position: absolute;
		bottom: -6px;
		left: 20px;
		border-width: 6px 6px 0;
		border-style: solid;
		border-color: #d8d8d8 transparent;
		display: block;
		width: 0;
	}

	.error-icono-circular {
		display: flex;
		align-items: center;
		justify-content: center;
		background-color: #ff4d4d;
		width: 18px;
		height: 18px;
		border-radius: 50%;
		flex-shrink: 0;
	}

	.error-texto-figma {
		color: #333333;
		font-size: 0.85rem;
		font-weight: 500;
		font-family: system-ui, -apple-system, sans-serif;
		letter-spacing: -0.01em;
	}

	@keyframes tooltip-bounce {
		0% {
			transform: translateY(3px);
			opacity: 0;
		}
		100% {
			transform: translateY(0);
			opacity: 1;
		}
	}
</style>
