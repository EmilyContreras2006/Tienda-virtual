<script lang="ts">
	let {
		columns = [],
		rows = $bindable([]),
		searchable = true,
		editable = true,
		width = 100,
		maxHeight = 350,
		pageSize = 10,
		deletable = true,
		onrowdelete,
		onrowupdate
	}: {
		columns?: Array<{ clave: string; etiqueta: string; conFiltro: boolean; tipo: string }>;
		rows?: Array<Record<string, any>>;
		searchable?: boolean;
		editable?: boolean;
		width?: number;
		maxHeight?: number;
		pageSize?: number;
		deletable?: boolean;
		onrowdelete?: (index: number, row: Record<string, any>) => void;
		onrowupdate?: (index: number, row: Record<string, any>) => void;
	} = $props();

	let busquedaGlobal = $state('');
	let columnaOrdenada = $state('');
	let tipoOrden = $state('');
	let dropdownAbierto = $state<number | null>(null);
	let paginaActual = $state(1);
	let filasEditando = $state<Set<number>>(new Set());
	let filasBackup = $state<Map<number, Record<string, any>>>(new Map());
	let erroresValidacion = $state<Map<string, string>>(new Map());
	let timersValidacion = $state<Map<string, ReturnType<typeof setTimeout>>>(new Map());

	const tipoColumna = $derived.by(() => {
		const map: Record<string, string> = {};
		for (const col of columns) {
			map[col.clave] = col.tipo;
		}
		return map;
	});

	function obtenerDatosProcesados() {
		let resultado = [...rows];
		if (busquedaGlobal.trim() !== '') {
			const query = busquedaGlobal.trim().toLowerCase();
			resultado = resultado.filter((fila) =>
				Object.entries(fila).some(([clave, valor]) => {
					const strVal = String(valor).toLowerCase();
					if (strVal === '') return false;
					const tipo = tipoColumna[clave] || 'texto';
					if (tipo === 'numero') {
						return strVal.startsWith(query);
					}
					return strVal.startsWith(query);
				})
			);
		}
		if (columnaOrdenada && tipoOrden) {
			resultado.sort((a, b) => {
				let valA = a[columnaOrdenada];
				let valB = b[columnaOrdenada];
				if (tipoOrden === 'asc')
					return String(valA).localeCompare(String(valB), undefined, { numeric: true, sensitivity: 'base' });
				else if (tipoOrden === 'desc')
					return String(valB).localeCompare(String(valA), undefined, { numeric: true, sensitivity: 'base' });
				return 0;
			});
		}
		return resultado;
	}

	let datosFiltrados = $derived(obtenerDatosProcesados());
	let totalPaginas = $derived(Math.ceil(datosFiltrados.length / pageSize) || 1);

	let estiloAncho = $derived(
		width === 100 ? 'width: 100%;' : `width: ${width}%; margin: 0 auto;`
	);

	function alternarDropdown(index: number) {
		dropdownAbierto = dropdownAbierto === index ? null : index;
	}
	function cambiarOpcionFiltro(columnaClave: string, orden: string) {
		columnaOrdenada = columnaClave;
		tipoOrden = orden;
	}
	function aplicarFiltroConfirmado() {
		paginaActual = 1;
		dropdownAbierto = null;
	}
	function limpiarFiltros() {
		columnaOrdenada = '';
		tipoOrden = '';
		busquedaGlobal = '';
		dropdownAbierto = null;
		paginaActual = 1;
	}
	function paginaAnterior() {
		if (paginaActual > 1) paginaActual--;
	}
	function paginaSiguiente() {
		if (paginaActual < totalPaginas) paginaActual++;
	}
	function eliminarFila(fIdx: number) {
		const fila = rows[fIdx];
		rows = rows.filter((_, i) => i !== fIdx);
		if (filasEditando.has(fIdx)) {
			filasEditando.delete(fIdx);
			filasBackup.delete(fIdx);
			filasEditando = new Set(filasEditando);
			filasBackup = new Map(filasBackup);
		}
		onrowdelete?.(fIdx, fila);
	}

	function getGlobalIndex(localIdx: number): number {
		return (paginaActual - 1) * pageSize + localIdx;
	}

	function iniciarEdicion(localIdx: number) {
		const globalIdx = getGlobalIndex(localIdx);
		const fila = datosFiltrados[localIdx];
		const originalIdx = rows.indexOf(fila);
		if (originalIdx === -1) return;
		const nuevoSet = new Set(filasEditando);
		nuevoSet.add(originalIdx);
		filasEditando = nuevoSet;
		const nuevoMap = new Map(filasBackup);
		nuevoMap.set(originalIdx, { ...rows[originalIdx] });
		filasBackup = nuevoMap;
	}

	function cancelarEdicion(localIdx: number) {
		const globalIdx = getGlobalIndex(localIdx);
		const fila = datosFiltrados[localIdx];
		const originalIdx = rows.indexOf(fila);
		if (originalIdx === -1) return;
		const backup = filasBackup.get(originalIdx);
		if (backup) {
			rows[originalIdx] = { ...backup };
			rows = [...rows];
		}
		const nuevoSet = new Set(filasEditando);
		nuevoSet.delete(originalIdx);
		filasEditando = nuevoSet;
		const nuevoMap = new Map(filasBackup);
		nuevoMap.delete(originalIdx);
		filasBackup = nuevoMap;
	}

	function guardarEdicion(localIdx: number) {
		const fila = datosFiltrados[localIdx];
		const originalIdx = rows.indexOf(fila);
		if (originalIdx === -1) return;
		const nuevoSet = new Set(filasEditando);
		nuevoSet.delete(originalIdx);
		filasEditando = nuevoSet;
		const nuevoMap = new Map(filasBackup);
		nuevoMap.delete(originalIdx);
		filasBackup = nuevoMap;
		onrowupdate?.(originalIdx, rows[originalIdx]);
	}

	function mostrarError(globalIdx: number, clave: string, mensaje: string) {
		const key = `${globalIdx}:${clave}`;
		const nuevoMap = new Map(erroresValidacion);
		nuevoMap.set(key, mensaje);
		erroresValidacion = nuevoMap;
		const timerMap = new Map(timersValidacion);
		const existing = timerMap.get(key);
		if (existing) clearTimeout(existing);
		timerMap.set(key, setTimeout(() => {
			const clean = new Map(erroresValidacion);
			clean.delete(key);
			erroresValidacion = clean;
		}, 2000));
		timersValidacion = timerMap;
	}

	function manejarInputCelda(globalIdx: number, clave: string, valor: string, tipo: string) {
		if (tipo === 'numero') {
			const tieneLetras = /[^0-9]/.test(valor);
			const limpio = valor.replace(/[^0-9]/g, '');
			rows[globalIdx] = { ...rows[globalIdx], [clave]: limpio };
			if (tieneLetras) mostrarError(globalIdx, clave, 'No se permiten letras');
		} else if (tipo === 'texto') {
			const tieneNumeros = /[0-9]/.test(valor);
			const limpio = valor.replace(/[0-9]/g, '');
			rows[globalIdx] = { ...rows[globalIdx], [clave]: limpio };
			if (tieneNumeros) mostrarError(globalIdx, clave, 'No se permiten números');
		} else {
			rows[globalIdx] = { ...rows[globalIdx], [clave]: valor };
		}
		rows = [...rows];
	}
</script>

<div class="tbl-wrapper" style={estiloAncho}>
	{#if searchable}
		<div class="tbl-header-actions">
			<div class="tbl-buscador-container">
				<span class="tbl-buscar-icon">
					<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#999999" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
						<circle cx="11" cy="11" r="8"></circle>
						<line x1="21" y1="21" x2="16.65" y2="16.65"></line>
					</svg>
				</span>
				<input type="text" placeholder="Buscar por primera letra/número..." bind:value={busquedaGlobal} />
			</div>
		</div>
	{/if}

	<div class="tbl-scroll-area" style="max-height: {maxHeight}px;">
		<table class="tbl-objeto">
			<thead>
				<tr>
					{#each columns as col, index}
						<th style="position: relative;">
							<div class="tbl-th-contenido">
								<span>{col.etiqueta}</span>
								{#if col.conFiltro}
									<button class="tbl-btn-ordenar" onclick={() => alternarDropdown(index)} title="Ordenar">⇅</button>
									{#if dropdownAbierto === index}
										<div class="tbl-dropdown-menu">
											<span class="tbl-dropdown-titulo">Ordenar</span>
											<label class="tbl-dropdown-item">
												<input type="radio" name="grp-filter-{index}"
													checked={columnaOrdenada === col.clave && tipoOrden === 'asc'}
													onclick={() => cambiarOpcionFiltro(col.clave, 'asc')} />
												{col.tipo === 'numero' ? 'Menor a Mayor' : 'A-Z'}
											</label>
											<label class="tbl-dropdown-item">
												<input type="radio" name="grp-filter-{index}"
													checked={columnaOrdenada === col.clave && tipoOrden === 'desc'}
													onclick={() => cambiarOpcionFiltro(col.clave, 'desc')} />
												{col.tipo === 'numero' ? 'Mayor a Menor' : 'Z-A'}
											</label>
											<div class="tbl-dropdown-footer">
												<button type="button" class="tbl-drop-btn-limpiar" onclick={limpiarFiltros}>Limpiar</button>
												<button type="button" class="tbl-drop-btn-aplicar" onclick={aplicarFiltroConfirmado}>Aplicar</button>
											</div>
										</div>
									{/if}
								{/if}
							</div>
						</th>
					{/each}
					<th class="tbl-th-accion">Acción</th>
				</tr>
			</thead>
			<tbody>
				{#each datosFiltrados.slice((paginaActual - 1) * pageSize, paginaActual * pageSize) as fila, localIdx}
					{@const globalIdx = rows.indexOf(fila)}
					{@const editando = filasEditando.has(globalIdx)}
					<tr class="tbl-fila-interactiva" class:tbl-fila-editando={editando}>
						{#each columns as col}
							{@const errKey = `${globalIdx}:${col.clave}`}
							{@const errorMsg = erroresValidacion.get(errKey)}
							<td style="position: relative;">
								{#if editando}
									<div class="tbl-input-wrapper">
										<input
											type="text"
											value={fila[col.clave]}
											oninput={(e) => manejarInputCelda(globalIdx, col.clave, (e.target as HTMLInputElement).value, col.tipo)}
											placeholder="..."
											class="tbl-input-edit"
											class:tbl-input-error={errorMsg}
											inputmode={col.tipo === 'numero' ? 'numeric' : 'text'}
										/>
										{#if errorMsg}
											<div class="tbl-error-tooltip">{errorMsg}</div>
										{/if}
									</div>
								{:else}
									<span class="tbl-celda-texto">{fila[col.clave]}</span>
								{/if}
							</td>
						{/each}
						<td class="tbl-accion-cell">
							<div class="tbl-accion-group">
								{#if editando}
									<button class="tbl-btn-icon tbl-btn-save" onclick={() => guardarEdicion(localIdx)} title="Guardar">✓</button>
									<button class="tbl-btn-icon tbl-btn-cancel" onclick={() => cancelarEdicion(localIdx)} title="Cancelar">✕</button>
								{:else}
									{#if editable}
										<button class="tbl-btn-icon tbl-btn-edit" onclick={() => iniciarEdicion(localIdx)} title="Editar">✎</button>
									{/if}
									{#if deletable}
										<button class="tbl-btn-icon tbl-btn-delete" onclick={() => eliminarFila(globalIdx)} title="Eliminar">×</button>
									{/if}
								{/if}
							</div>
						</td>
					</tr>
				{/each}
				{#if datosFiltrados.length === 0}
					<tr>
						<td colspan={columns.length + 1} class="tbl-empty">No se encontraron registros.</td>
					</tr>
				{/if}
			</tbody>
		</table>
	</div>

	<div class="tbl-pagination-footer">
		<span class="tbl-info-text">
			Headers: <strong>{columns.length}</strong> | Filas: <strong>{datosFiltrados.length}</strong>
		</span>
		<div class="tbl-pag-controles">
			<button class="tbl-pag-btn" onclick={paginaAnterior} disabled={paginaActual === 1}>&lt;</button>
			{#each Array.from({ length: totalPaginas }, (_, i) => i + 1) as n}
				<button onclick={() => (paginaActual = n)}
					class="tbl-pag-numero"
					class:tbl-pag-activo={paginaActual === n}
				>{n}</button>
			{/each}
			<button class="tbl-pag-btn" onclick={paginaSiguiente} disabled={paginaActual === totalPaginas}>&gt;</button>
		</div>
	</div>
</div>

<style>
	.tbl-wrapper {
		width: 100%;
		background: #ffffff;
		border-radius: 24px;
		box-shadow: 0 10px 30px rgba(0, 0, 0, 0.03);
		overflow: hidden;
		display: flex;
		flex-direction: column;
		padding: 20px;
		box-sizing: border-box;
	}

	.tbl-header-actions {
		margin-bottom: 20px;
	}

	.tbl-buscador-container {
		position: relative;
		display: flex;
		align-items: center;
		width: 100%;
		max-width: 320px;
	}

	.tbl-buscar-icon {
		position: absolute;
		left: 14px;
		display: flex;
		align-items: center;
		justify-content: center;
		width: 16px;
		height: 16px;
		pointer-events: none;
	}

	.tbl-buscador-container input {
		width: 100%;
		padding: 10px 14px 10px 42px;
		font-size: 0.9rem;
		border: 1px solid #eee;
		border-radius: 8px;
		background-color: #f9f9f9;
		color: #333;
		outline: none;
		transition: all 0.2s ease;
	}

	.tbl-buscador-container:focus-within input {
		border-color: #000;
	}

	.tbl-scroll-area {
		width: 100%;
		border-radius: 16px;
		border: 1px solid #eef0f2;
		background: #ffffff;
		overflow: auto;
	}

	.tbl-objeto {
		width: 100%;
		border-collapse: collapse;
		text-align: left;
		font-size: 0.88rem;
		min-width: 650px;
	}

	.tbl-objeto th {
		background: #f8f9fa;
		color: #555;
		font-weight: 600;
		padding: 14px 18px;
		border-bottom: 1px solid #eef0f2;
		position: relative;
		white-space: nowrap;
	}

	.tbl-th-contenido {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 8px;
	}

	.tbl-th-accion {
		width: 100px;
		padding: 14px 18px;
		text-align: center;
		font-weight: 600;
		font-size: 0.9rem;
		color: #444;
		white-space: nowrap;
	}

	.tbl-objeto td {
		padding: 10px 18px;
		color: #333;
		border-bottom: 1px solid #f6f8fa;
		vertical-align: middle;
	}

	.tbl-fila-interactiva:hover {
		background: #fafbfe;
	}

	.tbl-fila-editando {
		background: #fefcf0;
	}

	.tbl-fila-editando:hover {
		background: #fefcf0;
	}

	.tbl-celda-texto {
		display: block;
		padding: 4px 0;
		font-size: 0.88rem;
		color: #333;
	}

	.tbl-input-edit {
		width: 100%;
		padding: 6px 10px;
		font-size: 0.88rem;
		border: 1px solid #ccc;
		border-radius: 8px;
		background: #ffffff;
		color: #333;
		outline: none;
		box-sizing: border-box;
		transition: border-color 0.15s;
	}

	.tbl-input-edit:focus {
		border-color: #000;
	}

	.tbl-accion-cell {
		text-align: center;
		width: 100px;
	}

	.tbl-accion-group {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 6px;
	}

	.tbl-btn-icon {
		background: transparent;
		border: none;
		cursor: pointer;
		font-size: 1.1rem;
		padding: 4px 8px;
		border-radius: 6px;
		transition: all 0.2s;
		line-height: 1;
	}

	.tbl-btn-edit {
		color: #555;
	}

	.tbl-btn-edit:hover {
		background: #e5e5e5;
		color: #000;
	}

	.tbl-btn-delete {
		color: #ff5555;
	}

	.tbl-btn-delete:hover {
		background: #fff0f0;
	}

	.tbl-btn-save {
		color: #00a854;
		font-weight: bold;
	}

	.tbl-btn-save:hover {
		background: #e6f7ed;
	}

	.tbl-btn-cancel {
		color: #ff5555;
		font-weight: bold;
	}

	.tbl-btn-cancel:hover {
		background: #fff0f0;
	}

	.tbl-btn-ordenar {
		background: transparent;
		border: none;
		color: #000000;
		cursor: pointer;
		font-size: 0.75rem;
		font-weight: bold;
		display: flex;
		align-items: center;
		padding: 4px 8px;
		border-radius: 6px;
		transition: background 0.2s;
	}

	.tbl-btn-ordenar:hover {
		background: #f0e2ed;
	}

	.tbl-dropdown-menu {
		position: absolute;
		top: 100%;
		right: 0;
		margin-top: 6px;
		background-color: #1e1e1e;
		border: 1px solid #333333;
		border-radius: 12px;
		box-shadow: 0 10px 25px rgba(0, 0, 0, 0.5);
		min-width: 210px;
		padding: 8px 0;
		z-index: 1100;
		display: flex;
		flex-direction: column;
	}

	.tbl-dropdown-titulo {
		display: block;
		padding: 6px 14px;
		font-size: 0.7rem;
		text-transform: uppercase;
		letter-spacing: 0.5px;
		color: #ff007f;
		font-weight: bold;
		margin-bottom: 2px;
	}

	.tbl-dropdown-item {
		display: flex;
		align-items: center;
		gap: 10px;
		padding: 8px 14px;
		color: #cccccc;
		font-size: 0.8rem;
		cursor: pointer;
		transition: background-color 0.2s, color 0.2s;
		user-select: none;
	}

	.tbl-dropdown-item:hover {
		background-color: #2a2a2a;
		color: #ffffff;
	}

	.tbl-dropdown-item input[type='radio'] {
		accent-color: #ff007f;
		cursor: pointer;
		margin: 0;
		width: 14px;
		height: 14px;
	}

	.tbl-dropdown-footer {
		display: flex;
		gap: 8px;
		padding: 8px 14px 4px 14px;
		border-top: 1px solid #2a2a2a;
		margin-top: 6px;
		justify-content: space-between;
	}

	.tbl-drop-btn-limpiar {
		flex: 1;
		background: transparent;
		border: 1px solid #444;
		color: #aaa;
		padding: 6px;
		font-size: 0.75rem;
		border-radius: 6px;
		cursor: pointer;
		transition: all 0.2s;
	}

	.tbl-drop-btn-limpiar:hover {
		background: #2a2a2a;
		color: #fff;
		border-color: #555;
	}

	.tbl-drop-btn-aplicar {
		flex: 1;
		background: #ff007f;
		border: none;
		color: #fff;
		padding: 6px;
		font-size: 0.75rem;
		font-weight: 600;
		border-radius: 6px;
		cursor: pointer;
		transition: background 0.2s;
	}

	.tbl-drop-btn-aplicar:hover {
		background: #e0006c;
	}

	.tbl-pagination-footer {
		margin-top: 20px;
		display: flex;
		justify-content: space-between;
		align-items: center;
		background: #DDDDDD;
		padding: 12px 16px;
		border-radius: 12px;
		border: 1px solid #DDDDDD;
	}

	.tbl-info-text {
		font-size: 0.8rem;
		color: #888;
		font-family: sans-serif;
	}

	.tbl-info-text strong {
		color: #000;
	}

	.tbl-pag-controles {
		display: flex;
		gap: 6px;
		align-items: center;
	}

	.tbl-pag-btn {
		background: #f1f5f9;
		border: none;
		color: #334155;
		padding: 6px 12px;
		border-radius: 8px;
		cursor: pointer;
		font-weight: bold;
		font-size: 0.85rem;
		transition: background 0.2s;
	}

	.tbl-pag-btn:disabled {
		background: #f8fafc;
		color: #cbd5e1;
		cursor: not-allowed;
	}

	.tbl-pag-btn:not(:disabled):hover {
		background: #e2e8f0;
	}

	.tbl-pag-numero {
		background: transparent;
		border: 1px solid #ddd;
		color: #555;
		padding: 6px 12px;
		border-radius: 8px;
		font-size: 0.85rem;
		font-weight: 600;
		cursor: pointer;
		transition: all 0.2s;
	}

	.tbl-pag-numero:hover {
		background: #eee;
	}

	.tbl-pag-activo {
		background: #000 !important;
		color: #fff !important;
		border-color: #000 !important;
	}

	.tbl-input-wrapper {
		position: relative;
		display: inline-block;
		width: 100%;
	}

	.tbl-input-edit.tbl-input-error {
		border-color: #ff4444;
		background-color: #fff5f5;
	}

	.tbl-error-tooltip {
		position: absolute;
		top: calc(100% + 4px);
		left: 0;
		background: #1a1a1a;
		color: #fff;
		font-size: 0.7rem;
		padding: 4px 10px;
		border-radius: 6px;
		white-space: nowrap;
		z-index: 50;
		pointer-events: none;
		box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
		animation: fadeIn 0.15s ease;
	}

	.tbl-error-tooltip::after {
		content: '';
		position: absolute;
		bottom: 100%;
		left: 12px;
		border: 5px solid transparent;
		border-bottom-color: #1a1a1a;
	}

	@keyframes fadeIn {
		from { opacity: 0; transform: translateY(-2px); }
		to { opacity: 1; transform: translateY(0); }
	}

	.tbl-empty {
		text-align: center;
		padding: 30px;
		color: #999;
	}
</style>
