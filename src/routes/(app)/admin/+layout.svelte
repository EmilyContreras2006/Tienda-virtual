<script lang="ts">
	import { Sidebar } from '$lib';
	import { getSession, esAdmin } from '$lib/stores/auth.svelte';
	import { onMount } from 'svelte';
	import { page } from '$app/stores';
	import { goto } from '$app/navigation';

	const { children } = $props();

	let session = $derived(getSession());
	let isAdmin = $derived(esAdmin());

	const items = [
		{ id: 'dashboard', label: 'Dashboard' },
		{ id: 'productos', label: 'Productos' },
		{ id: 'usuarios', label: 'Usuarios' },
		{ id: 'tienda', label: 'Ver Tienda' }
	];

	let selected = $state('Dashboard');
	let prevSelected = $state('');

	function rutaActual(): string {
		const path = $page.url.pathname;
		if (path.includes('/admin/productos')) return 'Productos';
		if (path.includes('/admin/usuarios')) return 'Usuarios';
		return 'Dashboard';
	}

	$effect(() => {
		selected = rutaActual();
	});

	$effect(() => {
		const s = selected;
		if (s !== prevSelected && s !== rutaActual()) {
			prevSelected = s;
			if (s === 'Dashboard') goto('/admin');
			else if (s === 'Productos') goto('/admin/productos');
			else if (s === 'Usuarios') goto('/admin/usuarios');
			else if (s === 'Ver Tienda') goto('/tienda');
		}
	});

	onMount(() => {
		if (!session) goto('/login');
		else if (!isAdmin) goto('/login');
	});
</script>

<div style="display: flex; height: calc(100vh - 60px); font-family: 'Afacad Flux', sans-serif;">
	<Sidebar {items} bind:selected bgColor="#111" accentColor="#333" position="left" />

	<div style="flex: 1; padding: 32px; overflow-y: auto;">
		{@render children()}
	</div>
</div>

<style>
	:global(body) {
		margin: 0;
		background: #f5f5f5;
	}
</style>
