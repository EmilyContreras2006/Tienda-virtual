<script lang="ts">
	import { Table, Button, Modal, InputRange } from '$lib';
	import { getProductos, eliminarProducto, actualizarProducto } from '$lib/stores/productos.svelte';
	import { getContext } from 'svelte';
	import { goto } from '$app/navigation';
	import { page } from '$app/stores';

	const notificar = getContext<(...args: unknown[]) => void>('notificar') as (title: string, type: 'success' | 'error' | 'info' | 'base') => void;

	let productos = $derived(getProductos());

	let columnas = [
		{ clave: 'nombre', etiqueta: 'Nombre', conFiltro: true, tipo: 'texto' },
		{ clave: 'categoria', etiqueta: 'Categoría', conFiltro: true, tipo: 'texto' },
		{ clave: 'precio', etiqueta: 'Precio', conFiltro: false, tipo: 'numero' },
		{ clave: 'stock', etiqueta: 'Stock', conFiltro: false, tipo: 'numero' },
		{ clave: 'activo', etiqueta: 'Activo', conFiltro: true, tipo: 'texto' },
		{ clave: 'fechaCreacion', etiqueta: 'Fecha Creación', conFiltro: true, tipo: 'texto' }
	];

	let filas = $derived(
		productos.map((p) => ({
			...p,
			precio: `$${p.precio}`,
			activo: p.activo ? 'Sí' : 'No',
			fechaCreacion: new Date(p.fechaCreacion).toLocaleDateString()
		}))
	);

	let modalVisible = $state(false);
	let productoAEliminar = $state<string | null>(null);

	function confirmarEliminar(index: number, row: Record<string, unknown>) {
		productoAEliminar = row.id as string;
		modalVisible = true;
	}

	function eliminarConfirmado() {
		if (productoAEliminar) {
			eliminarProducto(productoAEliminar);
			notificar('Producto eliminado correctamente', 'success');
		}
		modalVisible = false;
		productoAEliminar = null;
	}

	function handleUpdate(index: number, row: Record<string, unknown>) {
		const id = row.id as string;
		const precio = typeof row.precio === 'string' ? parseFloat(row.precio.replace('$', '')) : (row.precio as number);
		actualizarProducto(id, {
			nombre: row.nombre as string,
			descripcion: row.descripcion as string,
			categoria: row.categoria as string,
			precio: isNaN(precio) ? 0 : precio,
			stock: parseInt(row.stock as string) || 0,
			activo: row.activo === 'Sí'
		});
		notificar('Producto actualizado', 'success');
	}

	let startDay = $state<number | null>(null);
	let endDay = $state<number | null>(null);
	let filterMonth = $state(new Date().getMonth());
	let filterYear = $state(new Date().getFullYear());

	function limpiarFiltro() {
		startDay = null;
		endDay = null;
		filterMonth = new Date().getMonth();
		filterYear = new Date().getFullYear();
	}

	let productosFiltrados = $derived(
		productos.filter((p) => {
			if (startDay === null && endDay === null) return true;
			const d = new Date(p.fechaCreacion);
			if (startDay !== null) {
				const inicio = new Date(filterYear, filterMonth, startDay);
				if (d < inicio) return false;
			}
			if (endDay !== null) {
				const fin = new Date(filterYear, filterMonth, endDay + 1);
				if (d >= fin) return false;
			}
			return true;
		})
	);

	let filasFiltradas = $derived(
		productosFiltrados.map((p) => ({
			...p,
			precio: `$${p.precio}`,
			activo: p.activo ? 'Sí' : 'No',
			fechaCreacion: new Date(p.fechaCreacion).toLocaleDateString()
		}))
	);
</script>

<div style="font-family: 'Afacad Flux', sans-serif;">
	<div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
		<h1 style="margin: 0; font-size: 1.5rem; font-weight: 700; color: #111;">Productos</h1>
		<Button text="+ Nuevo Producto" onclick={() => goto('/admin/productos/nuevo')} color="#000" />
	</div>
	<p style="margin: 0 0 24px; color: #888;">{productos.length} productos registrados</p>

	<div style="margin-bottom: 24px;">
		<label style="display: block; margin-bottom: 8px; font-size: 0.8rem; font-weight: 600; color: #666;">Filtrar por fecha</label>
		<div style="display: flex; gap: 16px; align-items: center; flex-wrap: wrap;">
			<InputRange
				bind:startDay
				bind:endDay
				bind:month={filterMonth}
				bind:year={filterYear}
				color="#000"
				allowPast={true}
				allowFuture={true}
				placeholder="Seleccionar rango de fechas"
			/>
			{#if startDay !== null || endDay !== null}
				<Button text="Limpiar" size="sm" variant="secundario" color="#000" onclick={limpiarFiltro} />
			{/if}
		</div>
	</div>

	<div style="background: #fff; border-radius: 12px; padding: 20px; border: 1px solid #e5e5e5;">
		<Table
			columns={columnas}
			rows={filasFiltradas}
			searchable={true}
			editable={true}
			deletable={true}
			pageSize={10}
			onrowdelete={confirmarEliminar}
			onrowupdate={handleUpdate}
		/>
	</div>
</div>

<Modal
	bind:visible={modalVisible}
	title="Eliminar producto"
	body="¿Estás seguro de que deseas eliminar este producto? Esta acción no se puede deshacer."
	variant="error"
	buttons={[{ texto: 'Cancelar', tipo: 'cancel' }, { texto: 'Eliminar', tipo: 'confirm' }]}
	onclose={() => { modalVisible = false; }}
	onbuttonclick={(btn) => { if (btn.tipo === 'confirm') eliminarConfirmado(); else modalVisible = false; }}
/>
