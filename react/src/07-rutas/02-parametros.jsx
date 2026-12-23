// Parámetros de ruta, navegación y query string
// ---------------------------------------------
// - Parámetros: una parte de la URL que cambia, marcada con dos puntos.
//       <Route path="producto/:id" element={<Detalle />} />
//   En el componente se lee con useParams(): const { id } = useParams();
//   Ojo: los parámetros siempre llegan como TEXTO ("3", no 3).
//
// - useNavigate(): cambia de página desde código (tras guardar, por ejemplo).
//       const navegar = useNavigate();
//       navegar('/inicio');   navegar(-1); // volver atrás
//
// - useSearchParams(): lee y cambia la parte "?q=texto" de la URL. Sirve para
//   filtros que se pueden compartir copiando el enlace.
//
// Reto: agrega al detalle enlaces al producto anterior y al siguiente.

import { Link, Route, Routes, useNavigate, useParams, useSearchParams } from 'react-router';

const BASE = '/07-rutas/02-parametros';

const PRODUCTOS = [
  { id: 1, nombre: 'Teclado', precio: 25, descripcion: 'Teclado mecánico con luces.' },
  { id: 2, nombre: 'Ratón', precio: 12, descripcion: 'Ratón inalámbrico y silencioso.' },
  { id: 3, nombre: 'Monitor', precio: 150, descripcion: 'Monitor de 24 pulgadas.' },
  { id: 4, nombre: 'Micrófono', precio: 40, descripcion: 'Micrófono USB para llamadas.' },
];

function Listado() {
  const [parametros, setParametros] = useSearchParams();
  const busqueda = parametros.get('q') ?? '';
  const visibles = PRODUCTOS.filter((p) => p.nombre.toLowerCase().includes(busqueda.toLowerCase()));

  return (
    <>
      <label>
        Filtrar (mira cómo cambia la URL):{' '}
        <input
          value={busqueda}
          onChange={(e) =>
            // replace: no crea una entrada en el historial por cada letra.
            setParametros(e.target.value ? { q: e.target.value } : {}, { replace: true })
          }
        />
      </label>
      <ul>
        {visibles.map((producto) => (
          <li key={producto.id}>
            <Link to={`${BASE}/producto/${producto.id}`}>{producto.nombre}</Link>
          </li>
        ))}
      </ul>
    </>
  );
}

function Detalle() {
  const { id } = useParams();
  const navegar = useNavigate();
  const producto = PRODUCTOS.find((p) => p.id === Number(id));

  if (!producto) {
    return <p className="error">No existe un producto con id {id}.</p>;
  }

  return (
    <div className="tarjeta">
      <h3>{producto.nombre}</h3>
      <p>{producto.descripcion}</p>
      <p>
        <strong>${producto.precio}</strong> — id en la URL: <code>{id}</code>
      </p>
      <div className="fila">
        <button type="button" className="secundario" onClick={() => navegar(-1)}>
          ← Atrás
        </button>
        <button type="button" onClick={() => navegar(BASE)}>
          Ir al listado
        </button>
      </div>
    </div>
  );
}

export default function Parametros() {
  return (
    <Routes>
      <Route index element={<Listado />} />
      <Route path="producto/:id" element={<Detalle />} />
    </Routes>
  );
}
