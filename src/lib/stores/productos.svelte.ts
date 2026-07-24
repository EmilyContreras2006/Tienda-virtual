import { browser } from '$app/environment';

export interface Producto {
	id: string;
	nombre: string;
	descripcion: string;
	categoria: string;
	precio: number;
	stock: number;
	activo: boolean;
	imagen: string;
	fechaCreacion: string;
}

const PRODUCTOS_KEY = 'app_productos';

function generarId(): string {
	return crypto.randomUUID();
}

function cargar(): Producto[] {
	if (!browser) return [];
	try {
		return JSON.parse(localStorage.getItem(PRODUCTOS_KEY) || '[]');
	} catch {
		return [];
	}
}

function guardar(p: Producto[]): void {
	if (!browser) return;
	localStorage.setItem(PRODUCTOS_KEY, JSON.stringify(p));
}

let productos = $state<Producto[]>(cargar());

export function getProductos(): Producto[] {
	return productos;
}

export function obtenerProducto(id: string): Producto | undefined {
	return productos.find((p) => p.id === id);
}

export function crearProducto(datos: Omit<Producto, 'id' | 'fechaCreacion'>): void {
	const nuevo: Producto = { ...datos, id: generarId(), fechaCreacion: new Date().toISOString() };
	productos = [...productos, nuevo];
	guardar(productos);
}

export function actualizarProducto(id: string, cambios: Partial<Producto>): void {
	productos = productos.map((p) => (p.id === id ? { ...p, ...cambios } : p));
	guardar(productos);
}

export function eliminarProducto(id: string): void {
	productos = productos.filter((p) => p.id !== id);
	guardar(productos);
}
