<script lang="ts">
	import { Toast, Button } from '$lib';
	import { getSession, logout } from '$lib/stores/auth.svelte';
	import { goto } from '$app/navigation';
	import { setContext } from 'svelte';

	const { children } = $props();

	let toasts = $state<Array<{ id: number; title: string; type: 'success' | 'error' | 'info' | 'base' }>>([]);
	let idCounter = $state(0);

	function notificar(title: string, type: 'success' | 'error' | 'info' | 'base' = 'info') {
		toasts = [...toasts, { id: ++idCounter, title, type }];
	}

	setContext('notificar', notificar);

	let session = $derived(getSession());

	function cerrarSesion() {
		logout();
		goto('/login');
	}
</script>

<nav style="display: flex; align-items: center; justify-content: space-between; padding: 12px 32px; background: #000; color: #fff; font-family: 'Afacad Flux', sans-serif; border-bottom: 1px solid #222;">
	<a href="/" style="color: #fff; text-decoration: none; font-weight: 700; font-size: 1.2rem; letter-spacing: -0.02em;">
		Panel de Gestión
	</a>
	<div style="display: flex; align-items: center; gap: 16px;">
		{#if session}
			<span style="font-size: 0.85rem; color: #ccc;">
				{session.nombre}
				<span style="color: #fff; font-weight: 600; margin-left: 4px;">({session.rol})</span>
			</span>
			<Button text="Cerrar sesión" variant="secundario" color="#fff" size="sm" onclick={cerrarSesion} />
		{:else}
			<a href="/login" style="color: #ccc; text-decoration: none; font-weight: 500; transition: color 0.2s;" onmouseenter={(e) => e.currentTarget.style.color = '#fff'} onmouseleave={(e) => e.currentTarget.style.color = '#ccc'}>Iniciar sesión</a>
			<a href="/registro" style="color: #fff; text-decoration: none; font-weight: 600;">Registrarse</a>
		{/if}
	</div>
</nav>

<main style="min-height: calc(100vh - 60px); background: #f5f5f5;">
	{@render children()}
</main>

<Toast bind:toasts position="top-right" />
