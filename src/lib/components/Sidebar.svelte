<script lang="ts">
	import { calcularColorTexto } from '$lib/utils/contrast';

	let {
		items = [{ id: 1, label: 'Opción 1' }],
		selected = $bindable(''),
		bgColor = '#1a1a1a',
		accentColor = '#ae6abf',
		position = 'left',
		open = $bindable(true),
		widthOpen = 220,
		widthClosed = 70
	}: {
		items?: Array<{ id: number | string; label: string }>;
		selected?: string;
		bgColor?: string;
		accentColor?: string;
		position?: 'left' | 'right';
		open?: boolean;
		widthOpen?: number;
		widthClosed?: number;
	} = $props();

	const iconosPorDefecto: Record<string, string> = {
		'Dashboard': '<rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect>',
		'Productos': '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line>',
		'Usuarios': '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path>',
		'Ver Tienda': '<circle cx="12" cy="12" r="2"></circle><path d="M22 12c-2 4-5.5 6-10 6s-8-2-10-6c2-4 5.5-6 10-6s8 2 10 6z"></path>'
	};

	let colorTextoSidebar = $derived(calcularColorTexto(bgColor));
</script>

<div
	class="sidebar-container"
	style="background-color: {bgColor}; color: {colorTextoSidebar}; width: {open ? widthOpen : widthClosed}px; order: {position === 'left' ? 0 : 2};"
>
	<div style="padding: 16px 12px 8px; border-bottom: 1px solid rgba(255,255,255,0.08); margin-bottom: 8px; display: flex; align-items: center; justify-content: space-between;">
		{#if open}
			<span style="font-weight: 700; font-size: 0.9rem; letter-spacing: -0.02em; text-transform: uppercase; color: {colorTextoSidebar};">Menú</span>
		{/if}
		<button class="sidebar-toggle" onclick={() => open = !open} style="background: none; border: none; font-size: 1.1rem; cursor: pointer; padding: 4px; border-radius: 6px; color: inherit; transition: background 0.2s;">
			{open ? '◀' : '▶'}
		</button>
	</div>

	<div class="sidebar-items">
		{#each items as item (item.id)}
			<button
				class="sidebar-item"
				style="background-color: {selected === item.label ? accentColor : 'transparent'}; color: {selected === item.label ? calcularColorTexto(accentColor) : colorTextoSidebar};"
				onclick={() => selected = item.label}
			>
				<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
					{@html iconosPorDefecto[item.label] || iconosPorDefecto['Dashboard']}
				</svg>
				{#if open}
					<span class="sidebar-label">{item.label}</span>
				{/if}
			</button>
		{/each}
	</div>
</div>

<style>
	.sidebar-container {
		display: flex;
		flex-direction: column;
		padding: 24px 12px;
		gap: 8px;
		height: 100%;
		transition: width 0.3s ease;
		overflow: hidden;
		box-sizing: border-box;
	}

	.sidebar-toggle {
		background: none;
		border: none;
		font-size: 1.2rem;
		cursor: pointer;
		padding: 8px;
		border-radius: 8px;
		margin-bottom: 16px;
		color: inherit;
		transition: background 0.2s;
		align-self: flex-start;
	}
	.sidebar-toggle:hover {
		background: rgba(255,255,255,0.1);
	}

	.sidebar-items {
		display: flex;
		flex-direction: column;
		gap: 4px;
	}

	.sidebar-item {
		display: flex;
		align-items: center;
		gap: 12px;
		padding: 12px;
		border-radius: 12px;
		border: none;
		cursor: pointer;
		font-size: 0.85rem;
		transition: all 0.2s;
		width: 100%;
		text-align: left;
	}

	.sidebar-item:hover {
		opacity: 0.85;
	}

	.sidebar-label {
		white-space: nowrap;
		font-weight: 500;
	}
</style>
