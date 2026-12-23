// Tabla de registros
// ------------------
// Casi todas las pantallas de un sistema administrativo tienen una tabla. Es un
// array dibujado con map (sección 03): cada objeto es una fila <tr> y cada
// propiedad, una celda <td>.
//
//   <caption>          el título de la tabla
//   <thead> / <tbody>  la cabecera y los registros (<tfoot> para los totales)
//   <th scope="col">   celda de cabecera: dice a qué columna da nombre. Los
//                      lectores de pantalla la leen junto a cada dato.
//
// Los datos se GUARDAN en un formato neutro (18500, '2026-03-05') y solo se les
// da formato al mostrarlos. Intl es parte de JavaScript: no hay que instalar nada.
//
// Reto: agrega una columna con el IVA (16 % del total) y su suma en el pie.

import { useState } from 'react';

const PEDIDOS = [
  { id: 101, cliente: 'Ana Torres', fecha: '2026-03-05', total: 18500, pagado: true },
  { id: 102, cliente: 'Luis Vega', fecha: '2026-03-09', total: 950.5, pagado: false },
  { id: 103, cliente: 'Papelería Sol', fecha: '2026-04-01', total: 4320, pagado: true },
];

// Los formateadores se crean una sola vez, fuera del componente.
const moneda = new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' });

// Ojo con las fechas sin hora: new Date('2026-03-05') es medianoche en Londres
// (UTC), que en México todavía es el día 4. Con timeZone: 'UTC' se muestra bien.
const fechaCorta = new Intl.DateTimeFormat('es-MX', { dateStyle: 'medium', timeZone: 'UTC' });

export default function TablaRegistros() {
  const [vacia, setVacia] = useState(false);

  const pedidos = vacia ? [] : PEDIDOS;
  const total = pedidos.reduce((suma, pedido) => suma + pedido.total, 0);

  return (
    <>
      <label>
        <input type="checkbox" checked={vacia} onChange={(e) => setVacia(e.target.checked)} /> Ver
        la tabla sin registros
      </label>

      <div className="tabla-contenedor">
        <table className="tabla">
          <caption>Pedidos</caption>
          <thead>
            <tr>
              <th scope="col">Folio</th>
              <th scope="col">Cliente</th>
              <th scope="col">Fecha</th>
              <th scope="col">Estado</th>
              <th scope="col" className="numero">
                Total
              </th>
            </tr>
          </thead>
          <tbody>
            {pedidos.map((pedido) => (
              <tr key={pedido.id}>
                <td>{pedido.id}</td>
                <td>{pedido.cliente}</td>
                <td>{fechaCorta.format(new Date(pedido.fecha))}</td>
                <td>
                  <span className={pedido.pagado ? 'insignia activo' : 'insignia'}>
                    {pedido.pagado ? 'Pagado' : 'Pendiente'}
                  </span>
                </td>
                <td className="numero">{moneda.format(pedido.total)}</td>
              </tr>
            ))}

            {/* Una tabla vacía sin explicación parece un error: siempre avisa.
                colSpan hace que la celda ocupe las 5 columnas. */}
            {pedidos.length === 0 && (
              <tr>
                <td colSpan="5" className="vacio">
                  Todavía no hay pedidos.
                </td>
              </tr>
            )}
          </tbody>
          <tfoot>
            <tr>
              <th scope="row" colSpan="4">
                Total
              </th>
              <td className="numero">{moneda.format(total)}</td>
            </tr>
          </tfoot>
        </table>
      </div>
    </>
  );
}
