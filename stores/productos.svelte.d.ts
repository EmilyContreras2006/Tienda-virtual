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
export declare function getProductos(): Producto[];
export declare function obtenerProducto(id: string): Producto | undefined;
export declare function crearProducto(datos: Omit<Producto, 'id' | 'fechaCreacion'>): void;
export declare function actualizarProducto(id: string, cambios: Partial<Producto>): void;
export declare function eliminarProducto(id: string): void;
