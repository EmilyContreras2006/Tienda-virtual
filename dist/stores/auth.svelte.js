import { browser } from '$app/environment';
const USERS_KEY = 'app_usuarios';
const SESSION_KEY = 'app_session';
function generarId() {
    return crypto.randomUUID();
}
function cargarUsuarios() {
    if (!browser)
        return [];
    try {
        const data = localStorage.getItem(USERS_KEY);
        return data ? JSON.parse(data) : [];
    }
    catch {
        return [];
    }
}
function guardarUsuarios(u) {
    if (!browser)
        return;
    localStorage.setItem(USERS_KEY, JSON.stringify(u));
}
function cargarSession() {
    if (!browser)
        return null;
    try {
        const d = localStorage.getItem(SESSION_KEY);
        return d ? JSON.parse(d) : null;
    }
    catch {
        return null;
    }
}
let usuarios = $state(cargarUsuarios());
let session = $state(cargarSession());
export function getUsuarios() {
    return usuarios;
}
export function getSession() {
    return session;
}
export function esAdmin() {
    return session?.rol === 'admin';
}
export function login(email, password) {
    const u = usuarios.find((u) => u.email === email && u.password === password);
    if (!u)
        return { success: false, error: 'Email o contraseña incorrectos' };
    if (!u.activo)
        return { success: false, error: 'Usuario desactivado. Contacta al administrador' };
    session = { userId: u.id, nombre: u.nombre, email: u.email, rol: u.rol };
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    return { success: true };
}
export function register(nombre, email, password) {
    if (usuarios.find((u) => u.email === email))
        return { success: false, error: 'El email ya está registrado' };
    const esAdmin = usuarios.length === 0;
    const nuevo = {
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
export function logout() {
    session = null;
    localStorage.removeItem(SESSION_KEY);
}
export function actualizarUsuario(id, cambios) {
    usuarios = usuarios.map((u) => (u.id === id ? { ...u, ...cambios } : u));
    guardarUsuarios(usuarios);
    if (session && session.userId === id) {
        if (cambios.rol)
            session = { ...session, rol: cambios.rol };
        if (cambios.nombre)
            session = { ...session, nombre: cambios.nombre };
        localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    }
}
export function eliminarUsuario(id) {
    usuarios = usuarios.filter((u) => u.id !== id);
    guardarUsuarios(usuarios);
}
