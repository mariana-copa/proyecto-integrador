import { createElement } from 'react';
import { formatearPesos, type Producto } from '../types/modelo';

type Props = { producto: Producto; alAgregar: (producto: Producto) => void };

export function TarjetaProducto({ producto, alAgregar }: Props) {
  return createElement(
    'article',
    { className: 'product-card' },
    createElement('h3', null, producto.nombre),
    createElement('p', { className: 'product-cooperative' }, `Cooperativa: ${producto.cooperativa}`),
    createElement('p', { className: 'product-price' }, formatearPesos(producto.precio)),
    createElement('button', { type: 'button', onClick: () => alAgregar(producto) }, 'Agregar'),
  );
}