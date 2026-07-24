<script lang="ts">
  /* LÓGICA CON RUNES */
  import { fade } from 'svelte/transition';
  import { Input, InputRange, Select, Table, Modal, Button, Toast, Tooltip, Tabs, Accordion, Sidebar, Carousel, Toggle, Uploader, Stepper } from '$lib';
  
  let sistema = "Navegación de Componentes";
  let vistaActiva = $state<string | null>(null); 

  /* ESTADO DE CONFIGURACIÓN */
  let textoConfig = $state(""); 
  let tipoContenido = $state("alphanumeric");
  let permitirEspeciales = $state(true);
  let minLength = $state(3);
  let maxLength = $state(15);
  let mensajePersonalizado = $state("Dato inválido");
  let placeholderConfig = $state("Escribe aquí directamente...");

  /* ESTADO DE DIMENSIONES COMPARTIDO */
  let anchoGrupo = $state(100); 
  let alturaInput = $state(14); 

  /* ESTADO ESPECÍFICO PARA INPUT RANGE */
  let colorRango = $state("#d169ff");
  let mesSeleccionado = $state(3);
  let anioSeleccionado = $state(2026);
  let diaInicio = $state<number | null>(null);
  let diaFin = $state<number | null>(null);
  let permitirPasadas = $state(false);
  let permitirFuturas = $state(true);

  /* LÓGICA DE CONTRASTE Y VALIDACIÓN */
  let colorBotonesModal = $state("#AE6ABF");    
  let fondoModal = $state("#ffffff");

  /* MÓDULOS */
  let modulos = $state([
    { id: 1, nombre: "INPUT" }, { id: 2, nombre: "INPUT RANGE" }, { id: 3, nombre: "SELECT" },
    { id: 4, nombre: "TABLA" }, { id: 8, nombre: "MODAL" }, { id: 5, nombre: "BOTÓN" },
    { id: 6, nombre: "NOTIFICACIÓN TOAST" }, { id: 7, nombre: "TOOLTIP" }, { id: 9, nombre: "TABS" },
    { id: 10, nombre: "ACORDEÓN" }, { id: 11, nombre: "SIDEBAR" }, { id: 12, nombre: "CARRUSEL DE IMÁGENES" },
    { id: 13, nombre: "TOGGLE" }, { id: 14, nombre: "UPLOADER" }, { id: 15, nombre: "STEPPER" }
  ]);

  function cerrarSeccion() { vistaActiva = null; textoConfig = ""; }

  /* CONFIGURACIÓN DEL SELECT */
  let sel_incluirBuscador = $state(true);    
  let sel_mostrarListaOpciones = $state(true); 
  let sel_modoMultiple = $state(true); 
  let sel_anchoGlobal = $state(100);           
  let sel_itemsData = $state([
      { id: 1, label: "Contabilidad General" }, 
      { id: 2, label: "Sistemas Operativos" }, 
      { id: 3, label: "Base de Datos" }, 
      { id: 4, label: "Desarrollo Web" }
  ]);
  let sel_selected = $state<string | string[] | null>(null);
  
  /* ESTADOS TABLA */
  let tab_altoPx = $state(350); 
  let columnas = $state([{ clave: "nombre", etiqueta: "Nombre y apellido", conFiltro: true, tipo: "texto" }, { clave: "edad", etiqueta: "Edad", conFiltro: false, tipo: "numero" }, { clave: "direccion", etiqueta: "Direccion", conFiltro: true, tipo: "texto" }, { clave: "cedula", etiqueta: "Cédula", conFiltro: false, tipo: "numero" }]);
  let datosFilas = $state<Record<string, any>[]>([{ nombre: "Emi Contreras", edad: 19, direccion: "San Juan de Colón", cedula: 31519639, fechaRegistro: "2026-01-10" }, { nombre: "Anita Casas", edad: 19, direccion: "Michelena", cedula: 31431813, fechaRegistro: "2026-02-15" }, { nombre: "Abel Jaimes", edad: 20, direccion: "Michelena", cedula: 31897316, fechaRegistro: "2026-03-01" }, { nombre: "Luis Escalante", edad: 19, direccion: "Michelena", cedula: 32043463, fechaRegistro: "2026-01-20" }, { nombre: "Yunelvis Guevara", edad: 19, direccion: "San Juan de Colón", cedula: 32308838, fechaRegistro: "2026-04-05" }, { nombre: "Euder Colmenares", edad: 19, direccion: "San Juan de Colón", cedula: 32130358, fechaRegistro: "2026-02-10" }]);
  let nuevaEtiqueta = $state("");
  let nuevaClave = $state("");
  let nuevoTipo = $state("texto");
  let incluirFiltroColumna = $state(true); 
  let incluirFormulario = $state(false);
  let nuevaFilaData = $state<Record<string, string>>({});

  function agregarColumna() {
    if (nuevaEtiqueta) {
      const clave = nuevaEtiqueta.trim().toLowerCase().replace(/\s+/g, '_');
      const valorDefault = nuevaClave || '';
      columnas.push({ clave, etiqueta: nuevaEtiqueta, conFiltro: incluirFiltroColumna, tipo: nuevoTipo });
      datosFilas = datosFilas.map(f => ({ ...f, [clave]: valorDefault }));
      nuevaFilaData[clave] = valorDefault;
      nuevaFilaData = { ...nuevaFilaData };
      nuevaEtiqueta = '';
      nuevaClave = '';
    }
  }
  function eliminarColumna(index: number) {
    const col = columnas[index];
    columnas = columnas.filter((_, i) => i !== index);
    datosFilas = datosFilas.map(f => {
      const { [col.clave]: _, ...rest } = f;
      return rest as Record<string, any>;
    });
    delete nuevaFilaData[col.clave];
    nuevaFilaData = { ...nuevaFilaData };
  }
  function agregarFila() {
    const fila: Record<string, any> = { ...nuevaFilaData };
    fila.fechaRegistro = new Date().toISOString().split('T')[0];
    datosFilas = [...datosFilas, fila];
    const reset: Record<string, string> = {};
    columnas.forEach(col => { reset[col.clave] = ''; });
    nuevaFilaData = reset;
  }

  /* MODAL */
  let overlayHex = $state("#000000");      
  let overlayOpacidad = $state(0.60);      
  let tipoModal = $state("base"); 
  let usarIconoPersonalizado = $state(false);
  let svgPersonalizado = $state(`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><path d="M12 8v8"></path><path d="M8 12h8"></path></svg>`);
  let tituloModal = $state("Título del Modal");
  let subTituloModal = $state("Sub título modal");
  let textoModal = $state("Texto explicativo del modal.");
  let botones = $state([{ texto: "Cancelar", tipo: "secundario" }, { texto: "OK", tipo: "primario" }]);
  let esCentrado = $state(false);
  let visibleTituloForm = $state(true);
  let visibleSubTituloForm = $state(true);
  let visibleCuerpoForm = $state(true);
  let inputsFormulario = $state([{ label: "Nombre Completo", placeholder: "Ej. Ana Casas" }, { label: "Correo de confirmación", placeholder: "registro@sistema.com" }]);
  let mostrarModal = $state(false);
  
  function agregarInputForm() { if (inputsFormulario.length < 5) inputsFormulario.push({ label: "Nuevo Campo", placeholder: "Texto guía..." }); }
  function eliminarInputForm(index: number) { inputsFormulario = inputsFormulario.filter((_, i) => i !== index); }
  function alCambiarTipo(e: Event) {
    const elemento = e.target as HTMLSelectElement;
    tipoModal = elemento.value;
    if (tipoModal === "base") { esCentrado = false; tituloModal = "Título del Modal"; subTituloModal = "Sub título modal"; textoModal = "Texto explicativo del modal."; botones = [{ texto: "Cancelar", tipo: "secundario" }, { texto: "OK", tipo: "primario" }]; }
    else if (tipoModal === "success") { esCentrado = true; tituloModal = "Transacción realizada exitosamente"; subTituloModal = "Texto sobre la transacción"; textoModal = "Información de la transacción realizada."; botones = [{ texto: "OK", tipo: "primario" }]; }
    else if (tipoModal === "error") { esCentrado = true; tituloModal = "Ha ocurrido un error"; subTituloModal = "Texto sobre el error"; textoModal = "Información detallada del error del sistema."; botones = [{ texto: "Cancelar", tipo: "secundario" }, { texto: "OK", tipo: "primario" }]; }
    else if (tipoModal === "info") { esCentrado = true; tituloModal = "Información Importante"; subTituloModal = "Contenido de la información"; textoModal = "Aviso importante sobre los cambios realizados."; botones = [{ texto: "OK", tipo: "primario" }]; }
  }
  function agregarBotón() { if (botones.length < 3) botones.push({ texto: "Nuevo Botón", tipo: "secundario" }); }
  function eliminarBotón(index: number) { botones = botones.filter((_, i) => i !== index); }

  /* CONFIGURACIÓN DEL BOTÓN */
  let btn_tipo = $state("primario"); 
  let btn_color = $state("#ae6abf"); 
  let btn_texto = $state("Presionar Aquí");
  let btn_incluirIconoIzquierda = $state(false);
  let btn_incluirIconoDerecha = $state(false);
  let btn_iconoSeleccionadoId = $state(1);
  let btn_svgIcono = $state(`<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`);
  

  const btn_bancoIconos = [{ id: 1, nombre: "Continuar", svg: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>` }, { id: 2, nombre: "Guardar", svg: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>` }, { id: 3, nombre: "Descargar", svg: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>` }, { id: 4, nombre: "Eliminar", svg: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>` }, { id: 5, fontS: "Añadir / Crear", svg: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>` }, { id: 6, nombre: "Configuración", svg: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2-2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>` }, { id: 7, nombre: "Usuario", svg: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>` }, { id: 8, nombre: "Buscar", svg: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>` }, { id: 9, nombre: "Éxito / Check", svg: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>` }, { id: 10, nombre: "Alerta / Info", svg: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>` }, { id: 11, nombre: "Carrito", svg: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>` }, { id: 12, nombre: "Cerrar sesión", svg: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>` }];

  /* NOTIFICACIÓN TOAST */
  let toast_tipo = $state("success"); 
  let toast_titulo = $state("Transacción exitosa");
  let toast_duracionSegundos = $state(4); 
  let toast_animacionSeleccionada = $state("slide"); 
  let toast_modoNeon = $state(false); 
  let toast_colorNeon = $state("#ae6abf"); 
  let toast_lista = $state<Array<{ id: number; title: string; type: string; animation: string; neon: boolean; color: string }>>([]); 
  let idToastContador = 0;
  function lanzarToast() { if (!toast_titulo.trim()) return; const nuevoToast = { id: idToastContador++, title: toast_titulo, type: toast_tipo, animation: toast_animacionSeleccionada, neon: toast_modoNeon, color: toast_colorNeon }; toast_lista = [...toast_lista, nuevoToast]; }

  /* TOOLTIP MULTIMEDIA */
  let tt_titulo = $state("Título del Tooltip");
  let tt_subtitulo = $state("Subtítulo");
  let tt_descripcion = $state("Descripción detallada del contenido.");
  let tt_archivoMultimedia = $state<string | ArrayBuffer | null>(null);
  let tt_esVideo = $state(false);
  let tt_mostrarTitulo = $state(true);
  let tt_mostrarSubtitulo = $state(true);
  let tt_mostrarDescripcion = $state(true);
  let tt_mostrarMultimedia = $state(true);
  let tt_btnTexto = $state("Pasa el cursor aquí");
  let tt_bgHex = $state("#1E1E1E");
  let tt_borderRadius = $state(16);
  let tt_posicion = $state("bottom");
  let tt_btnColor = $state("#ae6abf"); 
  function manejarArchivoTooltip(e: Event) { const input = e.target as HTMLInputElement; if (input.files && input.files[0]) { const file = input.files[0]; tt_esVideo = file.type.startsWith('video'); const reader = new FileReader(); reader.onload = (e) => { tt_archivoMultimedia = e.target?.result || null; }; reader.readAsDataURL(file); } }

  /* TABS Y ACORDEÓN */
  let tabs_lista = $state([{ id: 1, label: "Tab 1", active: true }, { id: 2, label: "Tab 2", active: false }, { id: 3, label: "Tab 3", active: false }, { id: 4, label: "Tab 4", active: false }]);
  let tabs_estiloVariante = $state("linea");
  let tabs_size = $state("lg");
  let tabs_contenidos = $state<Record<string | number, string>>({
    1: "Bienvenido al panel de control. Aquí puedes administrar la configuración general del sistema.",
    2: "Configura los parámetros avanzados y personaliza el comportamiento de los módulos.",
    3: "Visualiza estadísticas y reportes generados automáticamente por el sistema.",
    4: "Gestiona los permisos y accesos de los usuarios registrados en la plataforma."
  });
  let tabActivo = $derived(tabs_lista.find(t => t.active));
  function agregarNuevaTab() {
    const id = Date.now();
    tabs_lista.push({ id, label: `Tab ${tabs_lista.length + 1}`, active: false });
    tabs_contenidos = { ...tabs_contenidos, [id]: `Contenido de Tab ${tabs_lista.length}` };
  }
  function eliminarTab(id: number | string) {
    if (tabs_lista.length <= 1) return;
    const index = tabs_lista.findIndex(t => t.id === id);
    const eraActiva = tabs_lista[index].active;
    tabs_lista = tabs_lista.filter(t => t.id !== id);
    const { [id]: _, ...rest } = tabs_contenidos;
    tabs_contenidos = rest;
    if (eraActiva && tabs_lista.length > 0) tabs_lista[0].active = true;
  }
  let acor_allowMultiple = $state(false); 
  let acor_items = $state([{ id: 1, title: "Sección 1", content: "Contenido desplegable uno.", open: false, color: "#ffffff" }, { id: 2, title: "Sección 2", content: "Contenido desplegable dos.", open: false, color: "#ffffff" }]);
  function acor_agregarSeccion() { const nuevoId = acor_items.length > 0 ? Math.max(...acor_items.map(i => i.id)) + 1 : 1; acor_items.push({ id: nuevoId, title: `Nueva Sección ${nuevoId}`, content: "Contenido de la nueva sección...", open: false, color: "#ffffff" }); }
  function acor_eliminarSeccion(index: number) { if (acor_items.length > 1) { acor_items = acor_items.filter((_, i) => i !== index); } }

  /* SIDEBAR FUNCIONALIDAD */
  let side_estaAbierto = $state(false); 
  let side_posicionLateral = $state("izquierda"); 
  let side_colorFondo = $state("#1a1a1a");
  let side_colorIconos = $state("#ae6abf");
  
  let side_opciones = $state([
    { id: 1, texto: "Opción 1" },
    { id: 2, texto: "Opción 2" },
    { id: 3, texto: "Opción 3" }
  ]);
  let side_opcionSeleccionada = $state("Opción 1");

  function alternarPosicion() { 
    side_posicionLateral = side_posicionLateral === "izquierda" ? "derecha" : "izquierda"; 
  }

  /* LÓGICA PARA CARRUSEL */
  let carruselConfig = $state({
    infoVisible: true,
    btnVisible: true,
    flechasVisible: true,
    autoPlay: true,
    segundos: 4,
    colorFlechas: "#ae6abf",
    opacidadFlechas: 0.8,
    alignY: "justify-center",
    alignX: "items-center"
  });

  let car_slides = $state([
    { 
      id: 1, 
      titulo: "Título de Imagen", 
      desc: "Descripción de imagen", 
      img: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe", 
      txtBoton: "Botón Primario",
      colorTexto: "#ffffff",
      colorBoton: "#ae6abf"
    }
  ]);

  let car_indice = $state(0);
  let nuevaImgUrl = $state("");
  let esPrimeraVez = $state(true);

  function limpiarEjemplos() {
    if (esPrimeraVez) {
      car_slides = [];
      esPrimeraVez = false;
    }
  }

  function manejarArchivoLocal(e: Event) {
    const input = e.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      limpiarEjemplos();
      const reader = new FileReader();
      reader.onload = (e) => {
        car_slides.push({
          id: Date.now(),
          titulo: "Nueva Imagen Local",
          desc: "Descripción aquí",
          img: e.target?.result as string,
          txtBoton: "Acción",
          colorTexto: "#ffffff",
          colorBoton: "#ae6abf"
        });
        car_indice = car_slides.length - 1;
      };
      reader.readAsDataURL(input.files[0]);
    }
  }

  function agregarSlideUrl() {
    if (!nuevaImgUrl.trim()) return;
    limpiarEjemplos();
    car_slides.push({
      id: Date.now(),
      titulo: "Imagen por URL",
      desc: "Descripción aquí",
      img: nuevaImgUrl,
      txtBoton: "Acción",
      colorTexto: "#ffffff",
      colorBoton: "#ae6abf"
    });
    nuevaImgUrl = "";
    car_indice = car_slides.length - 1;
  }

  

  /* LÓGICA PERSONALIZADA: INTERRUPTOR */
  let int_activo = $state(false);
  let int_colorOn = $state("#ae6abf");
  let int_colorOff = $state("#3f3f46");
  let int_ancho = $state(80);
  

  /* LÓGICA PERSONALIZADA: UPLOADER */
  let up_texto = $state("Sube aquí tu archivo");
  let up_colorBorde = $state("#ae6abf");
  let up_colorIcono = $state("#666666");
  let up_ancho = $state(400);
  let up_alto = $state(250);

	/* LÓGICA PERSONALIZADA: STEPPER */
	let st_pasoActual = $state(1);
	let st_colorActivo = $state("#ae6abf");
	let st_colorVolver = $state("#000000");     
	let st_colorSiguiente = $state("#ae6abf");   
	let st_contenidos = $state<Record<string|number, string>>({});
	let st_pasos = $state([
		{ id: 1, label: "Inicio", content: "Información básica del usuario." },
		{ id: 2, label: "Detalles", content: "Configuración avanzada del perfil." },
		{ id: 3, label: "Revisión", content: "Verifica que todos los datos sean correctos." },
		{ id: 4, label: "Finalizado", content: "Proceso completado exitosamente." }
	]);

	function st_actualizarContenido(id: string|number, val: string) {
		st_contenidos = { ...st_contenidos, [id]: val };
		st_pasos = st_pasos.map(p => p.id === id ? { ...p, content: val } : p);
	}
</script>

<main class="dashboard-container">
  
  {#if vistaActiva === null}
    <header class="header">
      <h1>{sistema} <span class="dot">.</span></h1>
      <p>Bienvenido</p>
    </header>

    <section class="grid-menu">
      {#each modulos as modulo}
        <button class="glass-card" onclick={() => vistaActiva = modulo.nombre}>
          <h3>{modulo.nombre}</h3>
          <div class="line"></div>
        </button>
      {/each}
    </section>

{:else if vistaActiva === "INPUT"}
    <div class="pantalla-nueva" transition:fade>
      <nav class="nav-interna">
        <button class="back-btn" onclick={cerrarSeccion}>← Volver</button>
        <h2 class="titulo-editor">Editor de Componentes: {vistaActiva}</h2>
      </nav>

      <div class="scroll-view">
        <div class="contenido-ventana">
          <div class="panel-editor">
            <h3 class="magenta-title">Reglas y Tamaño</h3>
            
            <div class="seccion-input">
              <p class="label-texto-dark">Validación de contenido:</p>
              <select class="input-config" bind:value={tipoContenido}>
                <option value="alphanumeric">Alfanumérico</option>
                <option value="text">Solo Letras (Bloquear Números)</option>
                <option value="number">Solo Números</option>
              </select>
            </div>

            <div class="seccion-input">
              <p class="label-texto-dark">Texto guía (Placeholder):</p>
              <input 
                type="text" 
                class="input-config" 
                bind:value={placeholderConfig} 
                placeholder="Ej: Escribe aquí..." 
              />
            </div>

            <div class="seccion-input check-row">
              <input type="checkbox" id="spec" bind:checked={permitirEspeciales} />
              <label for="spec" class="label-texto-dark" style="margin: 0;">Admitir especiales</label>
            </div>

            <div class="seccion-input" style="display: flex; gap: 10px;">
              <div style="flex: 1;">
                <p class="label-texto-dark">Mín. caracteres:</p>
                <input type="number" class="input-config" bind:value={minLength} min="0" />
              </div>
              <div style="flex: 1;">
                <p class="label-texto-dark">Máx. caracteres:</p>
                <input type="number" class="input-config" bind:value={maxLength} min="1" />
              </div>
            </div>

            <hr style="border: 0; border-top: 1px solid #333; margin: 20px 0;" />

            <div class="seccion-input">
              <p class="label-texto-dark">Ancho del Input: {anchoGrupo}%</p>
              <input type="range" min="40" max="100" bind:value={anchoGrupo} class="range-pink" />
            </div>
            <div class="seccion-input">
              <p class="label-texto-dark">Altura (Padding): {alturaInput}px</p>
              <input type="range" min="8" max="32" bind:value={alturaInput} class="range-pink" />
            </div>
          </div>

          <div class="panel-preview">
            <div class="card-blanca">
              <span class="tag-preview">Preview Final</span>
              <div class="header-preview-card">
                <h2 class="titulo-preview-card">Componente Input</h2>
                <p class="subtitulo-preview-card">Visualización en Sistema</p>
              </div>

              <Input 
                bind:value={textoConfig}
                placeholder={placeholderConfig}
                type={tipoContenido as 'alphanumeric' | 'text' | 'number'}
                allowSpecialChars={permitirEspeciales}
                {minLength}
                {maxLength}
                errorMessage={mensajePersonalizado}
                width={anchoGrupo}
                paddingY={alturaInput}
              />
            </div>
          </div>
        </div>
      </div>
    </div>

{:else if vistaActiva === "INPUT RANGE"}
    <div class="pantalla-nueva" transition:fade>
      <nav class="nav-interna">
        <button class="back-btn" onclick={cerrarSeccion}>← Volver</button>
        <h2 class="titulo-editor">Editor de Componentes: {vistaActiva}</h2>
      </nav>

      <div class="scroll-view">
        <div class="contenido-ventana">
          <div class="panel-editor" style="width: 280px;">
            <h3 class="magenta-title">Configuración</h3>
            <div class="seccion-input check-row" style="margin-bottom: 12px;">
              <input type="checkbox" id="past" bind:checked={permitirPasadas} />
              <label for="past" class="label-texto-dark" style="margin: 0;">Permitir fechas pasadas</label>
            </div>
            <div class="seccion-input check-row" style="margin-bottom: 12px;">
              <input type="checkbox" id="future" bind:checked={permitirFuturas} />
              <label for="future" class="label-texto-dark" style="margin: 0;">Permitir fechas futuras</label>
            </div>
            <div class="seccion-input">
              <p class="label-texto-dark">Color:</p>
              <input type="color" bind:value={colorRango} class="color-input" />
            </div>
          </div>

          <div class="panel-preview">
            <div class="card-blanca" style="width: 500px;">
              <span class="tag-preview">Preview</span>
              <div class="header-preview-card">
                <h2 class="titulo-preview-card">Componente Input Range</h2>
                <p class="subtitulo-preview-card">Selector de rango con dropdown</p>
              </div>

              <div style="margin-top: 20px; width: 100%;">
                <InputRange
                  bind:startDay={diaInicio}
                  bind:endDay={diaFin}
                  bind:month={mesSeleccionado}
                  bind:year={anioSeleccionado}
                  color={colorRango}
                  allowPast={permitirPasadas}
                  allowFuture={permitirFuturas}
                  placeholder="Selecciona una fecha"
                />
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>


{:else if vistaActiva === "SELECT"}
    <div class="pantalla-nueva" transition:fade>
      <nav class="nav-interna">
        <button class="back-btn" onclick={cerrarSeccion}>← Volver</button>
        <h2 class="titulo-editor">Editor de Componentes:  SELECT</h2>
      </nav>

      <div class="scroll-view">
        <div class="contenido-ventana">
          
          <div class="panel-editor">
            <h3 class="magenta-title">Propiedades del Módulo</h3>
            
            <div class="seccion-input check-row">
              <input type="checkbox" id="opt-search" bind:checked={sel_incluirBuscador} />
              <label for="opt-search" class="label-texto-dark">Habilitar Buscador</label>
            </div>

            <div class="seccion-input check-row">
              <input type="checkbox" id="opt-multi" bind:checked={sel_modoMultiple} />
              <label for="opt-multi" class="label-texto-dark">Selección Múltiple</label>
            </div>

            <hr style="border: 0; border-top: 1px solid #333; margin: 20px 0;" />

            <div class="seccion-input">
              <p class="label-texto-dark">Ancho del Componente: {sel_anchoGlobal}%</p>
              <input type="range" min="40" max="100" bind:value={sel_anchoGlobal} class="range-pink" />
            </div>
          </div>

          <div class="panel-preview">
            <div class="card-blanca" style="min-height: 550px;">
              <span class="tag-preview">Entorno de Pruebas</span>
              <div class="header-preview-card">
                <h2 class="titulo-preview-card">Vista Previa</h2>
                <p class="subtitulo-preview-card">Componente dinámico escalable</p>
              </div>

              <Select
                items={sel_itemsData}
                searchable={sel_incluirBuscador}
                multiple={sel_modoMultiple}
                width={sel_anchoGlobal}
                bind:selected={sel_selected}
                placeholder="Seleccione opciones..."
                allowClear={true}
              />
            </div>
          </div>
        </div>
      </div>
    </div>



{:else if vistaActiva === "TABLA"}
  <div class="pantalla-nueva" transition:fade>
    <nav class="nav-interna">
      <button class="back-btn" onclick={cerrarSeccion}>← Volver</button>
      <h2 class="titulo-editor">Editor de Componentes: TABLA</h2>
    </nav>
    <div class="scroll-view">
      <div class="contenido-ventana" style="display: flex; gap: 24px; align-items: flex-start; width: 100%; max-width: 1400px; margin: 0 auto;">

        <div class="panel-editor" style="flex-shrink: 0; width: 320px;">
          <h3 class="magenta-title">Estructura de Columnas</h3>

          <div class="seccion-input" style="background: #222; padding: 12px; border-radius: 12px; margin-bottom: 15px;">
            <input type="text" class="input-config" bind:value={nuevaEtiqueta} placeholder="Etiqueta (Ej: Edad)" style="margin-bottom: 6px;" />
            <input type="text" class="input-config" bind:value={nuevaClave} placeholder="Valor predeterminado para las filas" style="margin-bottom: 6px;" />
            <select class="input-config" bind:value={nuevoTipo} style="background: #2a2a2a; padding: 6px; width: 100%; margin-bottom: 6px;">
              <option value="texto">Texto (solo letras)</option>
              <option value="numero">Número (solo dígitos)</option>
            </select>
            <label class="label-texto-dark" style="display: flex; align-items: center; gap: 8px; cursor: pointer; margin-bottom: 8px; font-size: 0.8rem;">
              <input type="checkbox" bind:checked={incluirFiltroColumna} style="accent-color: #ff007f;" />
              Habilitar orden/filtros
            </label>
            <button class="tab-btn-apply" onclick={agregarColumna} style="padding: 8px 12px; border-radius: 8px; width: 100%;">+ Añadir Header</button>
          </div>

          {#if columnas.length > 0}
            <div class="seccion-input" style="background: #1e1b24; border: 1px dashed #AE6ABF; padding: 12px; border-radius: 12px; margin-bottom: 15px;">
              <h4 style="color: #00ffcc; font-size: 0.85rem; margin-bottom: 8px;">Añadir Fila</h4>
              {#each columnas as col}
                <div style="margin-bottom: 6px;">
                  <label class="label-texto-dark" style="font-size: 0.7rem;">{col.etiqueta} ({col.tipo})</label>
                  <input
                    type="text"
                    class="input-config"
                    value={nuevaFilaData[col.clave] ?? ''}
                    placeholder={col.tipo === 'numero' ? 'Solo dígitos' : 'Solo letras'}
                    oninput={(e) => {
                      const el = e.target as HTMLInputElement;
                      let val = el.value;
                      if (col.tipo === 'numero') val = val.replace(/[^0-9]/g, '');
                      else if (col.tipo === 'texto') val = val.replace(/[0-9]/g, '');
                      el.value = val;
                      nuevaFilaData[col.clave] = val;
                      nuevaFilaData = { ...nuevaFilaData };
                    }}
                    style="padding: 6px 8px; font-size: 0.8rem;"
                  />
                </div>
              {/each}
              <button class="tab-btn-apply" onclick={agregarFila} style="padding: 6px; border-radius: 8px; width: 100%; background: #AE6ABF; color: white; border: none; cursor: pointer; font-weight: bold;">
                + Añadir Fila
              </button>
            </div>
          {/if}

          <div class="seccion-input" style="margin-bottom: 15px;">
            <p class="label-texto-dark">Headers ({columnas.length})</p>
            {#each columnas as col, idx}
              <div class="range-row" style="margin-bottom: 6px; background: #2a2a2a; padding: 6px 10px; border-radius: 8px; justify-content: space-between; align-items: center;">
                <div style="display: flex; flex-direction: column;">
                  <span style="color: #fff; font-size: 0.8rem;">{col.etiqueta} <span style="color: #888;">({col.clave})</span></span>
                  <span style="color: {col.conFiltro ? '#00ffcc' : '#ff5555'}; font-size: 0.7rem;">
                    {col.conFiltro ? '● Con Filtro' : '○ Sin Filtro'}
                  </span>
                </div>
                <input type="checkbox" bind:checked={col.conFiltro} title="Alternar filtros" style="accent-color: #00ffcc; cursor: pointer; margin-right: 8px;" />
                <button onclick={() => eliminarColumna(idx)} style="background: transparent; border: none; color: #ff5555; cursor: pointer; font-weight: bold; font-size: 1.1rem;">×</button>
              </div>
            {/each}
          </div>

          <div class="seccion-input" style="border-top: 1px solid #333; padding-top: 15px;">
            <h4 style="color: #AE6ABF; font-size: 0.85rem; margin-bottom: 12px;">Dimensiones</h4>
            <div style="margin-bottom: 18px;">
              <span style="color: #999; font-size: 0.85rem;">Ancho: {anchoGrupo}%</span>
              <input type="range" min="40" max="100" bind:value={anchoGrupo} style="width: 100%; accent-color: #d169ff;" />
            </div>
            <div>
              <span style="color: #999; font-size: 0.85rem;">Altura máx: {tab_altoPx}px</span>
              <input type="range" min="200" max="600" step="10" bind:value={tab_altoPx} style="width: 100%; accent-color: #d169ff;" />
            </div>
          </div>
        </div>

        <div class="panel-preview-tabla" style="flex: 1; display: flex; flex-direction: column; justify-content: flex-start; align-items: center;">
          <div style="width: {anchoGrupo}%; transition: width 0.15s ease-out; margin: 0 auto;">
            <Table
              columns={columnas}
              bind:rows={datosFilas}
              searchable={true}
              editable={true}
              deletable={true}
              width={100}
              maxHeight={tab_altoPx}
              pageSize={10}
            />
          </div>
        </div>

      </div>
    </div>
  </div>


{:else if vistaActiva === "MODAL"}
  <div class="pantalla-nueva" transition:fade>
    <nav class="nav-interna">
      <button class="back-btn" onclick={cerrarSeccion}>← Volver</button>
      <h2 class="titulo-editor">Editor de Componentes: Modales</h2>
    </nav>

    <div class="scroll-view">
      <div class="contenido-ventana">
        
        <div class="panel-editor">
          <h3 class="magenta-title">Configuración del Modal</h3>
          
          <div class="seccion-input">
            <label class="label-texto-dark" for="modal-type-select">Variante de Modal</label>
            <select id="modal-type-select" class="input-config" bind:value={tipoModal} onchange={(e) => { alCambiarTipo(e); if(tipoModal !== 'base') incluirFormulario = false; }}>
              <option value="base">Modal Base (Alineado Izquierda)</option>
              <option value="success">Modal Éxito (Centrado)</option>
              <option value="error">Modal Error (Centrado)</option>
              <option value="info">Modal Información (Centrado)</option>
            </select>
          </div>

          <div class="seccion-input check-row" style="margin-top: 10px; margin-bottom: 15px;">
            <input type="checkbox" id="center-override-check" bind:checked={esCentrado} />
            <label for="center-override-check" class="label-texto-dark" style="margin: 0; color: #fff;">Forzar Alineación Centrada</label>
          </div>

          <div class="seccion-input">
            <label class="label-texto-dark" for="modal-btn-color">Color de Botones Primarios</label>
            <div class="range-row">
              <input type="text" id="modal-btn-color" class="input-config" bind:value={colorBotonesModal} style="text-transform: uppercase; font-family: monospace;" placeholder="#HEX" />
              <input type="color" bind:value={colorBotonesModal} style="width: 40px; height: 38px; border-radius: 8px; border: 1px solid #444; background: transparent; cursor: pointer;" />
            </div>
          </div>

          <div class="seccion-input">
            <label class="label-texto-dark" for="overlay-color-hex">Color de Fondo Detrás (Overlay)</label>
            <div class="range-row" style="margin-bottom: 8px;">
              <input type="text" id="overlay-color-hex" class="input-config" bind:value={overlayHex} style="text-transform: uppercase; font-family: monospace;" placeholder="#HEX" />
              <input type="color" bind:value={overlayHex} style="width: 40px; height: 38px; border-radius: 8px; border: 1px solid #444; background: transparent; cursor: pointer;" />
            </div>
            <div style="margin-top: 6px;">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
                <span class="label-texto-dark" style="margin: 0;">Opacidad del Fondo:</span>
                <span class="label-texto-dark" style="margin: 0; color: #AE6ABF; font-weight: bold;">{Math.round(overlayOpacidad * 100)}%</span>
              </div>
              <input type="range" min="0" max="1" step="0.01" bind:value={overlayOpacidad} class="range-pink" />
            </div>
          </div>

          <div class="seccion-input">
            <label class="label-texto-dark" for="modal-bg-color">Color del Modal</label>
            <div class="range-row">
              <input type="text" id="modal-bg-color" class="input-config" bind:value={fondoModal} />
              <input type="color" bind:value={fondoModal} style="width: 40px; height: 38px; border-radius: 8px; border: 1px solid #444; background: transparent; cursor: pointer;" />
            </div>
          </div>

          {#if tipoModal !== 'base'}
            <div class="seccion-input check-row">
              <input type="checkbox" id="custom-icon-check" bind:checked={usarIconoPersonalizado} />
              <label for="custom-icon-check" class="label-texto-dark" style="margin: 0;">Personalizar Icono (SVG)</label>
            </div>
            {#if usarIconoPersonalizado}
              <div class="seccion-input">
                <textarea class="input-config" bind:value={svgPersonalizado} rows="3" style="font-family: monospace; font-size: 0.75rem;"></textarea>
              </div>
            {/if}
          {/if}

          <div class="seccion-input">
            <label class="label-texto-dark" for="modal-title-input">Título</label>
            <input type="text" id="modal-title-input" class="input-config" bind:value={tituloModal} disabled={incluirFormulario && !visibleTituloForm} style={incluirFormulario && !visibleTituloForm ? "opacity: 0.4;" : ""} />
          </div>
          <div class="seccion-input">
            <label class="label-texto-dark" for="modal-subtitle-input">Subtítulo</label>
            <input type="text" id="modal-subtitle-input" class="input-config" bind:value={subTituloModal} disabled={incluirFormulario && !visibleSubTituloForm} style={incluirFormulario && !visibleSubTituloForm ? "opacity: 0.4;" : ""} />
          </div>
          <div class="seccion-input">
            <label class="label-texto-dark" for="modal-text-input">Texto del Cuerpo</label>
            <input type="text" id="modal-text-input" class="input-config" bind:value={textoModal} disabled={incluirFormulario && !visibleCuerpoForm} style={incluirFormulario && !visibleCuerpoForm ? "opacity: 0.4;" : ""} />
          </div>

          <div class="seccion-input" style="background: #191922; padding: 12px; border-radius: 12px; border: 1px solid #2d2d3a; margin-top: 15px; opacity: {tipoModal !== 'base' ? '0.5' : '1'}; transition: opacity 0.2s ease;">
            <div class="check-row" style="margin-bottom: 0;">
              <input type="checkbox" id="form-check" bind:checked={incluirFormulario} disabled={tipoModal !== 'base'} />
              <label for="form-check" class="label-texto-dark" style="margin: 0; font-weight: bold; color: #fff; cursor: {tipoModal !== 'base' ? 'not-allowed' : 'pointer'};">
                Inyectar Formulario demo
              </label>
            </div>

            {#if tipoModal !== 'base'}
              <span style="color: #ff5555; font-size: 0.75rem; display: block; margin-top: 6px; font-weight: 500;">
                ⚠ Los formularios solo están disponibles en el Modal Base.
              </span>
            {/if}

            {#if incluirFormulario && tipoModal === 'base'}
              <div transition:fade={{ duration: 150 }} style="margin-top: 14px; padding-top: 12px; border-top: 1px solid #2a2a38;">
                <span class="label-texto-dark" style="font-weight: bold; color: #AE6ABF; display: block; margin-bottom: 8px;">Estructura de Textos del Modal:</span>
                
                <div class="check-row" style="gap: 8px; margin-bottom: 6px;">
                  <input type="checkbox" id="v-title" bind:checked={visibleTituloForm} />
                  <label for="v-title" class="label-texto-dark" style="margin: 0; font-size: 0.8rem;">Mostrar Título Primario</label>
                </div>
                <div class="check-row" style="gap: 8px; margin-bottom: 6px;">
                  <input type="checkbox" id="v-sub" bind:checked={visibleSubTituloForm} />
                  <label for="v-sub" class="label-texto-dark" style="margin: 0; font-size: 0.8rem;">Mostrar Subtítulo</label>
                </div>
                <div class="check-row" style="gap: 8px; margin-bottom: 15px;">
                  <input type="checkbox" id="v-body" bind:checked={visibleCuerpoForm} />
                  <label for="v-body" class="label-texto-dark" style="margin: 0; font-size: 0.8rem;">Mostrar Texto Cuerpo</label>
                </div>

                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; border-top: 1px solid #2a2a38; padding-top: 10px;">
                  <span class="label-texto-dark" style="margin: 0; font-weight: bold;">Campos del Formulario ({inputsFormulario.length})</span>
                  {#if inputsFormulario.length < 5}
                    <button class="tab-btn-apply" onclick={agregarInputForm} style="padding: 2px 8px; border-radius: 6px; font-size: 0.75rem;">+ Campo</button>
                  {/if}
                </div>

                {#each inputsFormulario as campo, idx}
                  <div style="background: #22222d; padding: 8px; border-radius: 8px; margin-bottom: 8px; border: 1px solid #333;">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
                      <span style="font-size: 0.7rem; color: #888; font-family: monospace;">Campo #{idx + 1}</span>
                      <button onclick={() => eliminarInputForm(idx)} style="background: transparent; border: none; color: #ff5555; cursor: pointer; font-size: 0.8rem; font-weight: bold;">✕</button>
                    </div>
                    <div style="display: flex; flex-direction: column; gap: 4px;">
                      <input type="text" class="input-config" bind:value={campo.label} style="padding: 4px 8px; font-size: 0.75rem;" placeholder="Etiqueta / Título" />
                      <input type="text" class="input-config" bind:value={campo.placeholder} style="padding: 4px 8px; font-size: 0.75rem; opacity: 0.8;" placeholder="Texto guía (Placeholder)" />
                    </div>
                  </div>
                {/each}
              </div>
            {/if}
          </div>

          <div class="seccion-input" style="border-top: 1px solid #333; padding-top: 15px;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
              <span class="label-texto-dark" style="margin: 0;">Botones del Footer ({botones.length})</span>
              {#if botones.length < 3}
                <button class="tab-btn-apply" onclick={agregarBotón} style="padding: 2px 8px; border-radius: 6px;">+ Añadir</button>
              {/if}
            </div>
            
            {#each botones as boton, index}
              <div class="range-row" style="margin-bottom: 8px; gap: 6px;">
                <input type="text" class="input-config" bind:value={boton.texto} style="flex: 2; padding: 6px 10px; font-size: 0.8rem;" placeholder="Texto botón" />
                <select class="input-config" bind:value={boton.tipo} style="flex: 1.5; padding: 6px; font-size: 0.75rem;">
                  <option value="primario">OK (M)</option>
                  <option value="secundario">Borde</option>
                </select>
                <button class="input-config" onclick={() => eliminarBotón(index)} style="flex: 0.5; background: #3a1a1a; border-color: #552222; color: #ff5555; cursor: pointer; padding: 6px;">X</button>
              </div>
            {/each}
          </div>
        </div>

        <div class="panel-preview" style="display: flex; align-items: center; justify-content: center;">
          <div class="card-blanca" style="width: 100%; max-width: 500px; min-height: 400px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 24px; padding: 60px 40px;">
            <span class="tag-preview">Preview Final</span>
            <div class="header-preview-card" style="text-align: center;">
              <h2 class="titulo-preview-card">Componente Modal</h2>
              <p class="subtitulo-preview-card">Visualización en Sistema</p>
            </div>

            <button
              class="btn-mostrar-modal"
              onclick={() => mostrarModal = true}
              style="background: {colorBotonesModal}; color: white; border: none; padding: 14px 32px; border-radius: 10px; font-size: 1rem; font-weight: 600; cursor: pointer; transition: opacity 0.2s;"
              onmouseover={(e) => e.currentTarget.style.opacity = '0.85'}
              onmouseout={(e) => e.currentTarget.style.opacity = '1'}
            >
              Mostrar Modal
            </button>
          </div>

          <Modal
            bind:visible={mostrarModal}
            variant={tipoModal as 'base' | 'success' | 'error' | 'info'}
            title={tituloModal}
            subtitle={subTituloModal}
            body={textoModal}
            centered={esCentrado}
            buttons={botones}
            buttonColor={colorBotonesModal}
            overlayColor={overlayHex}
            overlayOpacity={overlayOpacidad}
            backgroundColor={fondoModal}
            customIcon={usarIconoPersonalizado ? svgPersonalizado : ''}
            onbuttonclick={() => mostrarModal = false}
          >
            {#if incluirFormulario && tipoModal === 'base'}
              <div transition:fade={{ duration: 200 }}>
                {#each inputsFormulario as campo}
                  <div style="margin-bottom: 16px; text-align: left;">
                    <label style="color: currentColor; text-align: left; margin-bottom: 6px; display: block; font-weight: 500; font-size: 0.9rem; opacity: 0.9;">
                      {campo.label}
                    </label>
                    <input
                      type="text"
                      placeholder={campo.placeholder}
                      style="border: 1px solid rgba(0, 0, 0, 0.2); border-radius: 8px; width: 100%; padding: 10px 12px; background: #ffffff; color: #111111; font-size: 0.9rem; box-sizing: border-box; display: block;"
                    />
                  </div>
                {/each}
              </div>
            {/if}
          </Modal>
        </div>

      </div>
    </div>
  </div>

{:else if vistaActiva === "BOTÓN"}
  <div class="pantalla-nueva" transition:fade>
    <nav class="nav-interna">
      <button class="back-btn" onclick={cerrarSeccion}>← Volver</button>
      <h2 class="titulo-editor">Editor de Componentes: Botón</h2>
    </nav>

    <div class="scroll-view">
      <div class="contenido-ventana estructura-editor" style="display: flex; gap: 24px;">
        
        <aside class="panel-configuracion">
          <h3 class="subtitulo-panel">Propiedades del Botón</h3>
          
          <div class="grupo-control">
            <label class="etiqueta-control">Texto del Botón</label>
            <input type="text" class="input-personalizado" bind:value={btn_texto} />
          </div>

          <div class="grupo-control">
            <label class="etiqueta-control">Variante (Estilo)</label>
            <select class="select-personalizado" bind:value={btn_tipo}>
              <option value="primario">Primario (Sólido)</option>
              <option value="secundario">Secundario (Contorno)</option>
              <option value="info">Info (Plano)</option>
            </select>
          </div>

          <div class="grupo-control">
            <label class="etiqueta-control">Color del Componente</label>
            <div style="display: flex; gap: 10px; align-items: center;">
              <input type="text" class="input-personalizado" bind:value={btn_color} style="text-transform: uppercase; flex: 1;" />
              <input type="color" bind:value={btn_color} style="width: 50px; height: 45px; border: none; background: transparent; cursor: pointer;" />
            </div>
          </div>

          <hr class="separador" />

          <div class="grupo-control">
            <label class="etiqueta-control">Visibilidad del Ícono</label>
            <label class="opcion-checkbox">
              <input type="checkbox" bind:checked={btn_incluirIconoIzquierda} />
              <span>Mostrar ícono a la izquierda</span>
            </label>
            <label class="opcion-checkbox">
              <input type="checkbox" bind:checked={btn_incluirIconoDerecha} />
              <span>Mostrar ícono a la derecha</span>
            </label>
          </div>

          {#if btn_incluirIconoIzquierda || btn_incluirIconoDerecha}
            <div class="grupo-control" transition:fade={{ duration: 150 }}>
              <label class="etiqueta-control">Seleccionar Ícono</label>
              <div class="grupo-selector-iconos">
                <div class="cuadrada-iconos">
                  {#each btn_bancoIconos as icono}
                    <button 
                      type="button"
                      class="tarjeta-icono-opcion {btn_iconoSeleccionadoId === icono.id ? 'activo' : ''}"
                      onclick={() => { btn_svgIcono = icono.svg; btn_iconoSeleccionadoId = icono.id; }}
                    >
                      {@html icono.svg}
                    </button>
                  {/each}
                </div>
              </div>
            </div>
          {/if}
        </aside>

        <section class="panel-vista-previa" style="background: #ffffff; border-radius: 16px; padding: 40px; flex: 1.5; display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 400px; box-shadow: 0 4px 20px rgba(0,0,0,0.05);">
          
          <h3 style="color: #ae6abf; font-size: 12px; font-weight: 800; letter-spacing: 2px; margin-bottom: 40px; text-transform: uppercase;">Previsualización en Vivo</h3>

          <div class="render-area" style="flex: 1; display: flex; align-items: center; justify-content: center; width: 100%;">
            <Button
              text={btn_texto}
              variant={btn_tipo as 'primario' | 'secundario' | 'info'}
              color={btn_color}
              iconLeft={btn_incluirIconoIzquierda ? btn_svgIcono : ''}
              iconRight={btn_incluirIconoDerecha ? btn_svgIcono : ''}
            />
          </div>

          <div class="depurador-codigo" style="background: #1a1a1a; padding: 12px 20px; border-radius: 10px; width: 100%; margin-top: 20px;">
            <code style="color: #d1d5db; font-size: 13px;">
              <span style="color: #ae6abf;">&lt;Button</span> variant="<span style="color: #569cd6;">{btn_tipo}</span>" color="<span style="color: #ce9178;">{btn_color}</span>" hasIcon="<span style="color: #569cd6;">{btn_incluirIconoIzquierda || btn_incluirIconoDerecha}</span>" <span style="color: #ae6abf;">/&gt;</span>
            </code>
          </div>
        </section>
      </div>
    </div>
  </div>


{:else if vistaActiva === "NOTIFICACIÓN TOAST"}
  <div class="pantalla-nueva" transition:fade>
    <nav class="nav-interna">
      <button class="back-btn" onclick={cerrarSeccion}>← Volver</button>
      <h2 class="titulo-editor">Editor de Componentes: Notificaciones Toast Avanzadas</h2>
    </nav>
    
    <div class="scroll-view">
      <div class="contenido-ventana estructura-editor-toast" style="display: flex; gap: 24px; align-items: flex-start; font-family: sans-serif;">
        
        <aside class="panel-configuracion" style="flex: 1; background: #191922; padding: 24px; border-radius: 16px; border: 1px solid #2d2d3a; color: white;">
          <h3 class="subtitulo-panel" style="color: #ae6abf; margin-top: 0; margin-bottom: 20px; font-size: 1.1rem; font-weight: 700;">Personalización</h3>
          
          <div class="grupo-control" style="margin-bottom: 16px;">
            <label class="etiqueta-control" for="toast-text" style="display: block; margin-bottom: 6px; font-size: 0.85rem; color: #b3b3b3;">Texto de la Notificación</label>
            <input type="text" id="toast-text" class="input-personalizado" bind:value={toast_titulo} style="width: 100%; padding: 10px; border-radius: 8px; border: 1px solid #444; background: #222; color: #fff; box-sizing: border-box;" />
          </div>

          <div class="grupo-control" style="margin-bottom: 16px;">
            <label class="etiqueta-control" for="toast-type" style="display: block; margin-bottom: 6px; font-size: 0.85rem; color: #b3b3b3;">Tipo de Alerta</label>
            <select id="toast-type" class="select-personalizado" bind:value={toast_tipo} style="width: 100%; padding: 10px; border-radius: 8px; border: 1px solid #444; background: #222; color: #fff; box-sizing: border-box;">
              <option value="success">Éxito (Verde)</option>
              <option value="error">Error (Rojo)</option>
              <option value="info">Información (Amarillo)</option>
              <option value="base">Básico (Gris Plano)</option>
            </select>
          </div>

          <div class="grupo-control" style="margin-bottom: 16px;">
            <div style="display: flex; justify-content: space-between; margin-bottom: 6px;">
              <label class="etiqueta-control" for="toast-time" style="font-size: 0.85rem; color: #b3b3b3;">Tiempo en pantalla</label>
              <span style="color: #ae6abf; font-weight: bold; font-size: 0.85rem;">{toast_duracionSegundos}s</span>
            </div>
            <input type="range" id="toast-time" min="1" max="10" step="1" bind:value={toast_duracionSegundos} style="width: 100%; accent-color: #ae6abf;" />
          </div>

          <div class="grupo-control" style="margin-bottom: 20px;">
            <label class="etiqueta-control" for="toast-anim" style="display: block; margin-bottom: 6px; font-size: 0.85rem; color: #b3b3b3;">Animación de entrada</label>
            <select id="toast-anim" class="select-personalizado" bind:value={toast_animacionSeleccionada} style="width: 100%; padding: 10px; border-radius: 8px; border: 1px solid #444; background: #222; color: #fff; box-sizing: border-box;">
              <option value="slide">Slide (Deslizar desde arriba)</option>
              <option value="fade">Fade (Aparición Suave)</option>
              <option value="bounce">Bounce (Efecto Rebote)</option>
            </select>
          </div>

          <div class="grupo-control" style="margin-bottom: 20px;">
            <label class="etiqueta-control" for="toast-color" style="display: block; margin-bottom: 6px; font-size: 0.85rem; color: #b3b3b3;">Color del Aura Neón</label>
            <div style="display: flex; gap: 10px; align-items: center;">
              <input type="color" id="toast-color" bind:value={toast_colorNeon} style="width: 50px; height: 38px; border: none; border-radius: 6px; background: transparent; cursor: pointer;" />
              <input type="text" bind:value={toast_colorNeon} style="flex: 1; padding: 9px; border-radius: 8px; border: 1px solid #444; background: #222; color: #fff; font-family: monospace; font-size: 0.9rem; text-align: center;" />
            </div>
          </div>

          <hr style="border: 0; border-top: 1px solid #2d2d3a; margin: 20px 0;" />

          <div class="grupo-control-checkbox" style="display: flex; align-items: center; justify-content: space-between; background: #22222f; padding: 12px; border-radius: 10px; border: 1px dashed #ae6abf; margin-bottom: 20px;">
            <div>
              <span style="display: block; font-size: 0.9rem; font-weight: bold; color: #fff;">Efecto Cyber Neon</span>
              <small style="color: #8a8a9e; font-size: 0.75rem;">Aura de luz titilante en fondo</small>
            </div>
            <input type="checkbox" bind:checked={toast_modoNeon} style="width: 18px; height: 18px; accent-color: #ae6abf; cursor: pointer;" />
          </div>

        </aside>

        <section class="panel-preview" style="display: flex; align-items: center; justify-content: center;">
          <div class="card-blanca" style="width: 100%; max-width: 500px; min-height: 400px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 24px; padding: 60px 40px;">
            <span class="tag-preview">Preview Final</span>
            <div class="header-preview-card" style="text-align: center;">
              <h2 class="titulo-preview-card">Componente Toast</h2>
              <p class="subtitulo-preview-card">Visualización en Sistema</p>
            </div>

            <button
              class="btn-lanzar-toast"
              onclick={lanzarToast}
              style="background: #ae6abf; color: white; border: none; padding: 14px 32px; border-radius: 10px; font-size: 1rem; font-weight: 600; cursor: pointer; transition: opacity 0.2s; box-shadow: 0 4px 14px rgba(174, 106, 191, 0.3);"
            >
              Lanzar Notificación
            </button>
          </div>

          <Toast
            bind:toasts={toast_lista}
            duration={toast_duracionSegundos}
            position="top-right"
            maxVisible={5}
          />
        </section>

      </div>
    </div>
  </div>

{:else if vistaActiva === "TOOLTIP"}
  <div class="pantalla-nueva" transition:fade>
    <nav class="nav-interna">
      <button class="back-btn" onclick={cerrarSeccion}>← Volver</button>
      <h2 class="titulo-editor">Editor: Tooltip Multimedia Dinámico</h2>
    </nav>
    
    <div class="scroll-view">
      <div class="contenido-ventana">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          
          <div class="bg-white dark:bg-[#1a1a1a] p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-zinc-800 space-y-4">
            <div class="grid grid-cols-2 gap-4 border-b border-gray-100 dark:border-zinc-800 pb-4">
              <label class="flex items-center gap-2 text-sm"><input type="checkbox" bind:checked={tt_mostrarTitulo}> Mostrar Título</label>
              <label class="flex items-center gap-2 text-sm"><input type="checkbox" bind:checked={tt_mostrarSubtitulo}> Mostrar Subtítulo</label>
              <label class="flex items-center gap-2 text-sm"><input type="checkbox" bind:checked={tt_mostrarDescripcion}> Mostrar Descripción</label>
              <label class="flex items-center gap-2 text-sm"><input type="checkbox" bind:checked={tt_mostrarMultimedia}> Mostrar Multimedia</label>
            </div>

            <input type="text" bind:value={tt_btnTexto} placeholder="Texto del botón" class="w-full bg-gray-50 dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl px-3 py-2 text-sm" />
            <input type="text" bind:value={tt_titulo} placeholder="Título" class="w-full bg-gray-50 dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl px-3 py-2 text-sm" />
            <input type="text" bind:value={tt_subtitulo} placeholder="Subtítulo" class="w-full bg-gray-50 dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl px-3 py-2 text-sm" />
            <textarea bind:value={tt_descripcion} placeholder="Descripción..." class="w-full bg-gray-50 dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl px-3 py-2 text-sm h-20"></textarea>

            <div class="pt-2 grid grid-cols-3 gap-4">
               <div>
                  <label class="text-[10px] font-bold text-gray-400 uppercase">Color Fondo</label>
                  <input type="color" bind:value={tt_bgHex} class="w-full h-8 rounded-lg cursor-pointer" />
               </div>
               <div>
                  <label class="text-[10px] font-bold text-gray-400 uppercase">Color Botón</label>
                  <input type="color" bind:value={tt_btnColor} class="w-full h-8 rounded-lg cursor-pointer" />
               </div>
               <div>
                   <label class="text-[10px] font-bold text-gray-400 uppercase">Radio (px)</label>
                   <input type="number" bind:value={tt_borderRadius} class="w-full h-8 bg-gray-50 dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-lg px-2 text-sm" />
                </div>
             </div>

             <div class="pt-2">
                <label class="text-[10px] font-bold text-gray-400 uppercase" style="display: block; margin-bottom: 4px;">Posición del Tooltip</label>
                <select bind:value={tt_posicion} style="width: 100%; padding: 8px 10px; border-radius: 8px; border: 1px solid #444; background: #222; color: #fff; font-size: 0.85rem;">
                   <option value="bottom">Abajo</option>
                   <option value="top">Arriba</option>
                   <option value="left">Izquierda</option>
                   <option value="right">Derecha</option>
                </select>
             </div>
            
            <div class="pt-2">
              <div class="dropzone-container border-2 border-dashed border-gray-300 dark:border-zinc-700 rounded-2xl p-6 flex flex-col items-center justify-center text-center cursor-pointer hover:border-[#ae6abf] transition-colors bg-gray-50 dark:bg-zinc-900/50">
                <input type="file" id="file-upload" class="hidden" accept="image/*,video/*" onchange={manejarArchivoTooltip} />
                <label for="file-upload" class="px-6 py-2 bg-[#ae6abf] text-white text-sm font-semibold rounded-xl cursor-pointer hover:bg-[#9656a6]">Seleccionar archivo</label>
              </div>
            </div>
          </div>

          <div class="bg-gray-50 dark:bg-zinc-900 border border-dashed border-gray-200 dark:border-zinc-800 rounded-2xl p-8 flex flex-col items-center justify-center min-h-[300px] relative">
            <Tooltip
              text={tt_btnTexto}
              title={tt_titulo}
              subtitle={tt_subtitulo}
              description={tt_descripcion}
              bgColor={tt_bgHex}
              btnColor={tt_btnColor}
              borderRadius={tt_borderRadius}
              mediaSrc={typeof tt_archivoMultimedia === 'string' ? tt_archivoMultimedia : ''}
              isVideo={tt_esVideo}
              showTitle={tt_mostrarTitulo}
              showSubtitle={tt_mostrarSubtitulo}
              showDescription={tt_mostrarDescripcion}
              showMedia={tt_mostrarMultimedia}
              position={tt_posicion as 'top' | 'bottom' | 'left' | 'right'}
            />
          </div>
        </div>
      </div>
    </div>
  </div>


{:else if vistaActiva === "TABS"}
  <div class="pantalla-nueva" transition:fade>
    <nav class="nav-interna">
      <button class="back-btn" onclick={cerrarSeccion}>← Volver</button>
      <h2 class="titulo-editor">Editor de Componentes: Tabs</h2>
    </nav>
    
    <div class="scroll-view bg-[#0e0e0e]">
      <div class="contenido-ventana">
        
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          
          <div class="bg-[#1a1a1a] p-6 rounded-2xl shadow-sm border border-zinc-800 space-y-6">
            <div class="flex items-center gap-3 border-b border-zinc-800 pb-4">
              <div class="p-2 bg-[#ae6abf]/10 text-[#ae6abf] rounded-lg">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="M12 4v16"/><path d="M2 8h20"/></svg>
              </div>
              <div>
                <h3 class="text-base font-bold text-white">Opciones de Pestañas</h3>
                <p class="text-xs text-zinc-400">Gestiona y personaliza las etiquetas de navegación</p>
              </div>
            </div>

            <div class="space-y-4">
              <div class="flex flex-col space-y-1.5">
                <label for="tabs-variant-select" class="text-xs font-bold text-gray-500 uppercase tracking-wider">Estilo Visual</label>
                <select 
                  id="tabs-variant-select"
                  class="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2.5 text-sm text-zinc-200 focus:outline-none focus:ring-2 focus:ring-[#ae6abf] cursor-pointer"
                  bind:value={tabs_estiloVariante}
                >
                  <option value="linea">Línea Inferior </option>
                  <option value="pills">Botones Redondeados </option>
                </select>
              </div>

              <div class="flex flex-col space-y-1.5">
                <label for="tabs-size-select" class="text-xs font-bold text-gray-500 uppercase tracking-wider">Tamaño</label>
                <select
                  id="tabs-size-select"
                  class="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2.5 text-sm text-zinc-200 focus:outline-none focus:ring-2 focus:ring-[#ae6abf] cursor-pointer"
                  bind:value={tabs_size}
                >
                  <option value="sm">Pequeño</option>
                  <option value="md">Mediano</option>
                  <option value="lg">Grande</option>
                </select>
              </div>

              <div class="space-y-3">
                <div class="flex items-center justify-between">
                  <label class="text-xs font-bold text-gray-500 uppercase tracking-wider block">Editar Etiquetas</label>
                  
                  <button 
                    type="button"
                    class="text-xs font-semibold text-[#ae6abf] hover:text-[#9656a6] transition-colors flex items-center gap-1 focus:outline-none"
                    onclick={agregarNuevaTab}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                    Añadir Tab
                  </button>
                </div>

                <div class="space-y-2.5 max-h-[240px] overflow-y-auto pr-1">
                  {#each tabs_lista as tab, i (tab.id)}
                    <div class="flex items-center gap-2" transition:fade={{ duration: 100 }}>
                      <span class="text-xs font-mono text-gray-400 w-5">#{i + 1}</span>
                      <input 
                        type="text" 
                        class="flex-1 bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-zinc-200 focus:outline-none focus:ring-2 focus:ring-[#ae6abf]"
                        bind:value={tab.label}
                        placeholder="Nombre de la pestaña..."
                      />
                      
                      <button 
                        type="button"
                        class="p-2 text-gray-400 hover:text-red-500 rounded-lg hover:bg-zinc-900 transition-colors focus:outline-none"
                        disabled={tabs_lista.length <= 1} 
                        onclick={() => eliminarTab(tab.id)}
                        title="Eliminar pestaña"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                      </button>
                    </div>
                  {/each}
                </div>
              </div>

              <div class="space-y-2">
                <label class="text-xs font-bold text-gray-500 uppercase tracking-wider block">Contenido de la pestaña activa</label>
                <textarea
                  class="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2.5 text-sm text-zinc-200 focus:outline-none focus:ring-2 focus:ring-[#ae6abf] min-h-[100px] resize-y"
                  value={tabs_contenidos[tabActivo?.id ?? ''] ?? ''}
                  oninput={(e) => {
                    const val = (e.target as HTMLTextAreaElement).value;
                    const id = tabActivo?.id;
                    if (id != null) tabs_contenidos = { ...tabs_contenidos, [id]: val };
                  }}
                  placeholder="Escribe el contenido para esta pestaña..."
                ></textarea>
              </div>

            </div>
          </div>

          <div class="bg-zinc-900/40 border border-dashed border-zinc-800 rounded-2xl p-8 flex flex-col min-h-[450px] relative">
            <span class="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-4 block">Visualización en Vivo</span>
            
            <div class="w-full bg-white rounded-xl border border-gray-100 shadow-sm p-6 md:p-8 flex flex-col flex-1">
              <Tabs
                bind:tabs={tabs_lista}
                variant={tabs_estiloVariante as 'linea' | 'pills'}
                size={tabs_size as 'sm' | 'md' | 'lg'}
              >
                {#snippet children({ tab })}
                  <div class="space-y-4">
                    <p class="text-xl font-bold text-black">{tab.label}</p>
                    <p class="text-base text-black/80 leading-relaxed whitespace-pre-wrap">
                      {tabs_contenidos[tab.id] ?? ''}
                    </p>
                  </div>
                {/snippet}
              </Tabs>
            </div>
          </div>

        </div>

      </div>
    </div>
  </div>

{:else if vistaActiva === "ACORDEÓN"}
  <div class="pantalla-nueva" transition:fade>
    <nav class="nav-interna">
      <button class="back-btn" onclick={cerrarSeccion}>← Volver</button>
      <h2 class="titulo-editor">Editor de Componentes: Acordeón </h2>
    </nav>
    
    <div class="scroll-view bg-[#0e0e0e]">
      <div class="contenido-ventana">
        
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          
          <div class="bg-[#1a1a1a] p-6 rounded-2xl shadow-sm border border-zinc-800 space-y-6">
            <div class="flex items-center justify-between border-b border-zinc-800 pb-4">
              <div class="flex items-center gap-3">
                <div class="p-2 bg-[#ae6abf]/10 text-[#ae6abf] rounded-lg">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/></svg>
                </div>
                <div>
                  <h3 class="text-base font-bold text-white">Configuración Global</h3>
                  <p class="text-xs text-zinc-400">Personaliza comportamiento y diseño</p>
                </div>
              </div>
              <button 
                onclick={acor_agregarSeccion}
                class="bg-[#ae6abf] hover:bg-[#9a5bad] text-white text-xs font-bold py-2 px-4 rounded-lg transition-colors"
              >
                + Nueva
              </button>
            </div>

            <div class="space-y-4">
              <label class="flex items-center gap-3 p-3 bg-zinc-900/50 rounded-xl border border-zinc-800 cursor-pointer hover:bg-zinc-800 transition-colors">
                <input type="checkbox" bind:checked={acor_allowMultiple} class="w-4 h-4 accent-[#ae6abf]" />
                <span class="text-sm text-zinc-200 font-medium">Permitir múltiples paneles abiertos</span>
              </label>

              <hr class="border-zinc-800" />

              <div class="space-y-6">
                <p class="text-[10px] font-bold text-[#ae6abf] uppercase tracking-widest">Contenido de Secciones</p>
                
                    {#each acor_items as item, i}
                  <div class="p-4 bg-zinc-900/30 rounded-xl border border-zinc-800 space-y-3 relative">
                    <div class="flex justify-between items-center">
                      <span class="text-[10px] text-zinc-500 font-bold uppercase">Sección {i + 1}</span>
                      <div class="flex gap-2">
                        {#if acor_items.length > 1}
                          <button onclick={() => acor_eliminarSeccion(i)} class="text-red-400 hover:text-red-300 text-[10px] uppercase font-bold">Eliminar</button>
                        {/if}
                        <input type="color" bind:value={item.color} class="w-6 h-6 rounded-full bg-transparent cursor-pointer border-none" />
                      </div>
                    </div>
                    
                    <input 
                      type="text" 
                      bind:value={item.title} 
                      placeholder="Título de la sección..." 
                      class="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-white focus:ring-1 focus:ring-[#ae6abf] outline-none"
                    />
                    
                    <textarea 
                      bind:value={item.content} 
                      placeholder="Contenido descriptivo..." 
                      class="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-xs text-zinc-400 h-20 outline-none focus:ring-1 focus:ring-[#ae6abf]"
                    ></textarea>
                  </div>
                {/each}
              </div>
            </div>
          </div>

          <div class="bg-zinc-900/40 border border-dashed border-zinc-800 rounded-2xl p-6 flex flex-col min-h-[400px] relative">
            <span class="text-[10px] font-bold text-[#ae6abf] uppercase tracking-wider mb-4 block text-center">Vista Previa Interactiva</span>

            <div class="flex flex-col gap-3 w-full max-w-md mx-auto">
              <Accordion
                bind:items={acor_items}
                allowMultiple={acor_allowMultiple}
              />
            </div>

            <p class="text-[10px] text-zinc-500 mt-6 text-center">
              Modo actual: <span class="text-[#ae6abf] font-bold uppercase">{acor_allowMultiple ? 'Multitarea' : 'Foco Único'}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>

{:else if vistaActiva === "SIDEBAR"}
  <div class="pantalla-nueva" transition:fade>
    <nav class="nav-interna">
      <button class="back-btn" onclick={cerrarSeccion}>← Volver</button>
      <h2 class="titulo-editor">Editor de Componentes: Sidebar</h2>
    </nav>
    
    <div class="scroll-view bg-[#0e0e0e]">
      <div class="contenido-ventana">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          
          <div class="bg-[#1a1a1a] p-6 rounded-2xl shadow-sm border border-zinc-800 space-y-6">
            <h3 class="text-white font-semibold">Configurar Opciones</h3>
            
            <div class="grid grid-cols-2 gap-4">
              <label class="flex flex-col gap-1">
                <span class="text-xs text-zinc-400">Fondo Sidebar</span>
                <input type="color" bind:value={side_colorFondo} class="w-full h-8 rounded cursor-pointer bg-transparent border-0" />
              </label>
              <label class="flex flex-col gap-1">
                <span class="text-xs text-zinc-400">Color Selección</span>
                <input type="color" bind:value={side_colorIconos} class="w-full h-8 rounded cursor-pointer bg-transparent border-0" />
              </label>
            </div>
            
            <div class="space-y-2">
              {#each side_opciones as op, i}
                <div class="flex gap-2">
                  <input bind:value={op.texto} class="w-full bg-zinc-800 p-2 rounded text-white text-sm" placeholder="Nombre opción" />
                  <button onclick={() => side_opciones.splice(i, 1)} class="text-red-400 px-2">X</button>
                </div>
              {/each}
              <button onclick={() => side_opciones.push({id: Date.now(), texto: "Nueva Opción"})} class="w-full border border-dashed border-zinc-700 py-2 text-zinc-400 text-sm hover:bg-zinc-800 rounded">
                + Añadir Opción
              </button>
            </div>

            <label class="flex items-center justify-between p-4 bg-zinc-900/50 rounded-xl border border-zinc-800">
              <span class="text-sm text-zinc-300">Posición: {side_posicionLateral}</span>
              <button onclick={alternarPosicion} class="px-3 py-1 bg-[#ae6abf] text-white rounded text-xs">Cambiar</button>
            </label>
          </div>

          <div class="bg-zinc-900/40 border border-dashed border-zinc-800 rounded-2xl p-6 flex flex-col items-center justify-center">
            <div class="relative rounded-xl shadow-2xl flex overflow-hidden border border-zinc-700 bg-white" style="width: 360px; height: 400px;">
              
              <Sidebar
                items={side_opciones.map(o => ({ id: o.id, label: o.texto }))}
                bind:selected={side_opcionSeleccionada}
                bgColor={side_colorFondo}
                accentColor={side_colorIconos}
                position={side_posicionLateral === 'izquierda' ? 'left' : 'right'}
                bind:open={side_estaAbierto}
                widthOpen={200}
                widthClosed={70}
              />

              <div class="flex-1 bg-zinc-50 p-6" style="color: #000000;">
                <h4 class="text-lg font-bold">Vista de: {side_opcionSeleccionada}</h4>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  </div>

{:else if vistaActiva === "CARRUSEL DE IMÁGENES"}
  <div class="pantalla-nueva" transition:fade>
    <nav class="nav-interna flex items-center gap-4 mb-8">
      <button class="back-btn" onclick={cerrarSeccion}>← Volver</button>
      <h2 class="text-white text-lg font-normal">Editor de Componentes: CARRUSEL DE IMÁGENES</h2>
    </nav>
    
    <div class="scroll-view bg-[#0e0e0e] p-8">
      <div class="contenido-ventana max-w-7xl mx-auto">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          <div class="bg-[#1a1a1a] p-6 rounded-2xl border border-zinc-800 space-y-6 overflow-y-auto max-h-[600px]">
            <div class="space-y-4">
              <h3 class="text-white font-semibold">1. Contenido del Slide {car_slides.length > 0 ? car_indice + 1 : 0}</h3>
              
              <div class="grid grid-cols-2 gap-4">
                <div>
                  <p class="text-zinc-400 text-xs mb-2">Subir de PC</p>
                  <div class="border border-zinc-700 rounded-xl p-2 bg-transparent">
                    <input type="file" accept="image/*" onchange={manejarArchivoLocal} class="w-full text-xs text-zinc-400 file:mr-2 file:py-1 file:px-2 file:rounded-md file:border-0 file:text-[10px] file:bg-zinc-800 file:text-white"/>
                  </div>
                </div>
                <div>
                  <p class="text-zinc-400 text-xs mb-2">Agregar por URL</p>
                  <input type="text" bind:value={nuevaImgUrl} onkeydown={(e) => e.key === 'Enter' && agregarSlideUrl()} placeholder="https://..." class="w-full border border-zinc-700 rounded-xl p-2.5 bg-transparent text-white text-xs"/>
                </div>
              </div>

              {#if car_slides.length > 0}
                <input type="text" bind:value={car_slides[car_indice].titulo} placeholder="Título del Slide" class="w-full bg-zinc-900 p-2 rounded text-white text-sm border border-zinc-800"/>
                <input type="text" bind:value={car_slides[car_indice].desc} placeholder="Descripción" class="w-full bg-zinc-900 p-2 rounded text-white text-sm border border-zinc-800"/>
                <input type="text" bind:value={car_slides[car_indice].txtBoton} placeholder="Texto del Botón" class="w-full bg-zinc-900 p-2 rounded text-white text-sm border border-zinc-800"/>
                
                <div class="flex gap-4">
                  <div class="flex-1">
                    <span class="text-xs text-zinc-500 block mb-1">Color Texto</span>
                    <input type="color" bind:value={car_slides[car_indice].colorTexto} class="w-full h-8 rounded bg-transparent"/>
                  </div>
                  <div class="flex-1">
                    <span class="text-xs text-zinc-500 block mb-1">Color Botón</span>
                    <input type="color" bind:value={car_slides[car_indice].colorBoton} class="w-full h-8 rounded bg-transparent"/>
                  </div>
                </div>

                <button onclick={() => { 
                    car_slides.splice(car_indice, 1); 
                    if(car_indice >= car_slides.length) car_indice = Math.max(0, car_slides.length - 1); 
                  }} 
                  class="w-full mt-4 py-2 bg-red-900/20 text-red-500 border border-red-900/50 rounded text-xs hover:bg-red-900/40 transition-colors">
                  Eliminar este slide
                </button>
              {/if}
            </div>

            <hr class="border-zinc-800"/>

            <div class="space-y-4">
              <h3 class="text-white font-semibold">2. Estilo y Posición</h3>
              
              <div class="grid grid-cols-2 gap-4">
                <select bind:value={carruselConfig.alignY} class="bg-zinc-900 p-2 rounded text-white text-sm border border-zinc-800">
                  <option value="justify-start">Parte Superior</option>
                  <option value="justify-center">Parte Central</option>
                  <option value="justify-end">Parte Inferior</option>
                </select>
                <select bind:value={carruselConfig.alignX} class="bg-zinc-900 p-2 rounded text-white text-sm border border-zinc-800">
                  <option value="items-start">Izquierda</option>
                  <option value="items-center">Centro</option>
                  <option value="items-end">Derecha</option>
                </select>
              </div>

              <div class="grid grid-cols-2 gap-4">
                <div>
                  <span class="text-xs text-zinc-500 block mb-1">Color Flechas</span>
                  <input type="color" bind:value={carruselConfig.colorFlechas} class="w-full h-8 rounded bg-transparent"/>
                </div>
                <div>
                  <span class="text-xs text-zinc-500 block mb-1">Transparencia Flechas</span>
                  <input type="range" min="0" max="1" step="0.1" bind:value={carruselConfig.opacidadFlechas} class="w-full accent-[#ae6abf]"/>
                </div>
              </div>

              <label class="flex items-center justify-between text-zinc-300 text-sm">
                Segundos Autoplay: <input type="number" bind:value={carruselConfig.segundos} class="w-12 bg-zinc-900 p-1 rounded text-center border border-zinc-800"/>
              </label>

              <div class="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-zinc-400">
                <label class="flex items-center gap-2"><input type="checkbox" bind:checked={carruselConfig.infoVisible} /> Info visible</label>
                <label class="flex items-center gap-2"><input type="checkbox" bind:checked={carruselConfig.btnVisible} /> Botón visible</label>
                <label class="flex items-center gap-2"><input type="checkbox" bind:checked={carruselConfig.flechasVisible} /> Flechas</label>
                <label class="flex items-center gap-2"><input type="checkbox" bind:checked={carruselConfig.autoPlay} /> Autoplay</label>
              </div>
            </div>
          </div>

          <div class="bg-zinc-900/40 border border-dashed border-zinc-800 rounded-3xl p-6 flex flex-col items-center justify-center">
            {#if car_slides.length > 0}
              <Carousel
                slides={car_slides.map(s => ({ id: s.id, title: s.titulo, description: s.desc, image: s.img, buttonText: s.txtBoton, textColor: s.colorTexto, buttonColor: s.colorBoton }))}
                showInfo={carruselConfig.infoVisible}
                showButton={carruselConfig.btnVisible}
                showArrows={carruselConfig.flechasVisible}
                autoPlay={carruselConfig.autoPlay}
                interval={carruselConfig.segundos}
                arrowColor={carruselConfig.colorFlechas}
                arrowOpacity={carruselConfig.opacidadFlechas}
                alignY={carruselConfig.alignY}
                alignX={carruselConfig.alignX}
                width={450}
                height={300}
              />
            {:else}
              <div class="text-zinc-500 text-sm italic">No hay slides disponibles...</div>
            {/if}
            <p class="text-zinc-500 text-[10px] mt-4 uppercase tracking-widest">Vista Previa Profesional</p>
          </div>
        </div>
      </div>
    </div>
  </div>

{:else if vistaActiva === "TOGGLE"}
  <div class="pantalla-nueva" transition:fade>
    <nav class="w-full flex items-center gap-6 px-8 py-5 bg-[#1a1a1a] border-b border-zinc-800 mb-8">
      <button class="bg-[#ae6abf] text-white px-5 py-2 rounded-lg font-medium text-sm hover:opacity-90 transition-opacity" onclick={cerrarSeccion}>← Volver</button>
      <h2 class="text-white text-base font-normal tracking-wide">Editor de Componentes: TOGGLE</h2>
    </nav>
    <div class="px-8 flex gap-10 items-start max-w-7xl mx-auto">
      <div class="panel-editor" style="width: 320px; flex-shrink: 0; background: #1a1a1a; padding: 28px; border-radius: 24px; border: 1px solid #333;">
        <h3 class="font-medium text-[#ae6abf] text-sm mb-6 uppercase tracking-wider">Configuración</h3>
        <div class="seccion-input mb-6">
          <p class="mb-2 text-xs text-zinc-400 font-medium">Color Fondo (Activo):</p>
          <input type="color" bind:value={int_colorOn} class="w-full h-10 cursor-pointer rounded-lg border-0 bg-transparent" />
        </div>
        <div class="seccion-input mb-6">
          <p class="mb-2 text-xs text-zinc-400 font-medium">Color Fondo (Inactivo):</p>
          <input type="color" bind:value={int_colorOff} class="w-full h-10 cursor-pointer rounded-lg border-0 bg-transparent" />
        </div>
        <div class="seccion-input">
          <p class="mb-2 text-xs text-zinc-400 font-medium">Tamaño del TOGGLE: {int_ancho}px</p>
          <input type="range" min="60" max="160" bind:value={int_ancho} class="w-full accent-[#ae6abf]" />
        </div>
      </div>
      <div class="panel-preview flex-1 bg-[#f0f2f5] p-10 rounded-[32px] shadow-sm min-h-[400px] flex flex-col">
        <h1 class="text-base font-semibold text-black uppercase tracking-wide mb-8">Visualización</h1>
        <div class="flex-1 flex items-center justify-center">
          <div class="p-12 bg-white rounded-3xl shadow-sm border border-zinc-100 flex flex-col items-center">
            <Toggle
              bind:active={int_activo}
              colorOn={int_colorOn}
              colorOff={int_colorOff}
              size={int_ancho}
            />
            <div class="mt-6 text-center">
              <span class="text-sm font-bold uppercase tracking-widest" style="color: {int_activo ? int_colorOn : '#71717a'}">{int_activo ? "Encendido" : "Apagado"}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

{:else if vistaActiva === "UPLOADER"}
  <div class="pantalla-nueva" transition:fade>
    <nav class="w-full flex items-center gap-6 px-8 py-5 bg-[#1a1a1a] border-b border-zinc-800 mb-8">
      <button class="bg-[#ae6abf] text-white px-5 py-2 rounded-lg font-medium text-sm hover:opacity-90 transition-opacity" onclick={cerrarSeccion}>← Volver</button>
      <h2 class="text-white text-base font-normal tracking-wide">Editor de Componentes: UPLOADER</h2>
    </nav>
    
    <div class="px-8 flex gap-10 items-start max-w-7xl mx-auto">
      <div class="w-[320px] bg-[#1a1a1a] p-8 rounded-3xl border border-zinc-800">
        <h3 class="text-[#ae6abf] font-medium text-sm mb-6 uppercase tracking-wider">Configuración</h3>
        
        <div class="mb-6">
          <p class="text-zinc-400 text-xs mb-2">Texto guía:</p>
          <input type="text" bind:value={up_texto} class="w-full p-3 rounded-xl bg-zinc-900 text-white text-sm border border-zinc-700" />
        </div>
        
        <div class="mb-6">
          <p class="text-zinc-400 text-xs mb-2">Color de Borde / Botón:</p>
          <input type="color" bind:value={up_colorBorde} class="w-full h-10 cursor-pointer rounded-lg bg-transparent border-0" />
        </div>

        <div class="mb-4">
          <p class="text-zinc-400 text-xs mb-2">Ancho: {up_ancho}px</p>
          <input type="range" min="200" max="600" bind:value={up_ancho} class="w-full accent-[#ae6abf]" />
        </div>

        <div>
          <p class="text-zinc-400 text-xs mb-2">Alto: {up_alto}px</p>
          <input type="range" min="150" max="400" bind:value={up_alto} class="w-full accent-[#ae6abf]" />
        </div>
      </div>

      <div class="flex-1 bg-[#f0f2f5] p-10 rounded-[32px] shadow-sm min-h-[400px]">
        <h1 class="text-base font-semibold text-black uppercase tracking-wide mb-8">Visualización</h1>
        <div class="flex justify-center items-center mt-10">
          <Uploader
            text={up_texto}
            borderColor={up_colorBorde}
            iconColor={up_colorBorde}
            width={up_ancho}
            height={up_alto}
          />
        </div>
      </div>
    </div>
  </div>

{:else if vistaActiva === "STEPPER"}
  <div class="pantalla-nueva" transition:fade>
    <nav class="w-full flex items-center gap-6 px-8 py-5 bg-[#1a1a1a] border-b border-zinc-800 mb-8">
      <button class="bg-[#ae6abf] text-white px-5 py-2 rounded-lg font-medium text-sm hover:opacity-90 transition-opacity" onclick={cerrarSeccion}>← Volver</button>
      <h2 class="text-white text-base font-normal tracking-wide">Editor de Componentes: STEPPER</h2>
    </nav>
    <div class="px-8 flex gap-8 max-w-6xl mx-auto items-start">
      <div class="w-80 bg-[#1a1a1a] p-8 rounded-3xl border border-[#333]">
        <h3 class="text-[#ae6abf] font-medium text-sm mb-6 uppercase tracking-wider">Configuración</h3>
        <div class="mb-4">
          <p class="text-xs text-zinc-400 mb-2">Color Activo (Pasos):</p>
          <input type="color" bind:value={st_colorActivo} class="w-full h-10 cursor-pointer bg-transparent border-0" />
        </div>
        <div class="mb-6">
          <p class="text-xs text-zinc-400 mb-2">Contenido del paso actual:</p>
          <textarea
            class="w-full p-3 rounded-xl bg-zinc-900 text-white text-sm border border-zinc-700 resize-y"
            rows="4"
            value={st_pasos[st_pasoActual - 1]?.content ?? ''}
            oninput={(e) => {
              const val = (e.target as HTMLTextAreaElement).value;
              st_actualizarContenido(st_pasos[st_pasoActual - 1].id, val);
            }}
          ></textarea>
        </div>
        <div class="mb-4">
          <p class="text-xs text-zinc-400 mb-2">Color Botón Volver:</p>
          <input type="color" bind:value={st_colorVolver} class="w-full h-10 cursor-pointer bg-transparent border-0" />
        </div>
        <div class="mb-4">
          <p class="text-xs text-zinc-400 mb-2">Color Botón Siguiente:</p>
          <input type="color" bind:value={st_colorSiguiente} class="w-full h-10 cursor-pointer bg-transparent border-0" />
        </div>
      </div>
      <div class="flex-1 bg-white p-12 rounded-[40px] shadow-xl min-h-[500px] border border-zinc-100 flex flex-col">
        <Stepper
          steps={st_pasos}
          bind:current={st_pasoActual}
          activeColor={st_colorActivo}
          backColor={st_colorVolver}
          nextColor={st_colorSiguiente}
        />
      </div>
    </div>
  </div>
{/if}
</main>


<style>
  /* ESTILOS BASE Y CONTENEDORES GENERALES */
  .dashboard-container {
    min-height: 100vh;
    background-color: #000;
    color: white;
    font-family: 'Segoe UI', sans-serif;
    padding: 2rem;
  }

  .header {
    border-left: 3px solid #AE6ABF;
    padding-left: 1.5rem;
    margin-bottom: 3rem;
  }

  .grid-menu {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
    gap: 2.5rem;
  }

  .pantalla-nueva {
    position: fixed;
    inset: 0;
    background: #0a0a0a;
    z-index: 1000;
    display: flex;
    flex-direction: column;
    animation: fadeIn 0.3s ease;
  }

  .nav-interna {
    background: #161616;
    padding: 1.2rem 3rem;
    border-bottom: 1px solid #333;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    gap: 20px;
  }

  .scroll-view {
    flex: 1;
    overflow-y: auto;
    padding: 40px 0;
  }

  .contenido-ventana {
    display: flex;
    gap: 3rem;
    padding: 0 4rem;
    align-items: flex-start;
    justify-content: center;
    min-height: min-content;
  }

  .back-btn {
    background: #AE6ABF;
    color: white;
    border: none;
    padding: 8px 18px;
    border-radius: 8px;
    cursor: pointer;
    font-weight: bold;
  }

  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }


  .glass-card {
    width: 100%;
    background: rgba(255, 255, 255, 0.03);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 16px;
    padding: 2.5rem;
    cursor: pointer;
    color: white;
    display: flex;
    flex-direction: column;
    align-items: center;
    transition: 0.3s;
  }

  .glass-card:hover {
    border-color: #AE6ABF;
    transform: translateY(-5px);
    background: rgba(255, 255, 255, 0.05);
  }

  .line {
    width: 0%;
    height: 2px;
    background: #AE6ABF;
    margin: 10px auto 0;
    transition: 0.3s;
  }

  .glass-card:hover .line {
    width: 50%;
  }


  /* PANEL LATERAL DEL EDITOR DE PROPIEDADES*/
  .panel-editor {
    width: 340px;
    background: #1a1a1a;
    padding: 2rem;
    border-radius: 20px;
    border: 1px solid #AE6ABF;
    flex-shrink: 0;
  }

  .magenta-title {
    color: #AE6ABF;
    margin-bottom: 1.5rem;
    font-size: 0.9rem;
    text-transform: uppercase;
    letter-spacing: 1px;
  }

  .seccion-input {
    margin-bottom: 1.2rem;
  }

  .label-texto-dark {
    color: #888;
    font-size: 0.75rem;
    margin-bottom: 6px;
    display: block;
  }

  .check-row {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .range-row {
    display: flex;
    gap: 10px;
  }


  /* COMPONENTES DE ENTRADA UNIFICADOS*/
  .input-config { 
    width: 100%; 
    padding: 10px; 
    background: #222222 !important; 
    border: 1px solid #333333; 
    border-radius: 8px; 
    color: white !important; 
    outline: none; 
    box-sizing: border-box; 
    font-size: 0.85rem;
    font-family: inherit;
    transition: border-color 0.2s ease, box-shadow 0.2s ease;
    color-scheme: dark !important; 
    appearance: none;
    -webkit-appearance: none;
    -moz-appearance: none;
  }
  
  .input-config option {
    background-color: #1a1a1a !important;
    color: #ffffff !important;
    padding: 8px;
  }

  .input-config:focus {
    border-color: #AE6ABF;
    box-shadow: 0 0 0 2px rgba(255, 0, 127, 0.2);
  }

  select.input-config {
    background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23ffffff' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><polyline points='6 9 12 15 18 9'></polyline></svg>") !important;
    background-repeat: no-repeat !important;
    background-position: right 12px center !important;
    background-size: 14px !important;
    padding-right: 35px !important;
    cursor: pointer;
  }


  /* ENTORNOS DE VISTA PREVIA */
  .panel-preview {
    flex: 1;
    max-width: 600px;
    display: flex;
    justify-content: center;
  }
  
  .panel-preview-tabla {
    flex: 1;
    width: 100%;
    display: flex;
    justify-content: flex-start;
    background: #f5f5f7;
    padding: 40px;
    border-radius: 24px;
    overflow-x: auto;
    box-sizing: border-box;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
    max-width: 1200px;
  }

  .card-blanca { 
    background: #f5f5f7;
    width: 850px;
    min-height: 280px;
    border-radius: 35px; 
    position: relative;
    display: flex;
    flex-direction: column;
    padding: 3rem;
    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.3);
    color: #333;
  }

  .card-range-ajustada {
    min-height: 680px;
    padding: 2.5rem;
  }
  
  .tag-preview { 
    position: absolute;
    top: 20px;
    right: 25px;
    font-size: 0.65rem; 
    color: #888;
    background: #ffffff;
    padding: 5px 14px;
    border-radius: 8px;
    font-weight: bold;
  }

  .header-preview-card {
    text-align: left;
    width: 100%;
    margin-bottom: 15px;
  }

  .titulo-preview-card {
    font-size: 1.6rem;
    font-weight: 700;
    margin: 0;
    color: #222;
  }

  .subtitulo-preview-card {
    font-size: 0.9rem;
    color: #777;
    margin-top: 5px;
  }


  /* ESTILOS ESPECÍFICOS DEL COMPONENTE INPUT*/
  .wrapper-input-dinamico {
    width: 100%;
    margin-top: 10px;
    display: flex;
    flex-direction: column;
  }

  .info-superior-input {
    display: flex;
    justify-content: flex-end;
    margin-bottom: 8px;
    width: 100%;
  }

  .char-count-final {
    font-size: 0.85rem;
    color: #a5a5a5;
    font-weight: 500;
  }

  .text-red {
    color: #ff4d4d;
  }

  .input-estilo-final {
    border-radius: 18px;
    border: 2px solid #e0e0e0;
    transition: 0.2s;
    box-sizing: border-box;
    background: white;
    font-size: 1rem;
    color: #333;
  }

  .input-estilo-final.error-active {
    border-color: #ff4d4d !important;
    box-shadow: 0 0 0 3px rgba(255, 77, 77, 0.15) !important;
  }

  .error-tooltip-figma {
    position: relative;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background-color: #d8d8d8;
    padding: 6px 14px;
    border-radius: 8px;
    margin-bottom: 10px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
    width: fit-content;
    animation: tooltip-bounce 0.3s ease-out;
  }

  /* La pequeña flecha inferior apuntando al input */
  .error-tooltip-figma::after {
    content: "";
    position: absolute;
    bottom: -6px;
    left: 20px;
    border-width: 6px 6px 0;
    border-style: solid;
    border-color: #d8d8d8 transparent;
    display: block;
    width: 0;
  }

  /* Icono redondo rojo con la X blanca */
  .error-icono-circular {
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: #ff4d4d;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    flex-shrink: 0;
  }

  /* Texto del error adaptado a la interfaz */
  .error-texto-figma {
    color: #333333;
    font-size: 0.85rem;
    font-weight: 500;
    font-family: system-ui, -apple-system, sans-serif;
    letter-spacing: -0.01em;
  }

  /* Animación sutil de entrada */
  @keyframes tooltip-bounce {
    0% { transform: translateY(3px); opacity: 0; }
    100% { transform: translateY(0); opacity: 1; }
  }


  /*  VISTA CALENDARIO Y SELECTORES COMPUESTOS*/
  .calendario-visual-box {
    background: white;
    border: 1px solid #e5e5e5;
    border-radius: 24px;
    padding: 20px;
    margin-top: 10px;
  }

  .calendario-mini-nav {
    display: flex;
    gap: 10px;
    margin-bottom: 15px;
  }
  
  .mini-sel-container { 
    flex: 1;
    position: relative;
    display: flex;
    align-items: center; 
    background: #f0f0f0;
    border-radius: 10px;
    overflow: hidden;
  }
  
  .mini-sel-nav { 
    width: 100%;
    background: transparent;
    border: none;
    padding: 8px 12px; 
    font-size: 0.8rem;
    font-weight: 600;
    cursor: pointer;
    appearance: none;
    outline: none;
    color: #333;
  }

  .arrow-icon { 
    position: absolute;
    right: 10px;
    font-size: 0.6rem;
    color: #888; 
    pointer-events: none; 
  }

  .grid-dias-range {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    text-align: center;
  }

  .dia-label-head {
    font-size: 0.7rem;
    font-weight: bold;
    color: #bbb;
    margin-bottom: 10px;
  }
  
  .dia-celda { 
    padding: 10px 0;
    font-size: 0.8rem;
    color: #555;
    background: transparent;
    border: none;
    cursor: pointer;
    transition: 0.2s;
  }

  .dia-celda.rango-activo {
    background-color: #d9cece;
  }

  .dia-celda.punto-fijo { 
    background-color: var(--rango-color) !important;
    color: var(--texto-dinamico) !important;
    font-weight: bold;
    border-radius: 50%;
    aspect-ratio: 1; 
  }

  .controles-integrados { 
    margin-top: 25px; 
    border-top: 1px solid #eee; 
    padding-top: 20px;
  }
  
  .input-config-light {
    width: 100%;
    padding: 10px;
    background: #fff;
    border: 1px solid #ddd;
    border-radius: 8px;
    font-size: 0.85rem;
  }

  .color-input {
    width: 100%;
    height: 35px;
    border: none;
    cursor: pointer;
    background: transparent;
  }


  /* COMPONENTE SELECT MODULAR INTERACTIVO*/
  .ux-select-wrapper {
    margin-top: 25px;
    background: #ffffff;
    border: 1px solid #e0e0e0;
    border-radius: 14px;
    overflow: hidden;
    box-shadow: 0 8px 25px rgba(0,0,0,0.04);
  }

  .ux-sel-header {
    padding: 14px 18px;
    background: #fff;
    border-bottom: 1px solid #f2f2f2;
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 0.9rem;
    color: #444;
    font-weight: 500;
  }

  .ux-sel-arrow {
    color: #ccc;
    font-size: 0.6rem;
  }

  .ux-sel-content {
    padding: 10px;
    background: #fff;
  }

  .ux-sel-search-field {
    background: #f7f7f7;
    padding: 8px 12px;
    border-radius: 8px;
    margin-bottom: 10px;
    border: 1px solid #eee;
  }
  
  .ux-sel-search-field input {
    background: transparent;
    border: none;
    outline: none;
    width: 100%;
    font-size: 0.85rem;
  }

  .ux-sel-options-container {
    max-height: 180px;
    overflow-y: auto;
  }

  .ux-sel-item-btn {
    width: 100%;
    text-align: left;
    padding: 10px 12px;
    border: none;
    background: transparent;
    border-radius: 6px;
    font-size: 0.85rem;
    cursor: pointer;
    display: flex;
    justify-content: space-between;
    color: #555;
    transition: background 0.2s;
  }

  .ux-sel-item-btn:hover {
    background: #f5f5f5;
    color: #000;
  }
  
  .ux-sel-item-btn.is-active {
    background: #fdf2f9;
    color: #AE6ABF;
    font-weight: 600;
  }

  .ux-sel-disabled-msg {
    padding: 20px;
    text-align: center;
    color: #bbb;
    font-size: 0.8rem;
    font-style: italic;
    background: #fafafa;
    border-radius: 8px;
  }


  /* INPUT UNIFICADO DE RANGOS */
  .seccion-input-unificado {
    width: 100%;
    margin-top: 10px;
  }

  .input-rango-unificado {
    display: flex;
    justify-content: space-between;
    align-items: center;
    background-color: #ffffff;
    border: 1px solid #cccccc;
    border-radius: 10px;
    padding: 10px 14px;
    width: 100%;
    box-sizing: border-box;
    font-family: sans-serif;
  }

  .input-rango-unificado:hover {
    border-color: #999999;
  }

  .texto-rango-valores {
    color: #333333;
    font-size: 14px;
    font-weight: 500;
  }

  .icono-calendario-svg {
    color: #888888;
    display: flex;
    align-items: center;
  }

  .bloque-fecha {
    display: flex;
    flex-direction: column;
    align-items: center;
    flex: 1;
  }

  .label-f {
    font-size: 11px;
    color: #8c8c8c;
    font-weight: 600;
    margin-bottom: 2px;
  }

  .valor-f {
    font-size: 13.5px;
    color: #222222;
    font-weight: 500;
    font-family: sans-serif;
  }

  .separador-f {
    color: #bbbbbb;
    font-weight: bold;
    font-size: 16px;
    user-select: none;
  }


  /* COMPONENTE MODAL MODULAR*/
  .mdl-contenedor {
    width: 100%;
    max-width: 460px;
    border-radius: 24px;
    padding: 2.2rem;
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.25);
    position: relative;
    display: flex;
    flex-direction: column;
    box-sizing: border-box;
    color: #222222;
    font-family: 'Segoe UI', sans-serif;
    text-align: left;
    align-items: flex-start;
    transition: all 0.2s ease-in-out;
  }

  .mdl-contenedor.mdl-centrado {
    text-align: center;
    align-items: center;
  }

  .mdl-cerrar-esquina {
    position: absolute;
    top: 20px;
    right: 22px;
    background: transparent;
    border: none;
    font-size: 1.4rem;
    color: #999;
    cursor: pointer;
    line-height: 1;
  }

  .mdl-cerrar-esquina:hover {
    color: #333;
  }

  .mdl-icono-wrapper {
    width: 56px;
    height: 56px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 1.2rem;
  }

  .mdl-ico-success {
    background-color: #e6f7ed;
    color: #24b45e;
  }

  .mdl-ico-error {
    background-color: #fdecee;
    color: #ef4444;
  }

  .mdl-ico-info {
    background-color: #fef7e7;
    color: #f59e0b;
  }

  .mdl-textos {
    width: 100%;
  }

  .mdl-titulo {
    font-size: 1.35rem;
    font-weight: 700;
    margin: 0 0 6px 0;
    color: #111111;
  }

  .mdl-subtitulo {
    font-size: 0.9rem;
    color: #666666;
    margin: 0 0 12px 0;
    font-weight: 500;
  }

  .mdl-cuerpo {
    font-size: 0.88rem;
    color: #555555;
    margin: 0 0 1.5rem 0;
    line-height: 1.5;
  }

  .mdl-formulario-ranura {
    width: 100%;
    background: #9f7a7a;
    border: 1px dashed #ddd;
    border-radius: 12px;
    padding: 15px;
    margin-bottom: 1.5rem;
    box-sizing: border-box;
  }

  .mdl-footer {
    width: 100%;
    display: flex;
    gap: 12px;
    justify-content: flex-end;
    margin-top: auto;
  }

  .mdl-footer.mdl-foot-centrado {
    justify-content: center;
  }

  .mdl-btn {
    padding: 10px 22px;
    font-size: 0.85rem;
    font-weight: bold;
    border-radius: 10px;
    cursor: pointer;
    transition: all 0.15s ease;
    min-width: 90px;
    text-transform: capitalize;
  }

  .mdl-btn-primario {
    background-color: #AE6ABF;
    color: #ffffff;
    border: none;
  }

  .mdl-btn-primario:hover {
    background-color: #3a062f;
  }

  .mdl-btn-secundario {
    background-color: #ffffff;
    color: #555555;
    border: 1.5px solid #cccccc;
  }

  .mdl-btn-secundario:hover {
    background-color: #f5f5f5;
    border-color: #999999;
    color: #222222;
  }


  /* COMPONENTE TABLA DINÁMICA */
  .tbl-wrapper {
    width: 100%;
    background: #ffffff;
    border-radius: 24px;
    box-shadow: 0 10px 30px rgba(0,0,0,0.03);
    overflow: hidden;
    display: flex;
    flex-direction: column;
    padding: 20px;
    box-sizing: border-box;
  }

  .tbl-header-actions {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 16px;
  }

  .tbl-scroll-area {
    width: 100%;
    border-radius: 16px;
    border: 1px solid #eef0f2;
    background: #ffffff;
    overflow-y: auto;
    overflow-x: auto;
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
  }

  .tbl-th-contenido {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }

  .tbl-btn-filtro, 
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

  .tbl-btn-filtro:hover, 
  .tbl-btn-ordenar:hover {
    background: #f0e2ed;
  }

  .tbl-objeto td {
    padding: 14px 18px;
    color: #333;
    border-bottom: 1px solid #f6f8fa;
  }

  .tbl-fila-interactiva:hover {
    background: #fafbfe;
  }

  .tbl-pagination-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 16px;
    padding-top: 8px;
  }

  .tbl-pag-controles {
    display: flex;
    align-items: center;
    gap: 8px;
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

  .tbl-pag-cuadro-activo {
    background: #AE6ABF;
    color: white;
    font-weight: bold;
    padding: 6px 12px;
    border-radius: 8px;
    font-size: 0.85rem;
  }

  .tab-btn-apply {
    background: #AE6ABF;
    color: white;
    border: none;
    cursor: pointer;
    font-weight: bold;
    transition: 0.2s;
  }

  .tab-btn-apply:hover {
    background: #3a062f;
  }

  .tbl-buscador-container {
    position: relative;
    width: 100%;
    max-width: 320px;
  }

  .tbl-buscar-input {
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

  .tbl-buscador-container:focus-within svg {
    stroke: #ff007f;
  }


  /*DROPDOWN DE FILTROS EN TABLAS*/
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

  .tbl-dropdown-item input[type="radio"] {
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


  /* CONTROLES RANGE*/
  .range-pink {
    width: 100%;
    accent-color: #AE6ABF;
  }

  input[type="range"] {
    -webkit-appearance: none;
    width: 100%;
    background: transparent;
  }

  input[type="range"]:focus {
    outline: none;
  }

  input[type="range"]::-webkit-slider-runnable-track {
    width: 100%;
    height: 6px;
    cursor: pointer;
    background: #333333;
    border-radius: 3px;
  }

  input[type="range"]::-moz-range-track {
    width: 100%;
    height: 6px;
    cursor: pointer;
    background: #333333;
    border-radius: 3px;
  }

  input[type="range"]::-webkit-slider-thumb {
    height: 16px;
    width: 16px;
    border-radius: 50%;
    background: #d169ff;
    cursor: pointer;
    -webkit-appearance: none;
    margin-top: -5px;
    transition: transform 0.1s ease, background-color 0.2s;
  }

  input[type="range"]::-moz-range-thumb {
    height: 16px;
    width: 16px;
    border: none;
    border-radius: 50%;
    background: #d169ff;
    cursor: pointer;
    transition: transform 0.1s ease, background-color 0.2s;
  }

  input[type="range"]::-webkit-slider-thumb:hover {
    transform: scale(1.2);
    background-color: #df94ff;
  }

  input[type="range"]::-moz-range-thumb:hover {
    transform: scale(1.2);
    background-color: #df94ff;
  }

  /* ESTILOS DE DISEÑO UNIFICADO */

/* Contenedor Principal del Panel de Configuración */
.panel-configuracion {
  flex: 1;
  background-color: #1e1e1e; /* Fondo oscuro */
  border: 1px solid #333333; /* Borde sutil oscuro */
  padding: 24px;
  border-radius: 16px; /* Bordes redondeados más suaves */
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2); /* Sombra suave para profundidad */
}

/*Estilo del Título Principal */
.subtitulo-panel {
  color: #ae6abf; 
  font-size: 14px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 20px;
  margin-top: 0;
}

/*Estilo de las Etiquetas (Labels) de control */
.etiqueta-control {
  display: block;
  font-size: 13px;
  color: #999999; /* Gris suave idéntico  */
  margin-bottom: 8px;
  font-weight: 500;
}

/* Estilo Unificado para Inputs de Texto y Selectores */
.input-personalizado,
.select-personalizado {
  width: 100%;
  background-color: #2a2a2a; /* Fondo gris oscuro  */
  border: 1px solid #444444; /* Borde sutil */
  color: #ffffff; /* Texto blanco */
  padding: 12px 16px; /* Padding cómodo */
  border-radius: 8px; /* Redondeado de los inputs  */
  font-size: 14px;
  transition: all 0.2s ease;
  box-sizing: border-box; /* Asegura que el padding no rompa el ancho */
}

/* Efectos Focus para Inputs (Lila) */
.input-personalizado:focus,
.select-personalizado:focus {
  outline: none;
  border-color: #ae6abf;
  box-shadow: 0 0 0 2px rgba(174, 106, 191, 0.2);
}

/* Estilo Unificado para Checkboxes */
.opcion-checkbox {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 12px;
  cursor: pointer;
  font-size: 13px;
  color: #cccccc; /* Gris claro para el texto del checkbox */
}

/* Estilo del Checkbox Físico */
.opcion-checkbox input[type="checkbox"] {
  accent-color: #ae6abf; /* Color lila del checkbox activo */
  width: 16px;
  height: 16px;
  cursor: pointer;
}

/* Estilo para Sliders (Range) Unificado */
.range-pink {
  width: 100%;
  accent-color: #ae6abf; /* Color lila del slider activo */
  cursor: pointer;
}

/* Grupo de control para espaciado */
.grupo-control {
  margin-bottom: 20px;
}

/* Separador horizontal sutil (hr) */
.separador {
  border: 0;
  border-top: 1px solid #333333;
  margin: 20px 0;
}

/* Contenedor principal del selector de íconos */
.grupo-selector-iconos {
  background: #1e1e1e;
  border: 1px solid #333333;
  border-radius: 12px;
  padding: 16px;
  margin-top: 10px;
}

.cuadrada-iconos {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px; 
  margin-top: 8px;
}

.tarjeta-icono-opcion {
  background: #262626; /* Fondo oscuro individual */
  border: 2px solid #3a3a3a; /* Borde inicial neutro */
  color: #a3a3a3;
  padding: 12px;
  border-radius: 10px; /* Bordes suaves */
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
  outline: none;
}

.tarjeta-icono-opcion:hover {
  background: #2d2d2d;
  color: #ffffff;
  border-color: #525252;
  transform: translateY(-2px); /* Pequeño salto interactivo */
}

/* Estado Activo / Seleccionado */
.tarjeta-icono-opcion.activo {
  background-color: rgba(174, 106, 191, 0.12); /* Fondo morado sutil */
  color: #ae6abf; /* Ícono morado */
  border-color: #ae6abf; /* Borde morado brillante */
  box-shadow: 0 0 12px rgba(174, 106, 191, 0.25); /* Destello de selección */
}

.tarjeta-icono-opcion :global(svg) {
  transition: transform 0.2s ease;
}
.tarjeta-icono-opcion:active :global(svg) {
  transform: scale(0.9); /* Efecto físico de click */
}

/*ANIMACIONES DE ENTRADA CONFIGURABLES*/

/* 1. Deslizar (Slide) */
.anim-slide {
  animation: toastSlideIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}
@keyframes toastSlideIn {
  from { opacity: 0; transform: translateY(-20px); }
  to { opacity: 1; transform: translateY(0); }
}

/* 2. Desvanecer suave (Fade) */
.anim-fade {
  animation: toastFadeIn 0.35s ease forwards;
}
@keyframes toastFadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

/* 3. Rebote Elástico (Bounce) */
.anim-bounce {
  animation: toastBounceIn 0.45s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
}
@keyframes toastBounceIn {
  0% { opacity: 0; transform: scale(0.8) translateY(-10px); }
  70% { transform: scale(1.03) translateY(2px); }
  100% { opacity: 1; transform: scale(1) translateY(0); }
}


/* EFECTO NEON CON COLOR DINÁMICO */
.neon-pulse {
  border: 1.5px solid var(--glow-color) !important;
  animation: pulseNeonDinamico 2.5s infinite ease-in-out;
  transition: border-color 0.3s ease;
}

@keyframes pulseNeonDinamico {
  0%, 100% { 
    box-shadow: 0 0 6px var(--glow-color), 
                inset 0 0 2px var(--glow-color); 
  }
  50% { 
    box-shadow: 0 0 20px var(--glow-color), 
                0 0 35px var(--glow-color), 
                inset 0 0 6px var(--glow-color); 
  }
}

.toast-close-btn {
  background: transparent;
  border: none;
  font-size: 14px;
  cursor: pointer;
  opacity: 0.5;
  transition: opacity 0.2s, transform 0.2s;
}

.toast-close-btn:hover {
  opacity: 1 !important;
  transform: scale(1.1);
}

  .hidden {
    display: none;
  }

  .dropzone-container {
    transition: all 0.3s ease;
  }

  input[type="text"], textarea {
    width: 100%;
    background: transparent;
    border: 1px solid #3f3f46; 
    padding: 12px;
    border-radius: 12px;
    color: inherit;
  }

  /* Estilo para los Checkboxes */
  input[type="checkbox"] {
    appearance: none;
    width: 18px;
    height: 18px;
    border: 2px solid #ae6abf;
    border-radius: 4px;
    cursor: pointer;
    position: relative;
  }

  input[type="checkbox"]:checked::after {
    content: '✓';
    position: absolute;
    color: white;
    font-size: 14px;
    left: 2px;
    top: -2px;
  }
</style>