/**
 * Calcula el color de texto óptimo (negro o blanco) para garantizar
 * contraste legible sobre un fondo dado en formato hexadecimal.
 *
 * @param hex - Color de fondo en formato '#RRGGBB'
 * @returns '#000000' para fondos claros, '#ffffff' para fondos oscuros
 */
export declare function calcularColorTexto(hex: string): string;
