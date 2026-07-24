<script lang="ts">
	import { calcularColorTexto } from '$lib/utils/contrast';

	let {
		text = 'Sube aquí tu archivo',
		borderColor = '#ae6abf',
		iconColor = '#666666',
		width = 400,
		height = 250,
		accept = '',
		maxSizeMB = 0,
		disabled = false,
		multiple = false,
		onfilechange
	}: {
		text?: string;
		borderColor?: string;
		iconColor?: string;
		width?: number;
		height?: number;
		accept?: string;
		maxSizeMB?: number;
		disabled?: boolean;
		multiple?: boolean;
		onfilechange?: (files: FileList) => void;
	} = $props();

	let fileName = $state('');
	let error = $state('');

	function handleFile(e: Event) {
		const input = e.target as HTMLInputElement;
		if (input.files && input.files[0]) {
			if (maxSizeMB > 0) {
				const maxBytes = maxSizeMB * 1024 * 1024;
				for (const file of Array.from(input.files)) {
					if (file.size > maxBytes) {
						error = `El archivo excede el límite de ${maxSizeMB}MB`;
						return;
					}
				}
			}
			error = '';
			fileName = Array.from(input.files).map(f => f.name).join(', ');
			onfilechange?.(input.files);
		}
	}
</script>

<div
	class="uploader-zone"
	style="border-color: {borderColor}; width: {width}px; height: {height}px; {disabled ? 'opacity: 0.5; pointer-events: none;' : ''}"
>
	<svg class="uploader-icon" width="48" height="48" fill="none" stroke={iconColor} viewBox="0 0 24 24">
		<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path>
	</svg>

	<p class="uploader-text">{fileName ? `Archivo: ${fileName}` : text}</p>

	{#if error}
		<p class="uploader-error">{error}</p>
	{/if}

	<input
		type="file"
		id="uploader-input"
		class="uploader-input"
		{accept}
		{multiple}
		{disabled}
		onchange={handleFile}
	/>
	<label for="uploader-input" class="uploader-btn" style="background: {borderColor}; color: {calcularColorTexto(borderColor)};">
		Examinar Archivos
	</label>
</div>

<style>
	.uploader-zone {
		border: 2px dashed;
		border-radius: 24px;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		background: white;
		box-shadow: 0 2px 8px rgba(0,0,0,0.04);
		transition: border-color 0.3s;
		position: relative;
		text-align: center;
		gap: 8px;
		padding: 20px;
		box-sizing: border-box;
	}

	.uploader-zone:hover {
		opacity: 0.9;
	}

	.uploader-icon {
		opacity: 0.6;
		margin-bottom: 8px;
	}

	.uploader-text {
		color: #333;
		font-size: 0.9rem;
		margin: 0;
	}

	.uploader-error {
		color: #ff4444;
		font-size: 0.8rem;
		margin: 0;
	}

	.uploader-input {
		display: none;
	}

	.uploader-btn {
		padding: 10px 32px;
		border-radius: 10px;
		font-size: 0.85rem;
		font-weight: 700;
		cursor: pointer;
		transition: opacity 0.2s;
		margin-top: 8px;
		display: inline-block;
	}

	.uploader-btn:hover {
		opacity: 0.9;
	}
</style>
