// Listas y keys
// -------------
// Para dibujar una lista se transforma el array de datos en un array de
// elementos JSX con .map().
//
// Cada elemento necesita una prop "key" ÚNICA y ESTABLE (normalmente el id
// que viene de los datos). React la usa para saber qué elemento cambió, se
// movió o se borró. Evita usar el índice como key si la lista puede
// reordenarse o filtrarse: React confundiría los elementos.
//
// Antes de dibujar puedes usar filter, sort, etc. sobre una COPIA de los datos.
//
// Reto: agrega un <select> para ver una sola categoría, junto con la búsqueda.

import { useState } from 'react';

const PRODUCTOS = [
  { id: 1, nombre: 'Teclado', precio: 25, categoria: 'Informática' },
  { id: 2, nombre: 'Ratón', precio: 12, categoria: 'Informática' },
  { id: 3, nombre: 'Silla', precio: 90, categoria: 'Muebles' },
  { id: 4, nombre: 'Lámpara', precio: 18, categoria: 'Muebles' },
  { id: 5, nombre: 'Monitor', precio: 150, categoria: 'Informática' },
];

export default function ListasKeys() {
  const [busqueda, setBusqueda] = useState('');
  const [ordenarPorPrecio, setOrdenarPorPrecio] = useState(false);

  // Datos derivados: se calculan en cada render a partir del estado.
  // No hace falta guardarlos en otro useState.
  const filtrados = PRODUCTOS.filter((p) =>
    p.nombre.toLowerCase().includes(busqueda.toLowerCase()),
  );
  const visibles = ordenarPorPrecio
    ? [...filtrados].sort((a, b) => a.precio - b.precio) // copia antes de ordenar
    : filtrados;

  return (
    <>
      <div className="fila">
        <input
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          placeholder="Buscar producto..."
          aria-label="Buscar producto"
        />
        <label>
          <input
            type="checkbox"
            checked={ordenarPorPrecio}
            onChange={(e) => setOrdenarPorPrecio(e.target.checked)}
          />{' '}
          Ordenar por precio
        </label>
      </div>

      {visibles.length === 0 ? (
        <p>No hay productos que coincidan.</p>
      ) : (
        <ul>
          {visibles.map((producto) => (
            <li key={producto.id}>
              <strong>{producto.nombre}</strong> — ${producto.precio}{' '}
              <span className="concepto">({producto.categoria})</span>
            </li>
          ))}
        </ul>
      )}
      <p className="concepto">
        Mostrando {visibles.length} de {PRODUCTOS.length} productos.
      </p>
    </>
  );
}
