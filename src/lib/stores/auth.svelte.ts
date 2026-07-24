import { browser } from '$app/environment';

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

const USERS_KEY = 'app_usuarios';
const SESSION_KEY = 'app_session';

function generarId(): string {
	return crypto.randomUUID();
}

function cargarUsuarios(): Usuario[] {
	if (!browser) return [];
	try {
		const data = localStorage.getItem(USERS_KEY);
		return data ? JSON.parse(data) : [];
	} catch {
		return [];
	}
}

function guardarUsuarios(u: Usuario[]): void {
	if (!browser) return;
	localStorage.setItem(USERS_KEY, JSON.stringify(u));
}

function cargarSession(): Session | null {
	if (!browser) return null;
	try {
		const d = localStorage.getItem(SESSION_KEY);
		return d ? JSON.parse(d) : null;
	} catch {
		return null;
	}
}

let usuarios = $state<Usuario[]>(cargarUsuarios());
let session = $state<Session | null>(cargarSession());

export function getUsuarios(): Usuario[] {
	return usuarios;
}

export function getSession(): Session | null {
	return session;
}

export function esAdmin(): boolean {
	return session?.rol === 'admin';
}

export function login(email: string, password: string): { success: boolean; error?: string } {
	const u = usuarios.find((u) => u.email === email && u.password === password);
	if (!u) return { success: false, error: 'Email o contraseña incorrectos' };
	if (!u.activo) return { success: false, error: 'Usuario desactivado. Contacta al administrador' };
	session = { userId: u.id, nombre: u.nombre, email: u.email, rol: u.rol };
	localStorage.setItem(SESSION_KEY, JSON.stringify(session));
	return { success: true };
}

export function register(
	nombre: string,
	email: string,
	password: string
): { success: boolean; error?: string } {
	if (usuarios.find((u) => u.email === email))
		return { success: false, error: 'El email ya está registrado' };
	const esAdmin = usuarios.length === 0;
	const nuevo: Usuario = {
		id: generarId(),
		nombre,
		email,
		password,
		rol: esAdmin ? 'admin' : 'usuario',
		activo: true,
		fechaRegistro: new Date().toISOString()
	};
	usuarios = [...usuarios, nuevo];
	guardarUsuarios(usuarios);
	session = { userId: nuevo.id, nombre, email, rol: nuevo.rol };
	localStorage.setItem(SESSION_KEY, JSON.stringify(session));
	return { success: true };
}

export function logout(): void {
	session = null;
	localStorage.removeItem(SESSION_KEY);
}

export function actualizarUsuario(id: string, cambios: Partial<Usuario>): void {
	usuarios = usuarios.map((u) => (u.id === id ? { ...u, ...cambios } : u));
	guardarUsuarios(usuarios);
	if (session && session.userId === id) {
		if (cambios.rol) session = { ...session, rol: cambios.rol };
		if (cambios.nombre) session = { ...session, nombre: cambios.nombre };
		localStorage.setItem(SESSION_KEY, JSON.stringify(session));
	}
}

export function eliminarUsuario(id: string): void {
	usuarios = usuarios.filter((u) => u.id !== id);
	guardarUsuarios(usuarios);
}
