// Editar y eliminar registros de una tabla
// ----------------------------------------
// Cada fila lleva sus propios botones. La clave es que el botón sepa SOBRE QUÉ
// registro actúa: la función flecha le pasa el id (o el registro completo).
//
//     <button onClick={() => eliminar(producto)}>Eliminar</button>
//
// Eliminar → pedir confirmación y quitar el registro con filter.
// Editar   → guardar en el estado una COPIA del registro (el "borrador"). La
//            fila cuyo id coincide con el borrador se dibuja con inputs. Como es
//            una copia, "Cancelar" solo tiene que descartarla.
//
// Aquí se edita dentro de la propia fila, que va bien con pocos campos. Con
// muchos es mejor un formulario aparte: es la siguiente lección.
//
// Reto: agrega a cada fila un botón "Duplicar" que cree una copia con otro id.

import { useState } from 'react';

const INICIALES = [
  { id: 1, nombre: 'Teclado', precio: 850 },
  { id: 2, nombre: 'Ratón', precio: 320 },
  { id: 3, nombre: 'Monitor', precio: 4200 },
];

export default function AccionesFila() {
  const [productos, setProductos] = useState(INICIALES);
  const [borrador, setBorrador] = useState(null); // null = no se está editando nada

  function eliminar(producto) {
    // confirm() detiene la página hasta que el usuario responde: true o false.
    // En la lección 06 lo cambiamos por una ventana con nuestro propio diseño.
    if (!window.confirm(`¿Eliminar "${producto.nombre}"?`)) return;
    setProductos(productos.filter((p) => p.id !== producto.id));
  }

  function cambiar(e) {
    setBorrador({ ...borrador, [e.target.name]: e.target.value });
  }

  function guardar(e) {
    e.preventDefault();
    // Los inputs siempre devuelven texto: convertimos el precio a número.
    const editado = { ...borrador, precio: Number(borrador.precio) };
    setProductos(productos.map((p) => (p.id === editado.id ? editado : p)));
    setBorrador(null);
  }

  return (
    <>
      {/* HTML no permite un <form> entre <table> y <tr>. La solución: ponerlo fuera
          y conectar cada input y el botón con el atributo form="id-del-formulario".
          Así funcionan la tecla Enter y validaciones como required. */}
      <form id="editar-fila" onSubmit={guardar} />

      <div className="tabla-contenedor">
        <table className="tabla">
          <caption>Productos</caption>
          <thead>
            <tr>
              <th scope="col">Nombre</th>
              <th scope="col">Precio</th>
              <th scope="col">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {productos.map((producto) =>
              producto.id === borrador?.id ? (
                <tr key={producto.id}>
                  <td>
                    <input
                      form="editar-fila"
                      name="nombre"
                      aria-label="Nombre"
                      required
                      autoFocus
                      value={borrador.nombre}
                      onChange={cambiar}
                    />
                  </td>
                  <td>
                    <input
                      form="editar-fila"
                      type="number"
                      name="precio"
                      aria-label="Precio"
                      required
                      min="1"
                      step="0.01"
                      value={borrador.precio}
                      onChange={cambiar}
                      style={{ width: '7rem' }}
                    />
                  </td>
                  <td className="acciones">
                    <button type="submit" form="editar-fila">
                      Guardar
                    </button>
                    <button type="button" className="secundario" onClick={() => setBorrador(null)}>
                      Cancelar
                    </button>
                  </td>
                </tr>
              ) : (
                <tr key={producto.id}>
                  <td>{producto.nombre}</td>
                  <td>${producto.precio}</td>
                  <td className="acciones">
                    {/* aria-label distingue los botones: sin él, un lector de
                        pantalla diría "Editar, Editar, Editar". */}
                    <button
                      type="button"
                      className="secundario"
                      aria-label={`Editar ${producto.nombre}`}
                      onClick={() => setBorrador(producto)}
                    >
                      Editar
                    </button>
                    <button
                      type="button"
                      className="peligro"
                      aria-label={`Eliminar ${producto.nombre}`}
                      onClick={() => eliminar(producto)}
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ),
            )}
            {productos.length === 0 && (
              <tr>
                <td colSpan="3" className="vacio">
                  No quedan productos.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <button type="button" className="secundario" onClick={() => setProductos(INICIALES)}>
        Restaurar productos
      </button>
    </>
  );
}
