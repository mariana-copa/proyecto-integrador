export interface Producto {
  id: number;
  nombre: string;
  cooperativa: string;
  precio: number;
}

export interface ItemCarrito {
  producto: Producto;
  cantidad: number;
}

export const productos: Producto[] = [
  { id: 1, nombre: 'Poncho de llama', cooperativa: 'Los Andes', precio: 45000 },
  { id: 2, nombre: 'Papas fritas andinas', cooperativa: 'Comida Andina', precio: 12500 },
  { id: 3, nombre: 'Quinua orgánica 1 kg', cooperativa: 'Los Condor', precio: 6800 },
  { id: 4, nombre: 'Gorro de lana', cooperativa: 'Los Andes', precio: 10000 },
  { id: 5, nombre: 'Frutos secos andinos', cooperativa: 'Los Condor', precio: 3000 },
  { id: 6, nombre: 'Bufanda', cooperativa: 'Los Andes', precio: 8000 },
  { id: 7, nombre: 'Galletas artesanales', cooperativa: 'Comida Andina', precio: 5000 },
];

export const formatearPesos = (valor: number): string =>
  new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS' }).format(valor);