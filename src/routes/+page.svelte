<script lang="ts">
	import { getProductos, crearProducto, eliminarProducto } from '$lib/stores/productos.svelte';
	import { getUsuarios } from '$lib/stores/auth.svelte';
	import {
		Sidebar,
		Input,
		Toggle,
		Button,
		Toast,
		Accordion,
		Tabs,
		Modal,
		Carousel,
		Tooltip
	} from '$lib';
	import { goto } from '$app/navigation';

	let productos = $derived(getProductos().filter((p) => p.activo));
	let totalUsuarios = $derived(getUsuarios().length);
	let totalProductos = $derived(productos.length);
	let categoriasCount = $derived(new Set(getProductos().map((p) => p.categoria)).size);

	let sidebarOpen = $state(false);
	let darkMode = $state(false);

	let busqueda = $state('');
	let selectedCategory = $state('Todas');
	let categorias = $derived(['Todas', ...new Set(productos.map((p) => p.categoria))]);

	let filtrados = $derived(
		productos.filter((p) => {
			if (selectedCategory !== 'Todas' && p.categoria !== selectedCategory) return false;
			if (
				busqueda &&
				!p.nombre.toLowerCase().includes(busqueda.toLowerCase()) &&
				!p.descripcion.toLowerCase().includes(busqueda.toLowerCase())
			)
				return false;
			return true;
		})
	);

	const sidebarItems = [
		{ id: 'inicio', label: 'Inicio' },
		{ id: 'categorias', label: 'Categorías' },
		{ id: 'admin', label: 'Panel Admin' }
	];

	let sidebarSelected = $state('Inicio');

	$effect(() => {
		if (sidebarSelected === 'Panel Admin') {
			sidebarOpen = false;
			goto('/admin');
		} else if (sidebarSelected === 'Categorías') {
			sidebarOpen = false;
			document.getElementById('categorias-section')?.scrollIntoView({ behavior: 'smooth' });
		} else if (sidebarSelected === 'Inicio') {
			sidebarOpen = false;
			window.scrollTo({ top: 0, behavior: 'smooth' });
		}
	});

	// seed data
	if (typeof localStorage !== 'undefined' && !localStorage.getItem('app_semilla_v3')) {
		const existing = getProductos();
		for (const p of existing) {
			eliminarProducto(p.id);
		}

		const prods = [
			{
				nombre: 'Camiseta Algodón Premium',
				descripcion: 'Camiseta de algodón orgánico de alta calidad.',
				categoria: 'Camisetas',
				precio: 29.99,
				stock: 50,
				activo: true,
				imagen: '/images/prod_camiseta.png'
			},
			{
				nombre: 'Chaquetón Invierno Negro',
				descripcion: 'Abrigo largo con forro térmico.',
				categoria: 'Abrigos',
				precio: 89.99,
				stock: 20,
				activo: true,
				imagen: '/images/prod_chaqueta.png'
			},
			{
				nombre: 'Pantalón Cargo Beige',
				descripcion: 'Pantalón cargo con múltiples bolsillos.',
				categoria: 'Pantalones',
				precio: 49.99,
				stock: 35,
				activo: true,
				imagen: '/images/prod_pantalon.png'
			},
			{
				nombre: 'Vestido Floral Primavera',
				descripcion: 'Vestido ligero con estampado floral.',
				categoria: 'Vestidos',
				precio: 39.99,
				stock: 25,
				activo: true,
				imagen: '/images/prod_vestido.png'
			},
			{
				nombre: 'Zapatillas Urbanas Blancas',
				descripcion: 'Zapatillas casuales con suela de goma.',
				categoria: 'Calzado',
				precio: 59.99,
				stock: 40,
				activo: true,
				imagen: '/images/prod_zapatillas.png'
			},
			{
				nombre: 'Sudadera con Capucha',
				descripcion: 'Sudadera unisex con capucha ajustable.',
				categoria: 'Sudaderas',
				precio: 44.99,
				stock: 30,
				activo: true,
				imagen: '/images/prod_camiseta.png'
			},
			{
				nombre: 'Jeans Rectos Azul',
				descripcion: 'Jeans de corte recto con elastano.',
				categoria: 'Pantalones',
				precio: 54.99,
				stock: 45,
				activo: true,
				imagen: '/images/prod_pantalon.png'
			},
			{
				nombre: 'Camisa Oxford Blanca',
				descripcion: 'Camisa clásica de vestir.',
				categoria: 'Camisas',
				precio: 34.99,
				stock: 60,
				activo: true,
				imagen: '/images/prod_camiseta.png'
			},
			{
				nombre: 'Chaqueta Cuero Sintético',
				descripcion: 'Chaqueta estilo biker de polipiel.',
				categoria: 'Abrigos',
				precio: 79.99,
				stock: 15,
				activo: true,
				imagen: '/images/prod_chaqueta.png'
			},
			{
				nombre: 'Short Deportivo Gris',
				descripcion: 'Short ligero para entrenamiento.',
				categoria: 'Deportes',
				precio: 24.99,
				stock: 55,
				activo: true,
				imagen: '/images/prod_pantalon.png'
			},
			{
				nombre: 'Blazer Elegante Marino',
				descripcion: 'Blazer de vestir color azul marino.',
				categoria: 'Camisas',
				precio: 69.99,
				stock: 18,
				activo: true,
				imagen: '/images/prod_chaqueta.png'
			},
			{
				nombre: 'Bufanda de Lana',
				descripcion: 'Bufanda suave de lana merino.',
				categoria: 'Accesorios',
				precio: 19.99,
				stock: 80,
				activo: true,
				imagen: '/images/prod_vestido.png'
			},
			{
				nombre: 'Vestido Noche Estrellada',
				descripcion: 'Elegante vestido de noche color oscuro.',
				categoria: 'Vestidos',
				precio: 89.99,
				stock: 10,
				activo: true,
				imagen: '/images/prod_vestido.png'
			},
			{
				nombre: 'Zapatillas Running Deportivas',
				descripcion: 'Zapatillas ligeras para correr y entrenar.',
				categoria: 'Calzado',
				precio: 74.99,
				stock: 42,
				activo: true,
				imagen: '/images/prod_zapatillas.png'
			},
			{
				nombre: 'Camiseta Gráfica Vintage',
				descripcion: 'Camiseta de algodón con estampado retro.',
				categoria: 'Camisetas',
				precio: 24.99,
				stock: 60,
				activo: true,
				imagen: '/images/prod_camiseta.png'
			},
			{
				nombre: 'Chaqueta Vaquera Clásica',
				descripcion: 'Chaqueta de mezclilla azul duradera.',
				categoria: 'Abrigos',
				precio: 59.99,
				stock: 22,
				activo: true,
				imagen: '/images/prod_chaqueta.png'
			},
			{
				nombre: 'Pantalón Chino Caqui',
				descripcion: 'Pantalón cómodo estilo chino color caqui.',
				categoria: 'Pantalones',
				precio: 45.99,
				stock: 38,
				activo: true,
				imagen: '/images/prod_pantalon.png'
			},
			{
				nombre: 'Camisa Manga Corta Verano',
				descripcion: 'Camisa ligera ideal para climas cálidos.',
				categoria: 'Camisas',
				precio: 29.99,
				stock: 50,
				activo: true,
				imagen: '/images/prod_camiseta.png'
			},
			{
				nombre: 'Gorra Deportiva Negra',
				descripcion: 'Gorra ajustable para protegerse del sol.',
				categoria: 'Accesorios',
				precio: 15.99,
				stock: 100,
				activo: true,
				imagen: '/images/prod_chaqueta.png'
			},
			{
				nombre: 'Conjunto Deportivo Mujer',
				descripcion: 'Top y leggings deportivos para yoga o gimnasio.',
				categoria: 'Deportes',
				precio: 49.99,
				stock: 28,
				activo: true,
				imagen: '/images/prod_vestido.png'
			}
		];
		for (const p of prods) {
			crearProducto(p);
		}
		localStorage.setItem('app_semilla_v3', '1');
	}

	let nuevos = $derived(productos.slice(0, 4));
	let masVendidos = $derived(productos.slice(4, 10));
	let nuevosIdx = $state(0);
	let masVendidosIdx = $state(0);

	let visibleCards = $state(4);
	function updateVisibleCards() {
		const w = window.innerWidth;
		visibleCards = w <= 480 ? 1 : w <= 768 ? 2 : 4;
		nuevosIdx = Math.min(nuevosIdx, Math.max(0, 8 - visibleCards));
		masVendidosIdx = Math.min(masVendidosIdx, Math.max(0, masVendidos.length - visibleCards));
	}
	if (typeof window !== 'undefined') {
		updateVisibleCards();
		window.addEventListener('resize', updateVisibleCards);
	}

	let categoriasLista = $derived(['Todas', ...new Set(productos.map((p) => p.categoria))]);
	let tabsCategorias = $derived(
		categoriasLista.map((c, i) => ({ id: c, label: c, active: i === 0 }))
	);
	let productosPorCategoria = $derived((cat: string) =>
		cat === 'Todas' ? productos : productos.filter((p) => p.categoria === cat)
	);

	// toast
	let toasts = $state<
		Array<{ id: number; title: string; type: 'success' | 'error' | 'info' | 'base' }>
	>([]);
	let idCounter = $state(0);
	function notificar(title: string, type: 'success' | 'error' | 'info' | 'base' = 'info') {
		toasts = [...toasts, { id: ++idCounter, title, type }];
	}

	let faqItems = $state([
		{
			id: 1,
			title: '¿Cómo puedo hacer un pedido?',
			content:
				'Selecciona los productos que te gusten, haz clic en "Añadir al carrito" y sigue el proceso de compra. No necesitas registrarte para navegar.',
			open: false,
			color: 'var(--surface)'
		},
		{
			id: 2,
			title: '¿Cuánto tarda el envío?',
			content:
				'Los envíos suelen tardar entre 3 y 7 días hábiles dependiendo de tu ubicación. Recibirás un número de seguimiento cuando se despache tu pedido.',
			open: false,
			color: 'var(--surface)'
		},
		{
			id: 3,
			title: '¿Puedo devolver un producto?',
			content:
				'Sí, aceptamos devoluciones hasta 30 días después de la compra. El producto debe estar en su estado original y con la etiqueta puesta.',
			open: false,
			color: 'var(--surface)'
		},
		{
			id: 4,
			title: '¿Hay tallas disponibles?',
			content:
				'Ofrecemos tallas desde la XS hasta la XXL. Cada producto tiene su propia guía de tallas en la página de detalles.',
			open: false,
			color: 'var(--surface)'
		}
	]);

	let selectedProduct = $state<(typeof productos)[number] | null>(null);

	let hamburgerIcon =
		'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>';
	let arrowLeftIcon =
		'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><polyline points="15 18 9 12 15 6"/></svg>';
	let arrowRightIcon =
		'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><polyline points="9 18 15 12 9 6"/></svg>';

	let isMobile = $state(false);
	function updateIsMobile() {
		isMobile = window.innerWidth <= 768;
	}
	if (typeof window !== 'undefined') {
		updateIsMobile();
		window.addEventListener('resize', updateIsMobile);
	}

	let promos = $derived([
		{
			id: 1,
			title: 'Nueva Colección',
			description: 'Descubre las últimas tendencias en ropa moderna',
			image: isMobile ? '/images/Banner1small.png' : '/images/banner1.jpg',
			buttonText: 'Ver más',
			textColor: '#fff',
			buttonColor: '#000'
		},
		{
			id: 2,
			title: 'Hasta 50% OFF',
			description: 'Ofertas especiales en ropa casual y deportiva',
			image: isMobile ? '/images/Banner2small.png' : '/images/banner2.jpg',
			buttonText: 'Comprar',
			textColor: '#fff',
			buttonColor: '#000'
		},
		{
			id: 3,
			title: 'Estilo Formal',
			description: 'Elegancia para cada ocasión',
			image: isMobile ? '/images/Banner1small.png' : '/images/banner1.jpg',
			buttonText: 'Explorar',
			textColor: '#fff',
			buttonColor: '#000'
		},
		{
			id: 4,
			title: 'Moda Fiesta',
			description: 'Brilla en tus eventos con nuestros looks',
			image: isMobile ? '/images/Banner2small.png' : '/images/banner2.jpg',
			buttonText: 'Ver colección',
			textColor: '#fff',
			buttonColor: '#000'
		}
	]);
</script>

<div class="tienda-wrapper" class:dark={darkMode}>
	<!-- overlay backdrop -->
	{#if sidebarOpen}
		<div
			class="backdrop"
			role="button"
			tabindex="-1"
			onclick={() => (sidebarOpen = false)}
			onkeydown={() => (sidebarOpen = false)}
		></div>
	{/if}

	<!-- sidebar overlay -->
	<div class="sidebar-overlay" class:open={sidebarOpen}>
		<Sidebar
			items={sidebarItems}
			bind:open={sidebarOpen}
			bind:selected={sidebarSelected}
			bgColor="#111"
			accentColor="#333"
			widthOpen={250}
			widthClosed={0}
		/>
	</div>

	<!-- nav bar -->
	<nav class="nav">
		<div class="nav-left">
			<div class="menu-btn-wrapper">
				<Button
					text=""
					iconLeft={hamburgerIcon}
					variant="secundario"
					color="var(--text)"
					size="sm"
					onclick={() => (sidebarOpen = !sidebarOpen)}
				/>
			</div>
			<a href="/" class="nav-title"
				><img src="/images/logo-vibe.png" alt="ViBE.shop" class="nav-logo" /></a
			>
		</div>

		<div class="nav-right">
			<div class="search-box">
				<Input
					bind:value={busqueda}
					placeholder="Buscar productos..."
					type="alphanumeric"
					width={100}
					showCharCount={false}
				/>
			</div>
			<div class="theme-toggle">
				<Toggle bind:active={darkMode} colorOn="var(--text)" colorOff="#555" label="" size={48} />
			</div>
		</div>
	</nav>

	<section class="hero">
		<div class="hero-inner">
			<div class="hero-left">
				<h1 class="hero-title">ENCUENTRA ROPA<br />QUE COMBINE<br />CONTIGO</h1>
				<p class="hero-desc">
					Descubre nuestra colección de ropa moderna y elegante. Desde casual hasta formal, tenemos
					el estilo perfecto para cada ocasión.
				</p>
				<div class="hero-btn-wrapper">
					<Button
						text="Ver Colección"
						onclick={() =>
							document.querySelector('.filters')?.scrollIntoView({ behavior: 'smooth' })}
						color="#000"
						size="lg"
						fullWidth={true}
					/>
				</div>
				<div class="hero-stats">
					<div class="stat">
						<span class="stat-value">{totalProductos}</span>
						<span class="stat-label">Productos disponibles</span>
					</div>
					<div class="stat">
						<span class="stat-value">{totalUsuarios}</span>
						<span class="stat-label">Clientes registrados</span>
					</div>
				</div>
			</div>
			<div class="hero-right">
				<div class="hero-images">
					<div class="hero-img-wrapper">
						<svg
							class="star star-small"
							width="32"
							height="32"
							viewBox="0 0 24 24"
							fill="var(--text)"
							stroke="var(--text)"
							stroke-width="2.5"
							stroke-linecap="round"
							stroke-linejoin="round"
						>
							<path
								d="M12 2C12.5 8 16 11.5 22 12C16 12.5 12.5 16 12 22C11.5 16 8 12.5 2 12C8 11.5 11.5 8 12 2Z"
							/>
						</svg>
						<img
							src="/images/modelo.png"
							alt="Modelo"
							class="hero-img hero-img-single"
							loading="lazy"
						/>
						<svg
							class="star star-large"
							width="52"
							height="52"
							viewBox="0 0 24 24"
							fill="var(--text)"
							stroke="var(--text)"
							stroke-width="2.5"
							stroke-linecap="round"
							stroke-linejoin="round"
						>
							<path
								d="M12 2C12.5 8 16 11.5 22 12C16 12.5 12.5 16 12 22C11.5 16 8 12.5 2 12C8 11.5 11.5 8 12 2Z"
							/>
						</svg>
					</div>
				</div>
			</div>
		</div>
	</section>

	<section class="brands-bar">
		<div class="brands-logos">
			<img src="/images/logo-1.png" alt="Nike" class="brand-logo" />
			<img src="/images/logo-2.png" alt="Adidas" class="brand-logo" />
			<img src="/images/logo-3.png" alt="Puma" class="brand-logo" />
			<img src="/images/logo-4.png" alt="Zara" class="brand-logo" />
			<img src="/images/logo-5.png" alt="H&amp;M" class="brand-logo" />
		</div>
	</section>

	<Toast {toasts} position="top-right" duration={3} />

	{#if selectedProduct}
		<Modal
			visible={true}
			title={selectedProduct.nombre}
			backgroundColor="var(--surface)"
			buttonColor="#000"
			overlayOpacity={0.5}
			buttons={[{ texto: 'Cerrar', tipo: 'secundario' }]}
			onbuttonclick={() => (selectedProduct = null)}
			onclose={() => (selectedProduct = null)}
		>
			{#snippet children()}
				{#if selectedProduct}
					{@const product = selectedProduct}
					<div class="modal-producto">
						<div class="modal-producto-img">
							{#if product.imagen}
								<img src={product.imagen} alt={product.nombre} />
							{:else}
								<div class="modal-producto-placeholder">
									<svg
										width="48"
										height="48"
										viewBox="0 0 24 24"
										fill="none"
										stroke="#999"
										stroke-width="1.5"
										stroke-linecap="round"
										stroke-linejoin="round"
										><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line
											x1="8"
											y1="21"
											x2="16"
											y2="21"
										></line><line x1="12" y1="17" x2="12" y2="21"></line></svg
									>
								</div>
							{/if}
						</div>
						<p class="modal-producto-desc">{product.descripcion}</p>
						<div class="modal-producto-info">
							<span class="modal-producto-cat">{product.categoria}</span>
							<span class="modal-producto-precio">${product.precio}</span>
						</div>
						<div class="modal-producto-stock" class:agotado={product.stock === 0}>
							{product.stock > 0 ? `${product.stock} en stock` : 'Agotado'}
						</div>
						<Button
							text="Añadir al carrito"
							variant="primario"
							color="#000"
							fullWidth={true}
							onclick={() => {
								notificar(`Añadido al carrito: ${product.nombre}`, 'success');
								selectedProduct = null;
							}}
						/>
					</div>
				{/if}
			{/snippet}
		</Modal>
	{/if}

	<section class="section" id="categorias-section">
		<h2 class="section-title">Algunos productos</h2>
		<div class="tabs-wrapper">
			<Tabs tabs={tabsCategorias} variant="linea" size="md">
				{#snippet children({ tab })}
					<div class="cards-carousel" style="margin-top: 8px;">
						<div class="carr-btn">
							<Button
								text=""
								iconLeft={arrowLeftIcon}
								variant="secundario"
								color="var(--text)"
								size="sm"
								onclick={() => (nuevosIdx = Math.max(0, nuevosIdx - 1))}
								disabled={nuevosIdx === 0}
							/>
						</div>
						<div class="carr-viewport">
							<div
								class="carr-track"
								style="transform: translateX(-{nuevosIdx * (100 / visibleCards)}%);"
							>
								{#each productosPorCategoria(tab.id as string).slice(0, 8) as producto}
									<div
										class="carr-card"
										role="button"
										tabindex="0"
										onclick={() => (selectedProduct = producto)}
										onkeydown={(e) =>
											(e.key === 'Enter' || e.key === ' ') && (selectedProduct = producto)}
										style="cursor: pointer;"
									>
										<div class="carr-card-img">
											{#if producto.imagen}
												<img src={producto.imagen} alt={producto.nombre} />
											{:else}
												<div class="carr-card-img-placeholder">
													<svg
														width="36"
														height="36"
														viewBox="0 0 24 24"
														fill="none"
														stroke="#999"
														stroke-width="1.5"
														stroke-linecap="round"
														stroke-linejoin="round"
													>
														<rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
														<line x1="8" y1="21" x2="16" y2="21"></line>
														<line x1="12" y1="17" x2="12" y2="21"></line>
													</svg>
												</div>
											{/if}
										</div>
										<div class="carr-card-body">
											<h3 class="carr-card-title">{producto.nombre}</h3>
											<span class="carr-card-precio">${producto.precio}</span>
											<div class="carr-card-btn">
												<Button
													text="Añadir al carrito"
													variant="primario"
													color="#000"
													size="sm"
													onclick={() =>
														notificar(`Añadido al carrito: ${producto.nombre}`, 'success')}
												/>
											</div>
										</div>
									</div>
								{/each}
							</div>
						</div>
						<div class="carr-btn">
							<Button
								text=""
								iconLeft={arrowRightIcon}
								variant="secundario"
								color="var(--text)"
								size="sm"
								onclick={() => (nuevosIdx = Math.max(0, Math.min(8 - visibleCards, nuevosIdx + 1)))}
								disabled={nuevosIdx >= Math.max(0, 8 - visibleCards)}
							/>
						</div>
					</div>
				{/snippet}
			</Tabs>
		</div>
	</section>

	<section class="promo-section">
		<div class="promo-carousel">
			<Carousel
				slides={promos}
				width={1200}
				height={400}
				autoPlay={true}
				interval={5}
				showArrows={true}
				showIndicators={true}
				showInfo={true}
				showButton={true}
				arrowColor="#000"
				arrowOpacity={0.6}
				alignY="justify-center"
				alignX="items-center"
			/>
		</div>
	</section>

	<section class="section">
		<h2 class="section-title">Lo más vendido</h2>
		<div class="cards-carousel">
			<div class="carr-btn">
				<Button
					text=""
					iconLeft={arrowLeftIcon}
					variant="secundario"
					color="var(--text)"
					size="sm"
					onclick={() => (masVendidosIdx = Math.max(0, masVendidosIdx - 1))}
					disabled={masVendidosIdx === 0}
				/>
			</div>
			<div class="carr-viewport">
				<div
					class="carr-track"
					style="transform: translateX(-{masVendidosIdx *
						(100 / visibleCards)}%); width: {(masVendidos.length / visibleCards) * 100}%;"
				>
					{#each masVendidos as producto}
						<div
							class="carr-card"
							role="button"
							tabindex="0"
							onclick={() => (selectedProduct = producto)}
							onkeydown={(e) =>
								(e.key === 'Enter' || e.key === ' ') && (selectedProduct = producto)}
							style="cursor: pointer;"
						>
							<div class="carr-card-img">
								{#if producto.imagen}
									<img src={producto.imagen} alt={producto.nombre} />
								{:else}
									<div class="carr-card-img-placeholder">
										<svg
											width="36"
											height="36"
											viewBox="0 0 24 24"
											fill="none"
											stroke="#999"
											stroke-width="1.5"
											stroke-linecap="round"
											stroke-linejoin="round"
										>
											<rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
											<line x1="8" y1="21" x2="16" y2="21"></line>
											<line x1="12" y1="17" x2="12" y2="21"></line>
										</svg>
									</div>
								{/if}
							</div>
							<div class="carr-card-body">
								<h3 class="carr-card-title">{producto.nombre}</h3>
								<span class="carr-card-precio">${producto.precio}</span>
								<div class="carr-card-btn">
									<Button
										text="Añadir al carrito"
										variant="primario"
										color="#000"
										size="sm"
										onclick={() => notificar(`Añadido al carrito: ${producto.nombre}`, 'success')}
									/>
								</div>
							</div>
						</div>
					{/each}
				</div>
			</div>
			<div class="carr-btn">
				<Button
					text=""
					iconLeft={arrowRightIcon}
					variant="secundario"
					color="var(--text)"
					size="sm"
					onclick={() =>
						(masVendidosIdx = Math.min(
							Math.max(0, masVendidos.length - visibleCards),
							masVendidosIdx + 1
						))}
					disabled={masVendidosIdx >= Math.max(0, masVendidos.length - visibleCards)}
				/>
			</div>
		</div>
	</section>

	<section class="estilos-section">
		<h2 class="section-title">Encuentra el mejor estilo para ti</h2>
		<div class="estilos-grid">
			<div class="estilo-item estilo-casual">
				<div class="estilo-texto">
					<h3 class="estilo-titulo">Casual</h3>
				</div>
				<img src="/images/1.png" alt="Casual" class="estilo-img" loading="lazy" />
			</div>
			<div class="estilo-item estilo-formal">
				<div class="estilo-texto">
					<h3 class="estilo-titulo">Formal</h3>
				</div>
				<img src="/images/2.png" alt="Formal" class="estilo-img" loading="lazy" />
			</div>
			<div class="estilo-item estilo-fiesta">
				<div class="estilo-texto">
					<h3 class="estilo-titulo">Fiesta</h3>
				</div>
				<img src="/images/3.png" alt="Fiesta" class="estilo-img" loading="lazy" />
			</div>
			<div class="estilo-item estilo-gym">
				<div class="estilo-texto">
					<h3 class="estilo-titulo">Gym</h3>
				</div>
				<img src="/images/4.png" alt="Gym" class="estilo-img" loading="lazy" />
			</div>
		</div>
	</section>

	<section class="faq-section">
		<div class="faq-header">
			<h2 class="section-title" style="margin-bottom: 0;">Preguntas Frecuentes</h2>
			<Tooltip
				text="?"
				title="Ayuda"
				description="Encuentra respuestas a las dudas más comunes sobre compras, envíos y devoluciones."
				position="right"
				bgColor="#111"
				btnColor="#000"
				showSubtitle={false}
				showMedia={false}
				showDescription={true}
			/>
		</div>
		<Accordion items={faqItems} />
	</section>

	<footer class="footer">
		<div class="footer-inner">
			<div class="footer-col">
				<h4 class="footer-heading">Tienda</h4>
				<p class="footer-text">
					Ropa moderna y elegante para cada ocasión. Descubre tu estilo con nosotros.
				</p>
			</div>
			<div class="footer-col">
				<h4 class="footer-heading">Redes Sociales</h4>
				<a
					href="https://www.instagram.com/vibe.shopp2026/"
					class="footer-link"
					target="_blank"
					rel="noopener noreferrer">Instagram</a
				>
				<a
					href="https://www.facebook.com/profile.php?id=61592726425792&locale=es_LA"
					class="footer-link"
					target="_blank"
					rel="noopener noreferrer">Facebook</a
				>
			</div>
			<div class="footer-col">
				<h4 class="footer-heading">Contacto</h4>
				<p class="footer-text">contacto@tienda.com</p>
				<p class="footer-text">+1 234 567 890</p>
			</div>
		</div>
		<div class="footer-bottom">
			<p>&copy; 2026 Tienda. Todos los derechos reservados.</p>
		</div>
	</footer>
</div>

<style>
	.tienda-wrapper {
		font-family: 'Afacad Flux', sans-serif;
		--bg: #f5f5f5;
		--surface: #fff;
		--text: #111;
		--text-secondary: #888;
		--text-muted: #999;
		--border: #e5e5e5;
		--card-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
		background: var(--bg);
		min-height: 100vh;
		color: var(--text);
		overflow-x: hidden;
		transition:
			background 0.3s,
			color 0.3s;
	}
	.tienda-wrapper.dark {
		--bg: #111;
		--surface: #1e1e1e;
		--text: #eee;
		--text-secondary: #999;
		--text-muted: #777;
		--border: #333;
		--card-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
	}
	.tienda-wrapper.dark :global(.accordion-container) {
		border-color: #333;
	}
	.tienda-wrapper.dark :global(.accordion-item) {
		border-bottom-color: #333;
	}
	.tienda-wrapper.dark :global(.accordion-header),
	.tienda-wrapper.dark :global(.accordion-body) {
		background-color: var(--surface) !important;
		color: var(--text) !important;
	}
	.tienda-wrapper.dark :global(.accordion-body) {
		border-top-color: rgba(255, 255, 255, 0.06);
	}
	.tienda-wrapper.dark :global(.tabs-linea) {
		border-bottom-color: #333;
	}
	.tienda-wrapper.dark :global(.tab-btn-linea) {
		color: #999;
	}
	.tienda-wrapper.dark :global(.tab-btn-linea.tab-active) {
		color: var(--text);
	}
	.tienda-wrapper.dark :global(.tab-indicator) {
		background: var(--text);
	}
	.tienda-wrapper.dark :global(.input-estilo-final) {
		background: var(--surface);
		border-color: var(--border);
		color: var(--text);
	}
	.tienda-wrapper.dark :global(.char-count-final) {
		color: #777;
	}
	.tienda-wrapper.dark .brands-bar {
		background: #fff;
	}
	.tienda-wrapper.dark .brand-logo {
		filter: none;
		opacity: 0.7;
	}
	.backdrop {
		position: fixed;
		inset: 0;
		background: rgba(0, 0, 0, 0.5);
		z-index: 90;
	}
	.sidebar-overlay {
		position: fixed;
		top: 0;
		left: 0;
		height: 100vh;
		z-index: 100;
		transform: translateX(-100%);
		transition: transform 0.3s ease;
	}
	.sidebar-overlay.open {
		transform: translateX(0);
	}
	.nav {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 12px 24px;
		background: var(--surface);
		border-bottom: 1px solid var(--border);
		position: sticky;
		top: 0;
		z-index: 50;
		transition:
			background 0.3s,
			border-color 0.3s;
	}
	.nav-left {
		display: flex;
		align-items: center;
		gap: 16px;
	}
	.menu-btn-wrapper :global(.btn-final) {
		background: none !important;
		border: none !important;
		padding: 6px !important;
		border-radius: 8px !important;
		color: var(--text) !important;
	}
	.menu-btn-wrapper :global(.btn-final:hover) {
		background: var(--border) !important;
	}
	.nav-title {
		display: flex;
		align-items: center;
		text-decoration: none;
	}
	.nav-logo {
		height: 50px;
		width: auto;
		object-fit: contain;
		display: block;
		transition: filter 0.3s;
	}
	.dark .nav-logo {
		filter: invert(1);
	}
	.nav-right {
		display: flex;
		align-items: center;
		gap: 16px;
	}
	.search-box {
		width: 220px;
	}
	.theme-toggle {
		display: flex;
		align-items: center;
		gap: 6px;
	}
	.hero {
		background: var(--surface);
		border-bottom: 1px solid var(--border);
		transition:
			background 0.3s,
			border-color 0.3s;
		height: 80vh;
		display: flex;
		align-items: stretch;
	}
	.hero-inner {
		width: 90vw;
		margin: 0 auto;
		display: flex;
		align-items: center;
		gap: 60px;
	}
	.hero-left {
		flex: 1;
	}
	.hero-right {
		flex: 0 0 55%;
		display: flex;
		justify-content: center;
		align-self: flex-end;
		height: 100%;
	}
	.hero-title {
		margin: 0 0 20px;
		font-size: clamp(3rem, 7vw, 5.5rem);
		font-weight: 900;
		line-height: 1;
		letter-spacing: -0.03em;
		color: var(--text);
	}
	.hero-desc {
		margin: 0 0 28px;
		font-size: 1.05rem;
		color: var(--text-secondary);
		line-height: 1.6;
		max-width: 480px;
	}
	.hero-btn-wrapper {
		width: 50%;
	}
	.hero-stats {
		display: flex;
		gap: 40px;
		margin-top: 40px;
		padding-top: 32px;
		border-top: 1px solid var(--border);
	}
	.stat {
		display: flex;
		flex-direction: column;
	}
	.stat-value {
		font-size: 1.8rem;
		font-weight: 800;
		color: var(--text);
		line-height: 1;
	}
	.stat-label {
		font-size: 0.8rem;
		color: var(--text-muted);
		text-transform: uppercase;
		letter-spacing: 0.05em;
		margin-top: 4px;
	}
	.hero-images {
		display: flex;
		justify-content: center;
		height: 100%;
	}
	.hero-img-wrapper {
		position: relative;
		display: flex;
		width: 100%;
		height: 100%;
		max-height: 85vh;
	}
	.star {
		position: absolute;
		z-index: 2;
	}
	.star-small {
		top: 48%;
		left: -12px;
	}
	.star-large {
		top: 20px;
		right: -16px;
	}
	.hero-img-single {
		width: 100%;
		height: 100%;
		object-fit: contain;
		object-position: bottom center;
		border-radius: 0;
	}

	@media (max-width: 768px) {
		.hero {
			height: auto;
			min-height: calc(100vh - 56px);
		}
		.hero-inner {
			flex-direction: column;
			align-items: center;
			gap: 20px;
			padding: 40px 0;
		}
		.hero-left {
			width: 100%;
			flex: none;
		}
		.hero-right {
			flex: none;
			width: 100%;
			height: auto;
			align-self: center;
		}
		.hero-img-wrapper {
			max-height: 60vh;
		}
		.hero-desc {
			max-width: 100%;
		}
		.hero-title {
			font-size: clamp(2rem, 10vw, 3.5rem);
		}
		.hero-btn-wrapper {
			width: 100%;
		}
		.hero-btn-wrapper :global(.btn-final) {
			padding: 12px 24px !important;
			font-size: 15px !important;
		}
		.hero-stats {
			gap: 24px;
		}
		.search-box {
			width: 120px;
		}
		.search-box :global(.input-estilo-final) {
			padding: 8px 12px !important;
			font-size: 0.85rem !important;
		}
		.nav-logo {
			height: 26px;
		}
	}
	@media (max-width: 480px) {
		.search-box {
			width: 100%;
			max-width: 130px;
		}
	}
	.brands-bar {
		background: #111;
		padding: 40px 24px;
		display: flex;
		align-items: center;
		justify-content: center;
	}
	.brands-logos {
		display: flex;
		align-items: center;
		justify-content: space-between;
		width: 90vw;
	}
	.brand-logo {
		height: 32px;
		width: auto;
		opacity: 0.85;
		transition: opacity 0.2s;
		filter: brightness(0) invert(1);
	}
	.brand-logo:hover {
		opacity: 1;
	}
	@media (max-width: 768px) {
		.brands-logos {
			gap: 28px;
			justify-content: center;
			flex-wrap: wrap;
		}
		.brand-logo {
			height: 24px;
		}
	}
	.section {
		width: 90vw;
		margin: 0 auto;
		padding: 48px 0;
	}
	.section-title {
		margin: 0 0 36px;
		font-size: 2.8rem;
		font-weight: 900;
		color: var(--text);
		text-align: center;
	}
	@media (max-width: 768px) {
		.section-title {
			font-size: 1.6rem;
			margin: 0 0 20px;
		}
	}
	.cards-carousel {
		display: flex;
		align-items: center;
		gap: 16px;
	}
	.carr-btn :global(.btn-final) {
		width: 40px !important;
		height: 40px !important;
		padding: 0 !important;
		border-radius: 50% !important;
		border: 1px solid var(--border) !important;
		background: var(--surface) !important;
		color: var(--text) !important;
		display: flex !important;
		align-items: center !important;
		justify-content: center !important;
		transition: all 0.2s !important;
		flex-shrink: 0;
	}
	.carr-btn :global(.btn-final:hover:not(:disabled)) {
		background: var(--text) !important;
		color: var(--surface) !important;
	}
	.carr-btn :global(.btn-final:disabled) {
		opacity: 0.3 !important;
	}
	.carr-viewport {
		overflow: hidden;
		flex: 1;
		border-radius: 12px;
	}
	.carr-track {
		display: flex;
		gap: 20px;
		transition: transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
		width: 100%;
	}
	.carr-card {
		flex: 0 0 calc((90vw - 112px - 60px) / 4);
		background: var(--surface);
		border: 1px solid var(--border);
		border-radius: 12px;
		overflow: hidden;
		transition:
			transform 0.2s,
			box-shadow 0.2s;
		cursor: pointer;
	}
	.carr-card:hover {
		transform: translateY(-4px);
		box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
	}
	.carr-card-img {
		padding: 16px 16px 0 16px;
		background: var(--surface);
		display: flex;
		align-items: center;
		justify-content: center;
		overflow: hidden;
		aspect-ratio: 1;
	}
	.carr-card-img img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		border-radius: 4px;
	}
	.carr-card-img-placeholder {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 100%;
		height: 100%;
	}
	.carr-card-body {
		padding: 24px 20px;
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 12px;
	}
	.carr-card-title {
		margin: 0;
		font-size: 1.3rem;
		font-weight: 700;
		color: var(--text);
		text-align: left;
	}
	.carr-card-precio {
		font-size: 1.5rem;
		font-weight: 800;
		color: var(--text);
	}
	.tabs-wrapper {
		margin-top: 24px;
	}
	.tabs-wrapper :global(.tab-content) {
		min-height: auto;
	}
	.tabs-wrapper :global(.tab-pane.tab-pane-active) {
		position: relative;
		transform: none !important;
		opacity: 1 !important;
		pointer-events: auto !important;
	}
	.estilos-section {
		width: 60vw;
		margin: 0 auto;
		padding: 48px 0;
	}
	.estilos-grid {
		display: grid;
		grid-template-columns: 1fr 1fr 1fr;
		grid-template-rows: 280px 280px;
		gap: 16px;
	}
	.estilo-item {
		position: relative;
		border-radius: 12px;
		overflow: hidden;
		background: var(--surface);
		border: 1px solid var(--border);
	}
	.estilo-casual {
		grid-column: 1;
		grid-row: 1;
	}
	.estilo-formal {
		grid-column: 2 / 4;
		grid-row: 1;
	}
	.estilo-fiesta {
		grid-column: 1 / 3;
		grid-row: 2;
	}
	.estilo-gym {
		grid-column: 3;
		grid-row: 2;
	}
	.estilo-texto {
		position: relative;
		z-index: 2;
		padding: 24px;
	}
	.estilo-titulo {
		margin: 0;
		font-size: 1.6rem;
		font-weight: 800;
		color: var(--text);
	}
	.estilo-img {
		position: absolute;
		right: 0;
		top: 0;
		height: 100%;
		width: auto;
		object-fit: contain;
		z-index: 1;
	}
	@media (max-width: 768px) {
		.estilos-grid {
			grid-template-columns: 1fr 1fr;
			grid-template-rows: 200px 200px 200px;
		}
		.estilo-casual {
			grid-column: 1;
			grid-row: 1;
		}
		.estilo-formal {
			grid-column: 2;
			grid-row: 1;
		}
		.estilo-fiesta {
			grid-column: 1;
			grid-row: 2;
		}
		.estilo-gym {
			grid-column: 2;
			grid-row: 2;
		}
	}
	@media (max-width: 480px) {
		.estilos-grid {
			grid-template-columns: 1fr;
			grid-template-rows: 180px 180px 180px 180px;
		}
		.estilo-casual,
		.estilo-formal,
		.estilo-fiesta,
		.estilo-gym {
			grid-column: 1;
		}
		.estilo-casual {
			grid-row: 1;
		}
		.estilo-formal {
			grid-row: 2;
		}
		.estilo-fiesta {
			grid-row: 3;
		}
		.estilo-gym {
			grid-row: 4;
		}
	}
	.promo-section {
		width: 90vw;
		margin: 0 auto;
		padding: 48px 0;
	}
	.promo-carousel {
		display: flex;
		justify-content: center;
		border-radius: 24px;
		overflow: hidden;
		background: var(--surface);
		border: 1px solid var(--border);
	}
	.promo-carousel :global(.carousel-container) {
		width: 100% !important;
		height: 400px !important;
		border-radius: 0;
	}
	.promo-carousel :global(.carousel-btn) {
		font-family: 'Afacad Flux', sans-serif;
	}
	.faq-header {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 12px;
		margin-bottom: 36px;
	}
	.faq-header :global(.tooltip-trigger) {
		display: flex;
	}
	.faq-header :global(.tooltip-btn) {
		width: 32px !important;
		height: 32px !important;
		padding: 0 !important;
		border-radius: 50% !important;
		font-size: 0.9rem !important;
		font-weight: 700 !important;
		box-shadow: none !important;
		display: flex !important;
		align-items: center !important;
		justify-content: center !important;
	}
	.faq-header :global(.tooltip-content) {
		width: 240px;
	}
	.faq-section {
		width: 60vw;
		margin: 0 auto;
		padding: 48px 0;
	}
	.footer {
		background: #111;
		color: #ccc;
		padding: 48px 24px 24px;
		margin-top: 48px;
	}
	.footer-inner {
		max-width: 1200px;
		margin: 0 auto;
		display: flex;
		justify-content: space-between;
		gap: 40px;
		flex-wrap: wrap;
	}
	.footer-col {
		display: flex;
		flex-direction: column;
		gap: 8px;
	}
	.footer-heading {
		margin: 0 0 8px;
		font-size: 1rem;
		font-weight: 700;
		color: #fff;
	}
	.footer-text {
		margin: 0;
		font-size: 0.85rem;
		color: #888;
	}
	.footer-link {
		font-size: 0.85rem;
		color: #888;
		text-decoration: none;
		transition: color 0.2s;
	}
	.footer-link:hover {
		color: #fff;
	}
	.footer-bottom {
		max-width: 1200px;
		margin: 32px auto 0;
		padding-top: 20px;
		border-top: 1px solid #222;
		font-size: 0.8rem;
		color: #666;
		text-align: center;
	}
	@media (max-width: 768px) {
		.faq-section {
			width: 90vw;
		}
		.promo-carousel :global(.carousel-container) {
			height: 250px !important;
		}
		.footer-inner {
			flex-direction: column;
			gap: 24px;
		}
	}
	@media (max-width: 480px) {
		.promo-carousel :global(.carousel-container) {
			height: 300px !important;
		}
	}
	@media (max-width: 768px) {
		.section {
			padding: 32px 0;
		}
		.carr-card {
			flex: 0 0 calc((90vw - 112px - 40px) / 2);
		}
		.carr-card-img {
			aspect-ratio: 1;
		}
	}
	@media (max-width: 480px) {
		.carr-card {
			flex: 0 0 calc((90vw - 112px - 20px));
		}
	}
	.modal-producto {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 16px;
		width: 100%;
	}
	.modal-producto-img {
		width: 100%;
		aspect-ratio: 1;
		border-radius: 12px;
		overflow: hidden;
		background: var(--surface);
		display: flex;
		align-items: center;
		justify-content: center;
	}
	.modal-producto-img img {
		width: 100%;
		height: 100%;
		object-fit: contain;
	}
	.modal-producto-placeholder {
		display: flex;
		align-items: center;
		justify-content: center;
	}
	.modal-producto-desc {
		margin: 0;
		font-size: 0.9rem;
		line-height: 1.5;
		color: var(--text-secondary);
		text-align: center;
	}
	.modal-producto-info {
		display: flex;
		justify-content: space-between;
		align-items: center;
		width: 100%;
	}
	.modal-producto-cat {
		font-size: 0.75rem;
		font-weight: 700;
		text-transform: uppercase;
		color: var(--text-muted);
		background: var(--bg);
		padding: 4px 12px;
		border-radius: 8px;
	}
	.modal-producto-precio {
		font-size: 1.5rem;
		font-weight: 800;
		color: var(--text);
	}
	.modal-producto-stock {
		font-size: 0.85rem;
		font-weight: 600;
		color: #2e7d32;
		align-self: flex-start;
	}
	.modal-producto-stock.agotado {
		color: #d32f2f;
	}
</style>
