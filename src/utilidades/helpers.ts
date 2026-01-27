// src/utilidades/helpers.ts

/**
 * Verifica si una ruta está activa
 */
export function esRutaActiva(rutaActual: string, rutaMenu: string): boolean {
  if (rutaMenu === '/') {
    return rutaActual === '/';
  }
  return rutaActual.startsWith(rutaMenu);
}

/**
 * Genera ID único para elementos
 */
export function generarId(prefijo: string = 'item'): string {
  return `${prefijo}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Trunca texto a cierta longitud
 */
export function truncarTexto(texto: string, longitudMaxima: number): string {
  if (texto.length <= longitudMaxima) return texto;
  return texto.substring(0, longitudMaxima).trim() + '...';
}

/**
 * Convierte string a slug URL-friendly
 */
export function convertirASlug(texto: string): string {
  return texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Combina clases CSS condicionales
 */
export function cn(...clases: (string | boolean | undefined | null)[]): string {
  return clases.filter(Boolean).join(' ');
}

/**
 * Formatea números con separadores
 */
export function formatearNumero(numero: number): string {
  return new Intl.NumberFormat('es-ES').format(numero);
}