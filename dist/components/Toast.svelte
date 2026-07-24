<script lang="ts">
	import { fade } from 'svelte/transition';

	let {
		toasts = $bindable([]),
		duration = 4,
		position = 'top-right',
		maxVisible = 5
	}: {
		toasts?: Array<{ id: number; title: string; type: 'success' | 'error' | 'info' | 'base'; animation?: string; neon?: boolean; color?: string }>;
		duration?: number;
		position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'top-center';
		maxVisible?: number;
	} = $props();

	const iconos: Record<string, { icon: string; bg: string }> = {
		success: { icon: '✓', bg: '#00c851' },
		error: { icon: '✕', bg: '#ff4444' },
		info: { icon: '!', bg: '#ffbb33' },
		base: { icon: 'i', bg: '#9e9e9e' }
	};

	function eliminarToast(id: number) {
		toasts = toasts.filter(t => t.id !== id);
	}

	let timers = $state<Map<number, ReturnType<typeof setTimeout>>>(new Map());

	$effect(() => {
		for (const t of toasts) {
			if (!timers.has(t.id)) {
				const timer = setTimeout(() => eliminarToast(t.id), duration * 1000);
				timers.set(t.id, timer);
			}
		}
		for (const id of timers.keys()) {
			if (!toasts.some(t => t.id === id)) {
				clearTimeout(timers.get(id)!);
				timers.delete(id);
			}
		}
	});

	let posStyles = $derived.by(() => {
		const map: Record<string, string> = {
			'top-right': 'top: 20px; right: 20px;',
			'top-left': 'top: 20px; left: 20px;',
			'bottom-right': 'bottom: 20px; right: 20px;',
			'bottom-left': 'bottom: 20px; left: 20px;',
			'top-center': 'top: 20px; left: 50%; transform: translateX(-50%);'
		};
		return map[position] || map['top-right'];
	});

	let animClass = $derived.by(() => {
		const map: Record<string, string> = {
			slide: 'anim-slide',
			bounce: 'anim-bounce',
			fade: 'anim-fade'
		};
		return map;
	});
</script>

<div class="toast-portal" style={posStyles}>
	{#each toasts.slice(0, maxVisible) as t (t.id)}
		<div class="toast-card {animClass[t.animation || 'fade']}" transition:fade={{ duration: 200 }}>
			<div class="toast-content" class:neon-pulse={t.neon} style="--glow-color: {t.color || '#ae6abf'};">
				<span class="toast-icon" style="background-color: {iconos[t.type]?.bg || '#9e9e9e'};">
					{iconos[t.type]?.icon || 'i'}
				</span>
				<strong class="toast-text-msg">{t.title}</strong>
			</div>
			<button class="toast-close-btn" onclick={() => eliminarToast(t.id)}>✕</button>
		</div>
	{/each}
</div>

<style>
	.toast-portal {
		position: fixed;
		z-index: 99999;
		display: flex;
		flex-direction: column;
		gap: 12px;
		max-width: 380px;
		width: 100%;
	}

	.toast-card {
		background: #ffffff;
		border-radius: 12px;
		padding: 16px 20px;
		display: flex;
		justify-content: space-between;
		align-items: center;
		box-shadow: 0 4px 14px rgba(0, 0, 0, 0.08);
		border: 1px solid rgba(0,0,0,0.04);
		gap: 12px;
	}

	.toast-content {
		display: flex;
		align-items: center;
		gap: 14px;
		flex: 1;
	}

	.toast-icon {
		width: 28px;
		height: 28px;
		border-radius: 50%;
		display: flex;
		align-items: center;
		justify-content: center;
		color: white;
		font-weight: bold;
		font-size: 14px;
		flex-shrink: 0;
	}

	.toast-text-msg {
		color: #000000;
		font-size: 14px;
		font-weight: 600;
	}

	.toast-close-btn {
		background: transparent;
		border: none;
		color: #000000;
		font-size: 14px;
		cursor: pointer;
		opacity: 0.5;
		padding: 4px;
		transition: opacity 0.2s;
	}
	.toast-close-btn:hover {
		opacity: 1 !important;
	}

	.anim-slide {
		animation: toastSlideIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
	}
	@keyframes toastSlideIn {
		from { opacity: 0; transform: translateY(-20px); }
		to { opacity: 1; transform: translateY(0); }
	}

	.anim-fade {
		animation: toastFadeIn 0.35s ease forwards;
	}
	@keyframes toastFadeIn {
		from { opacity: 0; }
		to { opacity: 1; }
	}

	.anim-bounce {
		animation: toastBounceIn 0.45s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
	}
	@keyframes toastBounceIn {
		0% { opacity: 0; transform: scale(0.8) translateY(-10px); }
		70% { transform: scale(1.03) translateY(2px); }
		100% { opacity: 1; transform: scale(1) translateY(0); }
	}

	.neon-pulse {
		border: 1.5px solid var(--glow-color) !important;
		animation: pulseNeonDinamico 2.5s infinite ease-in-out;
		border-radius: 8px;
		padding: 8px 12px;
	}

	@keyframes pulseNeonDinamico {
		0%, 100% {
			box-shadow: 0 0 6px var(--glow-color), inset 0 0 2px var(--glow-color);
		}
		50% {
			box-shadow: 0 0 20px var(--glow-color), 0 0 35px var(--glow-color), inset 0 0 6px var(--glow-color);
		}
	}
</style>
