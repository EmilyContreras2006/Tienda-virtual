<script lang="ts">
	import { fade } from 'svelte/transition';
	import { calcularColorTexto } from '$lib/utils/contrast';

	let {
		items = $bindable([{ id: 1, title: 'Sección 1', content: 'Contenido desplegable uno.', open: false, color: '#ffffff' }]),
		allowMultiple = false
	}: {
		items?: Array<{ id: number | string; title: string; content: string; open?: boolean; color?: string }>;
		allowMultiple?: boolean;
	} = $props();

	function toggleItem(id: number | string) {
		if (!allowMultiple) {
			items = items.map(item => ({
				...item,
				open: item.id === id ? !item.open : false
			}));
		} else {
			items = items.map(item =>
				item.id === id ? { ...item, open: !item.open } : item
			);
		}
	}
</script>

<div class="accordion-container">
	{#each items as item (item.id)}
		{@const colorTexto = calcularColorTexto(item.color || '#ffffff')}
		<div class="accordion-item">
			<button
				class="accordion-header"
				style="background-color: {item.color || '#ffffff'}; color: {colorTexto};"
				onclick={() => toggleItem(item.id)}
			>
				<span class="accordion-title">{item.title}</span>
				<svg
					xmlns="http://www.w3.org/2000/svg"
					width="18"
					height="18"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="3"
					stroke-linecap="round"
					stroke-linejoin="round"
					class="accordion-arrow"
					class:arrow-open={item.open}
				>
					<polyline points="6 9 12 15 18 9"/>
				</svg>
			</button>
			{#if item.open}
				<div
					class="accordion-body"
					style="background-color: {item.color || '#ffffff'}; color: {colorTexto};"
					transition:fade={{ duration: 150 }}
				>
					{item.content}
				</div>
			{/if}
		</div>
	{/each}
</div>

<style>
	.accordion-container {
		width: 100%;
		border: 1px solid #d4d4d8;
		border-radius: 12px;
		overflow: hidden;
	}

	.accordion-item {
		border-bottom: 1px solid #d4d4d8;
	}

	.accordion-item:last-child {
		border-bottom: none;
	}

	.accordion-header {
		width: 100%;
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 16px 20px;
		font-weight: 700;
		font-size: 0.9rem;
		border: none;
		cursor: pointer;
		transition: background-color 0.2s;
		border-radius: 0;
	}

	.accordion-title {
		text-align: left;
	}

	.accordion-arrow {
		transition: transform 0.3s;
		flex-shrink: 0;
	}

	.accordion-arrow.arrow-open {
		transform: rotate(180deg);
	}

	.accordion-body {
		padding: 16px 20px;
		font-size: 0.9rem;
		line-height: 1.6;
		border-top: 1px solid rgba(0,0,0,0.06);
	}
</style>
