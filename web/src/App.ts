import { createElement, useState } from 'react';
import { TarjetaProducto } from './catalogo/TarjetaProducto';
import { agregar, calcularTotal, puedeAgregar, quitar } from './carrito/carrito';
import { formatearPesos, productos, type ItemCarrito, type Producto } from './types/modelo';
import './app.css';

export function App() {
  const [carrito, setCarrito] = useState<ItemCarrito[]>([]);
  const [mostrarAvisoCooperativa, setMostrarAvisoCooperativa] = useState(false);

  const agregarProducto = (producto: Producto) => {
    if (!puedeAgregar(carrito, producto)) {
      setMostrarAvisoCooperativa(true);
      return;
    }

    setCarrito((actual) => agregar(actual, producto));
    setMostrarAvisoCooperativa(false);
  };

  const quitarProducto = (id: number) => {
    setCarrito((actual) => quitar(actual, id));
    setMostrarAvisoCooperativa(false);
  };

  const filasCarrito = carrito.length
    ? carrito.map((item) =>
        createElement(
          'li',
          { className: 'cart-item', key: item.producto.id },
          createElement(
            'div',
            null,
            createElement('span', { className: 'cart-item-name' }, item.producto.nombre),
            createElement(
              'span',
              { className: 'cart-item-detail' },
              `${item.cantidad} × ${formatearPesos(item.producto.precio)}`,
            ),
          ),
          createElement(
            'button',
            {
              className: 'remove-button',
              type: 'button',
              onClick: () => quitarProducto(item.producto.id),
              'aria-label': `Quitar ${item.producto.nombre} del carrito`,
            },
            'Quitar',
          ),
        ),
      )
    : [createElement('li', { className: 'empty-cart' }, 'Todavía no agregaste productos.')];

  return createElement(
    'main',
    { className: 'page' },
    createElement(
      'header',
      { className: 'page-header' },
      createElement('p', { className: 'eyebrow' }, 'Hecho con identidad'),
      createElement('h1', null, 'Catálogo artesanal'),
      createElement('p', { className: 'intro' }, 'Productos seleccionados, hechos para disfrutar.'),
    ),
    createElement(
      'div',
      { className: 'layout' },
      createElement(
        'section',
        { 'aria-labelledby': 'products-title' },
        createElement('h2', { id: 'products-title' }, 'Nuestros productos'),
        createElement(
          'div',
          { className: 'product-grid' },
          ...productos.map((producto) =>
            createElement(TarjetaProducto, {
              key: producto.id,
              producto,
              alAgregar: agregarProducto,
            }),
          ),
        ),
      ),
      createElement(
        'aside',
        { className: 'cart', 'aria-labelledby': 'cart-title' },
        createElement('h2', { id: 'cart-title' }, 'Tu carrito'),
        mostrarAvisoCooperativa
          ? createElement(
              'p',
              { className: 'cart-cooperative-warning', role: 'alert' },
              'Solo puedes añadir productos de la misma cooperativa.',
            )
          : null,
        createElement('ul', { className: 'cart-list' }, ...filasCarrito),
        createElement(
          'div',
          { className: 'cart-total' },
          createElement('span', null, 'Total'),
          createElement('strong', null, formatearPesos(calcularTotal(carrito))),
        ),
      ),
    ),
  );
}
