<script lang="ts">
	import { Button } from '$lib';
	import { getProductos } from '$lib/stores/productos.svelte';
	import { getUsuarios } from '$lib/stores/auth.svelte';
	import { goto } from '$app/navigation';

	let productos = $derived(getProductos());
	let usuarios = $derived(getUsuarios());

	let totalProductos = $derived(productos.length);
	let totalUsuarios = $derived(usuarios.length);
	let productosActivos = $derived(productos.filter((p) => p.activo).length);
	let usuariosAdmin = $derived(usuarios.filter((u) => u.rol === 'admin').length);

	const cards = [
		{
			label: 'Total Productos',
			value: totalProductos,
			icon: '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line>'
		},
		{
			label: 'Productos Activos',
			value: productosActivos,
			icon: '<polyline points="20 6 9 17 4 12"></polyline>'
		},
		{
			label: 'Total Usuarios',
			value: totalUsuarios,
			icon: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path>'
		},
		{
			label: 'Administradores',
			value: usuariosAdmin,
			icon: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle>'
		}
	];
</script>

<div style="font-family: 'Afacad Flux', sans-serif;">
	<div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 32px;">
		<div>
			<h1 style="margin: 0; font-size: 1.5rem; font-weight: 700; color: #111;">Dashboard</h1>
			<p style="margin: 4px 0 0; color: #888;">Resumen general del sistema</p>
		</div>
		<div style="display: flex; gap: 8px;">
			<Button text="Tienda" variant="secundario" color="#000" onclick={() => goto('/tienda')} />
		</div>
	</div>

	<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px; margin-bottom: 40px;">
		{#each cards as card, i}
			<div style="background: #fff; border-radius: 12px; padding: 24px; border: 1px solid #e5e5e5; transition: box-shadow 0.2s, transform 0.2s;" onmouseenter={(e) => { e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.06)'; e.currentTarget.style.transform = 'translateY(-2px)'; }} onmouseleave={(e) => { e.currentTarget.style.boxShadow = ''; e.currentTarget.style.transform = ''; }}>
				<div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 16px;">
					<p style="margin: 0; font-size: 0.75rem; color: #999; text-transform: uppercase; letter-spacing: 0.05em; font-weight: 600;">
						{card.label}
					</p>
					<div style="width: 40px; height: 40px; border-radius: 10px; background: #f5f5f5; display: flex; align-items: center; justify-content: center;">
						<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#444" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
							{@html card.icon}
						</svg>
					</div>
				</div>
				<p style="margin: 0; font-size: 2.2rem; font-weight: 700; color: #000;">{card.value}</p>
			</div>
		{/each}
	</div>

	<div style="background: #fff; border-radius: 12px; padding: 28px; border: 1px solid #e5e5e5;">
		<h2 style="margin: 0 0 4px; font-size: 1rem; font-weight: 700; color: #111;">Acceso rápido</h2>
		<p style="margin: 0 0 20px; font-size: 0.85rem; color: #888;">Gestiona tus productos y usuarios desde aquí</p>
		<div style="display: flex; gap: 12px; flex-wrap: wrap;">
			<Button text="Gestionar Productos" onclick={() => goto('/admin/productos')} color="#000" />
			<Button text="Gestionar Usuarios" variant="secundario" color="#000" onclick={() => goto('/admin/usuarios')} />
			<Button text="+ Nuevo Producto" variant="secundario" color="#000" onclick={() => goto('/admin/productos/nuevo')} />
		</div>
	</div>
</div>
