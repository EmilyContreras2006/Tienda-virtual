export interface Usuario {
    id: string;
    nombre: string;
    email: string;
    password: string;
    rol: 'admin' | 'usuario';
    activo: boolean;
    fechaRegistro: string;
}
interface Session {
    userId: string;
    nombre: string;
    email: string;
    rol: 'admin' | 'usuario';
}
export declare function getUsuarios(): Usuario[];
export declare function getSession(): Session | null;
export declare function esAdmin(): boolean;
export declare function login(email: string, password: string): {
    success: boolean;
    error?: string;
};
export declare function register(nombre: string, email: string, password: string): {
    success: boolean;
    error?: string;
};
export declare function logout(): void;
export declare function actualizarUsuario(id: string, cambios: Partial<Usuario>): void;
export declare function eliminarUsuario(id: string): void;
export {};
