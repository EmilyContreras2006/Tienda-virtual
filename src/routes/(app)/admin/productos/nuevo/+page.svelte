<script lang="ts">
	import { Stepper, Input, Select, Toggle, Uploader, Button } from '$lib';
	import { crearProducto } from '$lib/stores/productos.svelte';
	import { getContext } from 'svelte';
	import { goto } from '$app/navigation';

	const notificar = getContext<(...args: unknown[]) => void>('notificar') as (title: string, type: 'success' | 'error' | 'info' | 'base') => void;

	let current = $state(1);

	let nombre = $state('');
	let descripcion = $state('');
	let categoria = $state<string | null>(null);
	let precio = $state('');
	let stock = $state('');
	let activo = $state(true);
	let imagen = $state('');

	let pasos = [
		{ id: 1, label: 'Información', content: 'Nombre, descripción y categoría del producto' },
		{ id: 2, label: 'Precio y Stock', content: 'Precio, cantidad disponible y estado' },
		{ id: 3, label: 'Imagen', content: 'Sube una imagen para el producto (opcional)' }
	];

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

	function pasoValido(paso: number): boolean {
		if (paso === 1) return nombre.trim().length > 0 && categoria !== null;
		if (paso === 2) return precio.trim().length > 0 && parseInt(precio) > 0;
		return true;
	}

	function siguiente() {
		if (!pasoValido(current)) {
			notificar('Completa todos los campos requeridos', 'error');
			return;
		}
		if (current < pasos.length) current++;
	}

	function anterior() {
		if (current > 1) current--;
	}

	function guardar() {
		if (!pasoValido(1) || !pasoValido(2)) {
			notificar('Completa todos los campos requeridos', 'error');
			return;
		}
		crearProducto({
			nombre: nombre.trim(),
			descripcion: descripcion.trim(),
			categoria: categoria || 'otros',
			precio: parseFloat(precio) || 0,
			stock: parseInt(stock) || 0,
			activo,
			imagen
		});
		notificar('Producto creado correctamente', 'success');
		goto('/admin/productos');
	}
</script>

<div style="font-family: 'Afacad Flux', sans-serif; max-width: 720px; margin: 0 auto;">
	<div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px;">
		<h1 style="margin: 0; font-size: 1.5rem; font-weight: 700; color: #111;">Nuevo Producto</h1>
		<Button text="Volver" variant="secundario" color="#000" onclick={() => goto('/admin/productos')} />
	</div>

	<div class="stepper-top" style="margin-bottom: 32px;">
		<Stepper bind:current {pasos} activeColor="#000" backColor="#ccc" nextColor="#000" />
	</div>

	<div style="background: #fff; border-radius: 12px; padding: 32px; border: 1px solid #e5e5e5;">
		{#if current === 1}
			<div style="display: flex; flex-direction: column; gap: 20px;">
				<div>
					<label style="display: block; margin-bottom: 6px; font-weight: 600; font-size: 0.85rem; color: #333;">Nombre del producto *</label>
					<Input bind:value={nombre} placeholder="Ej: Smartphone X200" type="text" width={100} maxLength={80} />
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
					<label style="display: block; margin-bottom: 6px; font-weight: 600; font-size: 0.85rem; color: #333;">Categoría *</label>
					<Select items={categorias} bind:selected={categoria} placeholder="Selecciona una categoría" width={100} />
				</div>
			</div>
		{:else if current === 2}
			<div style="display: flex; flex-direction: column; gap: 20px;">
				<div>
					<label style="display: block; margin-bottom: 6px; font-weight: 600; font-size: 0.85rem; color: #333;">Precio *</label>
					<Input bind:value={precio} placeholder="Ej: 299.99" type="number" width={100} />
				</div>
				<div>
					<label style="display: block; margin-bottom: 6px; font-weight: 600; font-size: 0.85rem; color: #333;">Stock</label>
					<Input bind:value={stock} placeholder="Ej: 50" type="number" width={100} />
				</div>
				<div>
					<label style="display: block; margin-bottom: 6px; font-weight: 600; font-size: 0.85rem; color: #333;">Producto activo</label>
					<Toggle bind:active={activo} label="ACTIVO" />
				</div>
			</div>
		{:else if current === 3}
			<div style="display: flex; flex-direction: column; gap: 20px;">
				<div>
					<label style="display: block; margin-bottom: 6px; font-weight: 600; font-size: 0.85rem; color: #333;">Imagen del producto</label>
					<p style="margin: 0 0 16px; font-size: 0.8rem; color: #999;">Formatos: JPG, PNG. Máximo 5MB</p>
					<Uploader
						text="Arrastra o selecciona una imagen"
						borderColor="#d1d1d1"
						width={400}
						height={200}
						accept="image/*"
						maxSizeMB={5}
						onfilechange={handleFile}
					/>
				</div>
				{#if imagen}
					<div style="margin-top: 8px;">
						<p style="font-size: 0.85rem; font-weight: 600; margin: 0 0 8px; color: #333;">Vista previa:</p>
						<img src={imagen} alt="Vista previa" style="max-width: 200px; max-height: 200px; border-radius: 8px; border: 1px solid #e5e5e5;" />
					</div>
				{/if}
			</div>
		{/if}

		<div style="display: flex; justify-content: space-between; margin-top: 32px; padding-top: 24px; border-top: 1px solid #e5e5e5;">
			<Button text="Anterior" variant="secundario" color="#000" onclick={anterior} disabled={current === 1} />
			{#if current < pasos.length}
				<Button text="Siguiente" onclick={siguiente} color="#000" />
			{:else}
				<Button text="Guardar Producto" onclick={guardar} color="#000" />
			{/if}
		</div>
	</div>
</div>

<style>
	.stepper-top :global(.stepper-actions) {
		display: none;
	}
</style>
