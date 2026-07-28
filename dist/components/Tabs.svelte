<script lang="ts">
	import { cubicInOut } from 'svelte/easing';
	import type { Snippet } from 'svelte';

	let {
		tabs = $bindable([{ id: 1, label: 'Tab 1', active: true }]),
		variant = 'linea',
		size = 'md',
		children
	}: {
		tabs?: Array<{ id: number | string; label: string; active?: boolean }>;
		variant?: 'linea' | 'pills';
		size?: 'sm' | 'md' | 'lg';
		children?: Snippet<[{ tab: { id: number | string; label: string; active?: boolean }; index: number }]>;
	} = $props();

	let tabsBarEl: HTMLDivElement;
	let indicatorLeft = $state(0);
	let indicatorWidth = $state(0);

	let activeIndex = $derived(tabs.findIndex(t => t.active));
	let prevIndex = $state(0);
	let slideDirection = $state(1);

	function activarTab(id: number | string) {
		tabs = tabs.map(t => ({ ...t, active: t.id === id }));
	}

	function updateIndicator() {
		if (!tabsBarEl) return;
		const selector = variant === 'linea' ? '.tab-btn-linea' : '.tab-btn-pill';
		const btns = tabsBarEl.querySelectorAll(selector);
		const activeBtn = btns[activeIndex] as HTMLElement | undefined;
		if (activeBtn) {
			indicatorLeft = activeBtn.offsetLeft;
			indicatorWidth = activeBtn.offsetWidth;
		}
	}

	$effect(() => {
		tabs;
		if (activeIndex !== prevIndex) {
			slideDirection = activeIndex > prevIndex ? 1 : -1;
			prevIndex = activeIndex;
		}
		if (typeof window !== 'undefined') requestAnimationFrame(updateIndicator);
	});
</script>

<div class="tabs-container tabs-{size}">
	{#if variant === 'linea'}
		<div class="tabs-linea" bind:this={tabsBarEl}>
			{#each tabs as tab (tab.id)}
				<button
					class="tab-btn-linea"
					class:tab-active={tab.active}
					onclick={() => activarTab(tab.id)}
				>
					{tab.label}
				</button>
			{/each}
			<div class="tab-indicator" style="left: {indicatorLeft}px; width: {indicatorWidth}px;"></div>
		</div>
	{:else}
		<div class="tabs-pills" bind:this={tabsBarEl}>
			{#each tabs as tab (tab.id)}
				<button
					class="tab-btn-pill"
					class:pill-active={tab.active}
					onclick={() => activarTab(tab.id)}
				>
					{tab.label}
				</button>
			{/each}
			<div class="pill-indicator" style="left: {indicatorLeft}px; width: {indicatorWidth}px;"></div>
		</div>
	{/if}

	<div class="tab-content">
		{#each tabs as tab, i (tab.id)}
			<div
				class="tab-pane"
				class:tab-pane-active={tab.active}
				style="transform: translateX({tab.active ? 0 : slideDirection * 24}px); opacity: {tab.active ? 1 : 0}; pointer-events: {tab.active ? 'auto' : 'none'}; transition: transform 0.22s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.22s cubic-bezier(0.16, 1, 0.3, 1);"
			>
				{#if children}
					{@render children({ tab, index: i })}
				{:else}
					<p class="tab-default-content">Contenido de {tab.label}</p>
				{/if}
			</div>
		{/each}
	</div>
</div>

<style>
	.tabs-container {
		width: 100%;
		--tab-font: 0.9rem;
		--tab-py: 12px;
		--tab-px: 20px;
		--tab-gap: 6px;
		--content-mt: 20px;
		--content-min-h: 60px;
		--pill-pad: 4px;
		--pill-py: 8px;
		--pill-px: 18px;
		--pill-font: 0.85rem;
		--content-font: 0.95rem;
	}

	.tabs-container.tabs-sm {
		--tab-font: 0.75rem;
		--tab-py: 8px;
		--tab-px: 14px;
		--tab-gap: 4px;
		--content-mt: 14px;
		--content-min-h: 40px;
		--pill-pad: 3px;
		--pill-py: 5px;
		--pill-px: 12px;
		--pill-font: 0.75rem;
		--content-font: 0.85rem;
	}

	.tabs-container.tabs-lg {
		--tab-font: 1.05rem;
		--tab-py: 16px;
		--tab-px: 28px;
		--tab-gap: 10px;
		--content-mt: 28px;
		--content-min-h: 100px;
		--pill-pad: 6px;
		--pill-py: 12px;
		--pill-px: 26px;
		--pill-font: 1rem;
		--content-font: 1.05rem;
	}

	.tabs-linea {
		display: flex;
		border-bottom: 2px solid #e5e7eb;
		width: 100%;
		position: relative;
		overflow-x: auto;
		-webkit-overflow-scrolling: touch;
		scrollbar-width: none;
	}
	.tabs-linea::-webkit-scrollbar {
		display: none;
	}

	.tab-btn-linea {
		padding: var(--tab-py) var(--tab-px);
		font-size: var(--tab-font);
		font-weight: 500;
		background: none;
		border: none;
		border-bottom: 2px solid transparent;
		margin-bottom: -2px;
		cursor: pointer;
		color: #71717a;
		transition: color 0.2s;
		white-space: nowrap;
		z-index: 1;
	}
	.tab-btn-linea:hover { color: #18181b; }
	.tab-btn-linea.tab-active { color: #000; font-weight: 600; }

	.tab-indicator {
		position: absolute;
		bottom: -2px;
		height: 2px;
		background: #000;
		transition: left 0.25s cubic-bezier(0.16, 1, 0.3, 1), width 0.25s cubic-bezier(0.16, 1, 0.3, 1);
	}

	.tabs-pills {
		display: flex;
		gap: var(--tab-gap);
		padding: var(--pill-pad);
		background: #f8f9fa;
		border-radius: 12px;
		width: fit-content;
		max-width: 100%;
		position: relative;
	}

	.tab-btn-pill {
		padding: var(--pill-py) var(--pill-px);
		font-size: var(--pill-font);
		font-weight: 500;
		background: none;
		border: none;
		border-radius: 8px;
		cursor: pointer;
		color: #71717a;
		transition: color 0.2s;
		white-space: nowrap;
		z-index: 1;
	}
	.tab-btn-pill:hover { color: #18181b; }
	.tab-btn-pill.pill-active { color: #000; font-weight: 600; }

	.pill-indicator {
		position: absolute;
		top: var(--pill-pad);
		bottom: var(--pill-pad);
		background: white;
		border-radius: 8px;
		box-shadow: 0 1px 3px rgba(0,0,0,0.1);
		transition: left 0.25s cubic-bezier(0.16, 1, 0.3, 1), width 0.25s cubic-bezier(0.16, 1, 0.3, 1);
	}

	.tab-content {
		margin-top: var(--content-mt);
		position: relative;
		min-height: var(--content-min-h);
	}

	.tab-pane {
		position: absolute;
		inset: 0;
	}

	.tab-default-content {
		color: #52525b;
		font-size: var(--content-font);
	}
</style>
