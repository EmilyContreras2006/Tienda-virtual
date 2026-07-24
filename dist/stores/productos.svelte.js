import { browser } from '$app/environment';
const PRODUCTOS_KEY = 'app_productos';
function generarId() {
    return crypto.randomUUID();
}
function cargar() {
    if (!browser)
        return [];
    try {
        return JSON.parse(localStorage.getItem(PRODUCTOS_KEY) || '[]');
    }
    catch {
        return [];
    }
}
function guardar(p) {
    if (!browser)
        return;
    localStorage.setItem(PRODUCTOS_KEY, JSON.stringify(p));
}
let productos = $state(cargar());
export function getProductos() {
    return productos;
}
export function obtenerProducto(id) {
    return productos.find((p) => p.id === id);
}
export function crearProducto(datos) {
    const nuevo = { ...datos, id: generarId(), fechaCreacion: new Date().toISOString() };
    productos = [...productos, nuevo];
    guardar(productos);
}
export function actualizarProducto(id, cambios) {
    productos = productos.map((p) => (p.id === id ? { ...p, ...cambios } : p));
    guardar(productos);
}
export function eliminarProducto(id) {
    productos = productos.filter((p) => p.id !== id);
    guardar(productos);
}
