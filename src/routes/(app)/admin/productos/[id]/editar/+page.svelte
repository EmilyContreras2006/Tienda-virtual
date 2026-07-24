<script lang="ts">
	import { Input, Select, Toggle, Uploader, Button } from '$lib';
	import { obtenerProducto, actualizarProducto } from '$lib/stores/productos.svelte';
	import { getContext } from 'svelte';
	import { page } from '$app/stores';
	import { goto } from '$app/navigation';

	const notificar = getContext<(...args: unknown[]) => void>('notificar') as (title: string, type: 'success' | 'error' | 'info' | 'base') => void;

	let id = $derived($page.params.id);
	let producto = $derived(obtenerProducto(id));

	let nombre = $state('');
	let descripcion = $state('');
	let categoria = $state<string | null>(null);
	let precio = $state('');
	let stock = $state('');
	let activo = $state(false);
	let imagen = $state('');

	let inicializado = $state(false);

	$effect(() => {
		if (producto && !inicializado) {
			nombre = producto.nombre;
			descripcion = producto.descripcion;
			categoria = producto.categoria;
			precio = String(producto.precio);
			stock = String(producto.stock);
			activo = producto.activo;
			imagen = producto.imagen;
			inicializado = true;
		}
	});

	let categorias = [
		{ id: 'electronica', label: 'Electrónica' },
		{ id: 'ropa', label: 'Ropa y Accesorios' },
		{ id: 'hogar', label: 'Hogar' },
		{ id: 'deportes', label: 'Deportes' },
		{ id: 'alimentos', label: 'Alimentos y Bebidas' },
		{ id: 'otros', label: 'Otros' }
	];

	function handleFile(files: FileList) {
		if (files[0]) {
			const reader = new FileReader();
			reader.onload = () => {
				imagen = reader.result as string;
			};
			reader.readAsDataURL(files[0]);
		}
	}

	function guardarCambios() {
		if (!nombre.trim()) {
			notificar('El nombre es obligatorio', 'error');
			return;
		}
		actualizarProducto(id, {
			nombre: nombre.trim(),
			descripcion: descripcion.trim(),
			categoria: categoria || 'otros',
			precio: parseFloat(precio) || 0,
			stock: parseInt(stock) || 0,
			activo,
			imagen
		});
		notificar('Producto actualizado correctamente', 'success');
		goto(`/admin/productos/${id}`);
	}
</script>

<div style="font-family: 'Afacad Flux', sans-serif; max-width: 640px; margin: 0 auto;">
	<div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px;">
		<h1 style="margin: 0; font-size: 1.5rem; font-weight: 700; color: #111;">Editar Producto</h1>
		<Button text="Cancelar" variant="secundario" color="#000" onclick={() => goto(`/admin/productos/${id}`)} />
	</div>

	{#if producto}
		<div style="background: #fff; border-radius: 12px; padding: 32px; border: 1px solid #e5e5e5;">
			<div style="display: flex; flex-direction: column; gap: 20px;">
				<div>
					<label style="display: block; margin-bottom: 6px; font-weight: 600; font-size: 0.85rem; color: #333;">Nombre</label>
					<Input bind:value={nombre} placeholder="Nombre del producto" type="text" width={100} maxLength={80} />
				</div>
				<div>
					<label style="display: block; margin-bottom: 6px; font-weight: 600; font-size: 0.85rem; color: #333;">Descripción</label>
					<textarea
						bind:value={descripcion}
						placeholder="Describe el producto..."
						style="width: 100%; padding: 14px 16px; border-radius: 12px; border: 1.5px solid #d1d1d1; font-size: 1rem; outline: none; box-sizing: border-box; font-family: inherit; min-height: 100px; resize: vertical; transition: border-color 0.2s; background: #fff; color: #111;"
						onfocus={(e) => e.target.style.borderColor = '#000'}
						onblur={(e) => e.target.style.borderColor = '#d1d1d1'}
					></textarea>
				</div>
				<div>
					<label style="display: block; margin-bottom: 6px; font-weight: 600; font-size: 0.85rem; color: #333;">Categoría</label>
					<Select items={categorias} bind:selected={categoria} placeholder="Selecciona una categoría" width={100} />
				</div>
				<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
					<div>
						<label style="display: block; margin-bottom: 6px; font-weight: 600; font-size: 0.85rem; color: #333;">Precio</label>
						<Input bind:value={precio} placeholder="Ej: 299.99" type="number" width={100} />
					</div>
					<div>
						<label style="display: block; margin-bottom: 6px; font-weight: 600; font-size: 0.85rem; color: #333;">Stock</label>
						<Input bind:value={stock} placeholder="Ej: 50" type="number" width={100} />
					</div>
				</div>
				<div>
					<label style="display: block; margin-bottom: 6px; font-weight: 600; font-size: 0.85rem; color: #333;">Estado</label>
					<Toggle bind:active={activo} label={activo ? 'ACTIVO' : 'INACTIVO'} />
				</div>
				<div>
					<label style="display: block; margin-bottom: 6px; font-weight: 600; font-size: 0.85rem; color: #333;">Imagen</label>
					<Uploader
						text="Arrastra o selecciona una imagen"
						borderColor="#d1d1d1"
						width={400}
						height={200}
						accept="image/*"
						maxSizeMB={5}
						onfilechange={handleFile}
					/>
					{#if imagen}
						<img src={imagen} alt="Preview" style="max-width: 100px; max-height: 100px; border-radius: 6px; margin-top: 8px; object-fit: cover; border: 1px solid #e5e5e5;" />
					{/if}
				</div>
			</div>

			<div style="display: flex; justify-content: flex-end; gap: 12px; margin-top: 32px; padding-top: 24px; border-top: 1px solid #e5e5e5;">
				<Button text="Cancelar" variant="secundario" color="#000" onclick={() => goto(`/admin/productos/${id}`)} />
				<Button text="Guardar Cambios" onclick={guardarCambios} color="#000" />
			</div>
		</div>
	{:else}
		<p style="color: #999;">Producto no encontrado</p>
	{/if}
</div>
