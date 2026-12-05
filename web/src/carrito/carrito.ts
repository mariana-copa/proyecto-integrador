import type { ItemCarrito, Producto } from '../types/modelo';

export function puedeAgregar(carrito: ItemCarrito[], producto: Producto): boolean {
  return carrito.every((item) => item.producto.cooperativa === producto.cooperativa);
}

export function agregar(carrito: ItemCarrito[], producto: Producto): ItemCarrito[] {
  if (!puedeAgregar(carrito, producto)) {
    return carrito;
  }

  const existe = carrito.some((i) => i.producto.id === producto.id);
  return existe
    ? carrito.map((i) =>
        i.producto.id === producto.id ? { ...i, cantidad: i.cantidad + 1 } : i,
      )
    : [...carrito, { producto, cantidad: 1 }];
}

export function quitar(carrito: ItemCarrito[], id: number): ItemCarrito[] {
  return carrito.filter((i) => i.producto.id !== id);
}

export function calcularTotal(carrito: ItemCarrito[]): number {
  return carrito.reduce((acc, i) => acc + i.producto.precio * i.cantidad, 0);
}