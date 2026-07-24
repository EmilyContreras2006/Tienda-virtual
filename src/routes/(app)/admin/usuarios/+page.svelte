<script lang="ts">
	import { Table, Button, Modal } from '$lib';
	import { getUsuarios, actualizarUsuario, eliminarUsuario } from '$lib/stores/auth.svelte';
	import { getContext } from 'svelte';
	import { goto } from '$app/navigation';

	const notificar = getContext<(...args: unknown[]) => void>('notificar') as (title: string, type: 'success' | 'error' | 'info' | 'base') => void;

	let usuarios = $derived(getUsuarios());

	let columnas = [
		{ clave: 'nombre', etiqueta: 'Nombre', conFiltro: true, tipo: 'texto' },
		{ clave: 'email', etiqueta: 'Email', conFiltro: true, tipo: 'texto' },
		{ clave: 'rol', etiqueta: 'Rol', conFiltro: true, tipo: 'texto' },
		{ clave: 'activo', etiqueta: 'Activo', conFiltro: true, tipo: 'texto' }
	];

	let filas = $derived(
		usuarios.map((u) => ({
			id: u.id,
			nombre: u.nombre,
			email: u.email,
			rol: u.rol,
			activo: u.activo ? 'Sí' : 'No'
		}))
	);

	let modalVisible = $state(false);
	let usuarioAEliminar = $state<string | null>(null);

	function confirmarEliminar(index: number, row: Record<string, unknown>) {
		usuarioAEliminar = row.id as string;
		modalVisible = true;
	}

	function eliminarConfirmado() {
		if (usuarioAEliminar) {
			eliminarUsuario(usuarioAEliminar);
			notificar('Usuario eliminado correctamente', 'success');
		}
		modalVisible = false;
		usuarioAEliminar = null;
	}

	function handleUpdate(index: number, row: Record<string, unknown>) {
		const id = row.id as string;
		const nuevoRol = row.rol as string;
		const nuevoActivo = row.activo as string;
		const cambios: Record<string, unknown> = {};
		if (nuevoRol === 'admin' || nuevoRol === 'usuario') {
			cambios.rol = nuevoRol;
		}
		cambios.activo = nuevoActivo === 'Sí';
		actualizarUsuario(id, cambios);
		notificar('Usuario actualizado', 'success');
	}
</script>

<div style="font-family: 'Afacad Flux', sans-serif;">
	<div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
		<h1 style="margin: 0; font-size: 1.5rem; font-weight: 700; color: #111;">Usuarios</h1>
	</div>
	<p style="margin: 0 0 24px; color: #888;">{usuarios.length} usuarios registrados</p>

	<div style="background: #fff; border-radius: 12px; padding: 20px; border: 1px solid #e5e5e5;">
		<Table
			columns={columnas}
			rows={filas}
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
	title="Eliminar usuario"
	body="¿Estás seguro de que deseas eliminar este usuario? Esta acción no se puede deshacer."
	variant="error"
	buttons={[{ texto: 'Cancelar', tipo: 'cancel' }, { texto: 'Eliminar', tipo: 'confirm' }]}
	onclose={() => { modalVisible = false; }}
	onbuttonclick={(btn) => { if (btn.tipo === 'confirm') eliminarConfirmado(); else modalVisible = false; }}
/>
