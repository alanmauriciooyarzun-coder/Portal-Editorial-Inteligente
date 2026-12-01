import data from '../data/catalogo.json';

export type EstadoPublicacion = 'publicado' | 'borrador' | 'revision' | 'programado';

export interface Autor {
  id: string;
  slug: string;
  nombre: string;
  rol: string;
  bio: string;
  avatar: string;
  redes: { twitter?: string; web?: string };
}

export interface Categoria {
  id: string;
  slug: string;
  nombre: string;
  descripcion: string;
  color: string;
}

export interface Etiqueta {
  id: string;
  slug: string;
  nombre: string;
}

export interface Serie {
  id: string;
  slug: string;
  nombre: string;
  descripcion: string;
  imagen: string;
}

export interface Estado {
  id: EstadoPublicacion;
  nombre: string;
}

export interface Articulo {
  id: string;
  slug: string;
  titulo: string;
  extracto: string;
  contenido: string;
  imagen: string;
  fecha: string;
  tiempoLectura: number;
  autorId: string;
  categoriaId: string;
  etiquetas: string[];
  serieId: string;
  estado: EstadoPublicacion;
  relacionados: string[];
  destacado?: boolean;
}

export interface Catalogo {
  autores: Autor[];
  categorias: Categoria[];
  etiquetas: Etiqueta[];
  series: Serie[];
  estadosPublicacion: Estado[];
  articulos: Articulo[];
}

export const catalogo = data as Catalogo;

export const autores = catalogo.autores;
export const categorias = catalogo.categorias;
export const etiquetas = catalogo.etiquetas;
export const series = catalogo.series;
export const estados = catalogo.estadosPublicacion;
export const articulos = catalogo.articulos;

export function getAutor(id: string) { return autores.find((a) => a.id === id); }
export function getAutorBySlug(slug: string) { return autores.find((a) => a.slug === slug); }
export function getCategoria(id: string) { return categorias.find((c) => c.id === id); }
export function getCategoriaBySlug(slug: string) { return categorias.find((c) => c.slug === slug); }
export function getEtiqueta(id: string) { return etiquetas.find((e) => e.id === id); }
export function getEtiquetaBySlug(slug: string) { return etiquetas.find((e) => e.slug === slug); }
export function getSerie(id: string) { return series.find((s) => s.id === id); }
export function getSerieBySlug(slug: string) { return series.find((s) => s.slug === slug); }
export function getEstado(id: string) { return estados.find((e) => e.id === id); }
export function getArticuloBySlug(slug: string) { return articulos.find((a) => a.slug === slug); }

export function getArticulosByAutor(autorId: string) { return articulos.filter((a) => a.autorId === autorId); }
export function getArticulosByCategoria(categoriaId: string) { return articulos.filter((a) => a.categoriaId === categoriaId); }
export function getArticulosByEtiqueta(etiquetaId: string) { return articulos.filter((a) => a.etiquetas.includes(etiquetaId)); }
export function getArticulosBySerie(serieId: string) { return articulos.filter((a) => a.serieId === serieId); }
export function getArticulosRelacionados(articulo: Articulo) {
  return articulo.relacionados.map((id) => articulos.find((a) => a.id === id)).filter(Boolean) as Articulo[];
}

export function formatDate(fecha: string) {
  return new Date(fecha + 'T00:00:00').toLocaleDateString('es-ES', {
    year: 'numeric', month: 'long', day: 'numeric'
  });
}

export function estadoClasses(estado: EstadoPublicacion) {
  const map: Record<EstadoPublicacion, string> = {
    publicado: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    borrador: 'bg-zinc-100 text-zinc-700 border-zinc-200',
    revision: 'bg-amber-100 text-amber-800 border-amber-200',
    programado: 'bg-sky-100 text-sky-800 border-sky-200',
  };
  return map[estado];
}
