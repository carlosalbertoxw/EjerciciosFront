// useReducer: estado con muchas acciones
// --------------------------------------
// Cuando el estado se modifica de muchas formas distintas (agregar, quitar,
// vaciar...), tener la lógica repartida por los manejadores de eventos se
// vuelve un lío. useReducer la concentra en una sola función pura: el REDUCER.
//
//     const [estado, despachar] = useReducer(reducer, estadoInicial);
//     despachar({ tipo: 'agregar', producto });
//
// El reducer recibe el estado actual y una ACCIÓN (un objeto que describe qué
// pasó) y devuelve el estado NUEVO, sin modificar el anterior:
//     function reducer(estado, accion) { ...; return nuevoEstado; }
//
// Ventaja: puedes leer en un solo sitio todo lo que le puede pasar al estado,
// y probar el reducer sin React (es una función normal).
//
// Reto: agrega una acción que quite un producto entero, sea cual sea su cantidad.

import { useReducer } from 'react';

const CATALOGO = [
  { id: 1, nombre: 'Café', precio: 2.5 },
  { id: 2, nombre: 'Té', precio: 2 },
  { id: 3, nombre: 'Pastel', precio: 4 },
];

function carritoReducer(carrito, accion) {
  switch (accion.tipo) {
    case 'agregar': {
      const existe = carrito.find((item) => item.id === accion.producto.id);
      if (existe) {
        return carrito.map((item) =>
          item.id === accion.producto.id ? { ...item, cantidad: item.cantidad + 1 } : item,
        );
      }
      return [...carrito, { ...accion.producto, cantidad: 1 }];
    }
    case 'quitar':
      return carrito
        .map((item) => (item.id === accion.id ? { ...item, cantidad: item.cantidad - 1 } : item))
        .filter((item) => item.cantidad > 0);
    case 'vaciar':
      return [];
    default:
      throw new Error(`Acción desconocida: ${accion.tipo}`);
  }
}

export default function UseReducer() {
  const [carrito, despachar] = useReducer(carritoReducer, []);
  const total = carrito.reduce((suma, item) => suma + item.precio * item.cantidad, 0);

  return (
    <>
      <h3>Menú</h3>
      <div className="fila">
        {CATALOGO.map((producto) => (
          <button
            key={producto.id}
            type="button"
            onClick={() => despachar({ tipo: 'agregar', producto })}
          >
            {producto.nombre} (${producto.precio.toFixed(2)})
          </button>
        ))}
      </div>

      <h3>Carrito</h3>
      {carrito.length === 0 ? (
        <p>El carrito está vacío.</p>
      ) : (
        <ul>
          {carrito.map((item) => (
            <li key={item.id}>
              {item.nombre} × {item.cantidad} = ${(item.precio * item.cantidad).toFixed(2)}{' '}
              <button
                type="button"
                className="secundario"
                onClick={() => despachar({ tipo: 'quitar', id: item.id })}
              >
                −1
              </button>
            </li>
          ))}
        </ul>
      )}
      <p>
        <strong>Total: ${total.toFixed(2)}</strong>{' '}
        <button
          type="button"
          className="peligro"
          disabled={carrito.length === 0}
          onClick={() => despachar({ tipo: 'vaciar' })}
        >
          Vaciar
        </button>
      </p>
    </>
  );
}
