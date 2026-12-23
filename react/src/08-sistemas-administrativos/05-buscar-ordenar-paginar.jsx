// Buscar, ordenar y paginar una tabla
// -----------------------------------
// Con muchos registros, el usuario necesita encontrar el suyo. El truco es NO
// guardar en el estado la lista filtrada: solo lo que el usuario eligió (texto,
// columna, página). La lista visible se calcula en cada render, siempre en este
// orden:
//
//     todos → filtrar → ordenar → cortar la página
//
// Si cortaras la página antes de filtrar, solo buscarías dentro de esa página.
//
// Aquí todos los datos están en el navegador, que va bien hasta unos cientos de
// registros. Con miles, estos mismos valores se mandan al servidor
// (?buscar=ana&orden=sueldo&pagina=2) y es él quien filtra, ordena y corta.
//
// Reto: agrega botones para ir a la primera y a la última página.

import { useState } from 'react';

const EMPLEADOS = [
  { id: 1, nombre: 'Ana Torres', area: 'Ventas', sueldo: 18000 },
  { id: 2, nombre: 'Bruno Díaz', area: 'Sistemas', sueldo: 27000 },
  { id: 3, nombre: 'Carla Núñez', area: 'Ventas', sueldo: 19500 },
  { id: 4, nombre: 'Diego Ríos', area: 'Almacén', sueldo: 12500 },
  { id: 5, nombre: 'Elena Mora', area: 'Finanzas', sueldo: 24000 },
  { id: 6, nombre: 'Fabián Cruz', area: 'Almacén', sueldo: 11800 },
  { id: 7, nombre: 'Gloria Peña', area: 'Sistemas', sueldo: 31000 },
  { id: 8, nombre: 'Hugo Salas', area: 'Ventas', sueldo: 17200 },
  { id: 9, nombre: 'Inés Vidal', area: 'Finanzas', sueldo: 22500 },
  { id: 10, nombre: 'Jorge Luna', area: 'Almacén', sueldo: 13100 },
  { id: 11, nombre: 'Karen Ortiz', area: 'Sistemas', sueldo: 28500 },
  { id: 12, nombre: 'Óscar León', area: 'Ventas', sueldo: 20100 },
];

const COLUMNAS = [
  { campo: 'nombre', titulo: 'Nombre' },
  { campo: 'area', titulo: 'Área' },
  { campo: 'sueldo', titulo: 'Sueldo', numero: true },
];

// Quita mayúsculas y acentos para que "nunez" encuentre a "Núñez".
// normalize('NFD') separa la letra de su acento y replace borra los acentos.
const simplificar = (texto) =>
  texto
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase();

// Compara dos valores: los números restando y los textos con localeCompare, que
// ordena bien en español (con < y >, "Óscar" quedaría al final).
const comparar = (a, b) => (typeof a === 'number' ? a - b : a.localeCompare(b, 'es'));

export default function BuscarOrdenarPaginar() {
  const [busqueda, setBusqueda] = useState('');
  const [orden, setOrden] = useState({ campo: 'nombre', ascendente: true });
  const [pagina, setPagina] = useState(1);
  const [porPagina, setPorPagina] = useState(5);

  const filtrados = EMPLEADOS.filter((e) =>
    simplificar(`${e.nombre} ${e.area}`).includes(simplificar(busqueda.trim())),
  );
  // toSorted devuelve una copia ordenada; sort modificaría el array original.
  const ordenados = filtrados.toSorted((a, b) => {
    const resultado = comparar(a[orden.campo], b[orden.campo]);
    return orden.ascendente ? resultado : -resultado;
  });
  const totalPaginas = Math.max(1, Math.ceil(ordenados.length / porPagina));
  const inicio = (pagina - 1) * porPagina;
  const visibles = ordenados.slice(inicio, inicio + porPagina);

  // Cualquier cambio en los filtros vuelve a la página 1: si estás en la 3 y la
  // búsqueda deja una sola página, verías una tabla vacía.
  function buscar(e) {
    setBusqueda(e.target.value);
    setPagina(1);
  }

  function ordenarPor(campo) {
    // Pulsar la misma columna invierte el orden; otra columna empieza ascendente.
    setOrden({ campo, ascendente: orden.campo === campo ? !orden.ascendente : true });
    setPagina(1);
  }

  return (
    <>
      <div className="fila">
        <input
          type="search"
          aria-label="Buscar empleado"
          placeholder="Buscar por nombre o área..."
          value={busqueda}
          onChange={buscar}
          style={{ flex: 1 }}
        />
        <label>
          Por página{' '}
          <select
            value={porPagina}
            onChange={(e) => {
              setPorPagina(Number(e.target.value));
              setPagina(1);
            }}
          >
            <option value="5">5</option>
            <option value="10">10</option>
          </select>
        </label>
      </div>

      <div className="tabla-contenedor">
        <table className="tabla">
          <caption>Empleados</caption>
          <thead>
            <tr>
              {COLUMNAS.map(({ campo, titulo, numero }) => {
                const activa = orden.campo === campo;
                const direccion = orden.ascendente ? 'ascending' : 'descending';
                return (
                  // aria-sort anuncia por qué columna está ordenada la tabla.
                  <th
                    key={campo}
                    scope="col"
                    className={numero ? 'numero' : undefined}
                    aria-sort={activa ? direccion : undefined}
                  >
                    <button type="button" className="ordenar" onClick={() => ordenarPor(campo)}>
                      {titulo}{' '}
                      <span aria-hidden="true">
                        {activa ? (orden.ascendente ? '▲' : '▼') : '↕'}
                      </span>
                    </button>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {visibles.map((empleado) => (
              <tr key={empleado.id}>
                <td>{empleado.nombre}</td>
                <td>{empleado.area}</td>
                <td className="numero">${empleado.sueldo.toLocaleString('es-MX')}</td>
              </tr>
            ))}
            {visibles.length === 0 && (
              <tr>
                <td colSpan={COLUMNAS.length} className="vacio">
                  Nadie coincide con "{busqueda}".
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="fila">
        <button
          type="button"
          className="secundario"
          disabled={pagina === 1}
          onClick={() => setPagina(pagina - 1)}
        >
          Anterior
        </button>
        <span role="status">
          Página {pagina} de {totalPaginas} · {ordenados.length} empleados
        </span>
        <button
          type="button"
          className="secundario"
          disabled={pagina === totalPaginas}
          onClick={() => setPagina(pagina + 1)}
        >
          Siguiente
        </button>
      </div>
    </>
  );
}
