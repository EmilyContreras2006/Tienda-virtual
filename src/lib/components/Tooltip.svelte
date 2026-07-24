<script lang="ts">
	import { calcularColorTexto } from '$lib/utils/contrast';

	let {
		text = 'Pasa el cursor aquí',
		title = 'Título del Tooltip',
		subtitle = 'Subtítulo',
		description = 'Descripción detallada del contenido.',
		bgColor = '#1E1E1E',
		btnColor = '#ae6abf',
		borderRadius = 16,
		mediaSrc = '',
		isVideo = false,
		showTitle = true,
		showSubtitle = true,
		showDescription = true,
		showMedia = true,
		position = 'bottom'
	}: {
		text?: string;
		title?: string;
		subtitle?: string;
		description?: string;
		bgColor?: string;
		btnColor?: string;
		borderRadius?: number;
		mediaSrc?: string;
		isVideo?: boolean;
		showTitle?: boolean;
		showSubtitle?: boolean;
		showDescription?: boolean;
		showMedia?: boolean;
		position?: 'top' | 'bottom' | 'left' | 'right';
	} = $props();

	let visible = $state(false);

	let colorTextoBg = $derived(calcularColorTexto(bgColor));
	let colorTextoBtn = $derived(calcularColorTexto(btnColor));

	let posClasses = $derived.by(() => {
		const map: Record<string, string> = {
			top: 'bottom: calc(100% + 10px); left: 50%; transform: translateX(-50%);',
			bottom: 'top: calc(100% + 10px); left: 50%; transform: translateX(-50%);',
			left: 'right: calc(100% + 10px); top: 50%; transform: translateY(-50%);',
			right: 'left: calc(100% + 10px); top: 50%; transform: translateY(-50%);'
		};
		return map[position] || map.bottom;
	});
</script>

<div class="tooltip-trigger" onmouseenter={() => visible = true} onmouseleave={() => visible = false}>
	<button class="tooltip-btn" style="background-color: {btnColor}; color: {colorTextoBtn};">
		{text}
	</button>

	{#if visible}
		<div class="tooltip-content" style="background-color: {bgColor}; color: {colorTextoBg}; border-radius: {borderRadius}px; {posClasses}">
			{#if showTitle && title}
				<h4 class="tt-title">{title}</h4>
			{/if}
			{#if showSubtitle && subtitle}
				<h5 class="tt-subtitle">{subtitle}</h5>
			{/if}
			{#if showMedia && mediaSrc}
				<div class="tt-media">
					{#if isVideo}
						<video src={mediaSrc} controls class="tt-media-el"></video>
					{:else}
						<img src={mediaSrc} alt="tooltip media" class="tt-media-el" />
					{/if}
				</div>
			{/if}
			{#if showDescription && description}
				<p class="tt-description">{description}</p>
			{/if}
		</div>
	{/if}
</div>

<style>
	.tooltip-trigger {
		position: relative;
		display: inline-block;
	}

	.tooltip-btn {
		padding: 12px 24px;
		border-radius: 12px;
		border: none;
		font-weight: 600;
		cursor: pointer;
		transition: opacity 0.2s;
		box-shadow: 0 4px 12px rgba(0,0,0,0.1);
	}
	.tooltip-btn:hover {
		opacity: 0.9;
	}

	.tooltip-content {
		position: absolute;
		z-index: 1000;
		width: 280px;
		padding: 20px;
		box-shadow: 0 10px 30px rgba(0,0,0,0.2);
		border: 1px solid rgba(255,255,255,0.1);
		animation: fadeIn 0.2s ease;
	}

	.tt-title {
		font-size: 1.1rem;
		font-weight: 700;
		margin: 0 0 4px;
	}

	.tt-subtitle {
		font-size: 0.85rem;
		opacity: 0.6;
		margin: 0 0 8px;
		font-weight: 500;
	}

	.tt-media {
		margin: 12px 0;
	}

	.tt-media-el {
		width: 100%;
		border-radius: 8px;
		display: block;
	}

	.tt-description {
		font-size: 0.85rem;
		opacity: 0.8;
		margin: 0;
		line-height: 1.5;
	}

	@keyframes fadeIn {
		from { opacity: 0; }
		to { opacity: 1; }
	}
</style>
