/**
 * Calcula el color de texto óptimo (negro o blanco) para garantizar
 * contraste legible sobre un fondo dado en formato hexadecimal.
 *
 * @param hex - Color de fondo en formato '#RRGGBB'
 * @returns '#000000' para fondos claros, '#ffffff' para fondos oscuros
 */
export function calcularColorTexto(hex) {
    if (!hex || typeof hex !== 'string' || !hex.startsWith('#'))
        return '#000000';
    const r = parseInt(hex.substring(1, 3), 16);
    const g = parseInt(hex.substring(3, 5), 16);
    const b = parseInt(hex.substring(5, 7), 16);
    const yiq = (r * 299 + g * 587 + b * 114) / 1000;
    return yiq >= 128 ? '#000000' : '#ffffff';
}
