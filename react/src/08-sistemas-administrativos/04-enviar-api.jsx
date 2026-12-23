// Enviar datos a una API
// ----------------------
// En la sección 05 pedimos datos con fetch. Para MODIFICARLOS se usa el mismo
// fetch indicando el método. Lo más habitual en una API:
//
//   Acción       Método    Dirección     Cuerpo
//   Listar       GET       /posts        —
//   Crear        POST      /posts        los datos, sin id
//   Actualizar   PUT       /posts/1      el registro completo
//   Eliminar     DELETE    /posts/1      —
//
// Los datos viajan como texto JSON: JSON.stringify(datos), y la cabecera
// Content-Type le dice al servidor en qué formato van.
//
// Mientras se guarda, los botones se desactivan: así un doble clic no crea dos
// registros. Y la tabla se actualiza DESPUÉS de que el servidor confirme: si
// falla, el usuario sigue viendo los datos reales.
//
// API de pruebas: https://jsonplaceholder.typicode.com (necesita internet).
// Responde como una de verdad pero NO guarda nada: al recargar, todo vuelve a
// estar como al principio.
//
// Reto: agrega un botón "Reintentar" que aparezca solo si falla la carga inicial.

import { useEffect, useState } from 'react';

const API = 'https://jsonplaceholder.typicode.com';

// Un solo lugar para lo que se repite en todas las peticiones.
async function pedir(ruta, { metodo = 'GET', datos, signal } = {}) {
  const respuesta = await fetch(API + ruta, {
    method: metodo,
    headers: datos ? { 'Content-Type': 'application/json' } : undefined,
    body: datos ? JSON.stringify(datos) : undefined,
    signal,
  });
  if (!respuesta.ok) throw new Error(`el servidor respondió ${respuesta.status}`);
  return respuesta.json();
}

const VACIO = { title: '', body: '' };

export default function EnviarApi() {
  const [publicaciones, setPublicaciones] = useState([]);
  const [datos, setDatos] = useState(VACIO); // si tiene id, se está editando
  const [cargando, setCargando] = useState(true);
  const [ocupado, setOcupado] = useState(false);
  const [mensaje, setMensaje] = useState(null); // { tipo: 'exito' | 'error', texto }
  const [simularError, setSimularError] = useState(false);

  useEffect(() => {
    const controlador = new AbortController();
    pedir('/posts?_limit=4', { signal: controlador.signal })
      .then((lista) => {
        setPublicaciones(lista);
        setCargando(false);
      })
      .catch((error) => {
        if (error.name === 'AbortError') return;
        setMensaje({ tipo: 'error', texto: `No se pudo cargar: ${error.message}` });
        setCargando(false);
      });
    return () => controlador.abort();
  }, []);

  // Crear, actualizar y eliminar siguen los mismos pasos: bloquear los botones,
  // hacer la petición, avisar del resultado y desbloquear pase lo que pase.
  async function ejecutar(accion, textoExito) {
    setOcupado(true);
    setMensaje(null);
    try {
      await accion();
      setMensaje({ tipo: 'exito', texto: textoExito });
    } catch (error) {
      setMensaje({ tipo: 'error', texto: `No se pudo completar: ${error.message}` });
    } finally {
      setOcupado(false);
    }
  }

  const ruta = simularError ? '/no-existe' : '/posts';

  function guardar(e) {
    e.preventDefault();
    if (datos.id) {
      ejecutar(async () => {
        const guardada = await pedir(`${ruta}/${datos.id}`, { metodo: 'PUT', datos });
        setPublicaciones((lista) => lista.map((p) => (p.id === guardada.id ? guardada : p)));
        setDatos(VACIO);
      }, 'Cambios guardados.');
    } else {
      ejecutar(async () => {
        const creada = await pedir(ruta, { metodo: 'POST', datos });
        // Una API real devuelve un id nuevo cada vez. Esta siempre responde 101 y
        // no guarda el registro: le ponemos un id propio y lo marcamos como local.
        setPublicaciones((lista) => [{ ...creada, id: Date.now(), local: true }, ...lista]);
        setDatos(VACIO);
      }, 'Publicación creada.');
    }
  }

  function eliminar(publicacion) {
    if (!window.confirm(`¿Eliminar "${publicacion.title}"?`)) return;
    ejecutar(async () => {
      await pedir(`${ruta}/${publicacion.id}`, { metodo: 'DELETE' });
      setPublicaciones((lista) => lista.filter((p) => p.id !== publicacion.id));
      // Si justo se estaba editando, vaciamos el formulario.
      setDatos((actual) => (actual.id === publicacion.id ? VACIO : actual));
    }, 'Publicación eliminada.');
  }

  const cambiar = (e) => setDatos({ ...datos, [e.target.name]: e.target.value });

  return (
    <>
      <form onSubmit={guardar} className="tarjeta">
        <h3>{datos.id ? 'Editar publicación' : 'Nueva publicación'}</h3>
        <div className="campos">
          <label>
            Título
            <input name="title" required value={datos.title} onChange={cambiar} />
          </label>
          <label>
            Texto
            <input name="body" required value={datos.body} onChange={cambiar} />
          </label>
        </div>
        <div className="fila">
          <button type="submit" disabled={ocupado}>
            {ocupado ? 'Enviando...' : 'Guardar'}
          </button>
          {datos.id && (
            <button
              type="button"
              className="secundario"
              disabled={ocupado}
              onClick={() => setDatos(VACIO)}
            >
              Cancelar
            </button>
          )}
          <label>
            <input
              type="checkbox"
              checked={simularError}
              onChange={(e) => setSimularError(e.target.checked)}
            />{' '}
            Simular un error
          </label>
        </div>
      </form>

      {/* role="status" hace que los lectores de pantalla lean el mensaje al aparecer. */}
      <div role="status">{mensaje && <p className={mensaje.tipo}>{mensaje.texto}</p>}</div>

      {cargando ? (
        <p>Cargando publicaciones...</p>
      ) : (
        <div className="tabla-contenedor">
          <table className="tabla">
            <caption>Publicaciones</caption>
            <thead>
              <tr>
                <th scope="col">Título</th>
                <th scope="col">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {publicaciones.map((publicacion) => (
                <tr key={publicacion.id}>
                  <td>{publicacion.title}</td>
                  <td className="acciones">
                    {publicacion.local ? (
                      <span className="insignia">Solo en esta página</span>
                    ) : (
                      <>
                        <button
                          type="button"
                          className="secundario"
                          disabled={ocupado}
                          aria-label={`Editar ${publicacion.title}`}
                          onClick={() => setDatos(publicacion)}
                        >
                          Editar
                        </button>
                        <button
                          type="button"
                          className="peligro"
                          disabled={ocupado}
                          aria-label={`Eliminar ${publicacion.title}`}
                          onClick={() => eliminar(publicacion)}
                        >
                          Eliminar
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
