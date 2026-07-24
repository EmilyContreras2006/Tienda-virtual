<script lang="ts">
	import { Button } from '$lib';
	import { obtenerProducto } from '$lib/stores/productos.svelte';
	import { page } from '$app/stores';
	import { goto } from '$app/navigation';

	let id = $derived($page.params.id);
	let producto = $derived(obtenerProducto(id));
</script>

<div style="font-family: 'Afacad Flux', sans-serif; max-width: 700px;">
	<div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px;">
		<h1 style="margin: 0; font-size: 1.5rem; font-weight: 700; color: #111;">{producto?.nombre || 'Producto no encontrado'}</h1>
		<div style="display: flex; gap: 8px;">
			<Button text="Editar" onclick={() => goto(`/admin/productos/${id}/editar`)} color="#000" />
			<Button text="Volver" variant="secundario" color="#000" onclick={() => goto('/admin/productos')} />
		</div>
	</div>

	{#if producto}
		<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
			<div style="background: #fff; border-radius: 12px; padding: 24px; border: 1px solid #e5e5e5;">
				<h3 style="margin: 0 0 16px; font-weight: 700; font-size: 0.9rem; color: #333; text-transform: uppercase; letter-spacing: 0.03em;">Información</h3>
				<div style="display: flex; flex-direction: column; gap: 12px;">
					<div>
						<span style="font-size: 0.7rem; color: #999; text-transform: uppercase; font-weight: 600;">Nombre</span>
						<p style="margin: 2px 0 0; font-weight: 600; color: #111;">{producto.nombre}</p>
					</div>
					<div>
						<span style="font-size: 0.7rem; color: #999; text-transform: uppercase; font-weight: 600;">Descripción</span>
						<p style="margin: 2px 0 0; color: #444;">{producto.descripcion || 'Sin descripción'}</p>
					</div>
					<div>
						<span style="font-size: 0.7rem; color: #999; text-transform: uppercase; font-weight: 600;">Categoría</span>
						<p style="margin: 2px 0 0; font-weight: 600; color: #111;">{producto.categoria}</p>
					</div>
				</div>
			</div>

			<div style="background: #fff; border-radius: 12px; padding: 24px; border: 1px solid #e5e5e5;">
				<h3 style="margin: 0 0 16px; font-weight: 700; font-size: 0.9rem; color: #333; text-transform: uppercase; letter-spacing: 0.03em;">Precio y Stock</h3>
				<div style="display: flex; flex-direction: column; gap: 12px;">
					<div>
						<span style="font-size: 0.7rem; color: #999; text-transform: uppercase; font-weight: 600;">Precio</span>
						<p style="margin: 2px 0 0; font-size: 1.4rem; font-weight: 700; color: #000;">${producto.precio}</p>
					</div>
					<div>
						<span style="font-size: 0.7rem; color: #999; text-transform: uppercase; font-weight: 600;">Stock</span>
						<p style="margin: 2px 0 0; font-weight: 600; color: #111;">{producto.stock} unidades</p>
					</div>
					<div>
						<span style="font-size: 0.7rem; color: #999; text-transform: uppercase; font-weight: 600;">Estado</span>
						<p style="margin: 2px 0 0; font-weight: 600; color: {producto.activo ? '#2e7d32' : '#d32f2f'}">
							{producto.activo ? 'Activo' : 'Inactivo'}
						</p>
					</div>
				</div>
			</div>

			<div style="background: #fff; border-radius: 12px; padding: 24px; border: 1px solid #e5e5e5;">
				<h3 style="margin: 0 0 16px; font-weight: 700; font-size: 0.9rem; color: #333; text-transform: uppercase; letter-spacing: 0.03em;">Fecha</h3>
				<div>
					<span style="font-size: 0.7rem; color: #999; text-transform: uppercase; font-weight: 600;">Fecha de creación</span>
					<p style="margin: 2px 0 0; font-weight: 600; color: #111;">
						{new Date(producto.fechaCreacion).toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' })}
					</p>
				</div>
			</div>

			<div style="background: #fff; border-radius: 12px; padding: 24px; border: 1px solid #e5e5e5;">
				<h3 style="margin: 0 0 16px; font-weight: 700; font-size: 0.9rem; color: #333; text-transform: uppercase; letter-spacing: 0.03em;">Imagen</h3>
				{#if producto.imagen}
					<img src={producto.imagen} alt={producto.nombre} style="max-width: 100%; max-height: 200px; border-radius: 8px; object-fit: cover;" />
				{:else}
					<p style="color: #999; font-style: italic;">Sin imagen</p>
				{/if}
			</div>
		</div>
	{:else}
		<p style="color: #999;">Producto no encontrado</p>
	{/if}
</div>
