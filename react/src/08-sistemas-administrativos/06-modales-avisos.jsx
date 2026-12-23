// Ventanas modales y avisos
// -------------------------
// Una ventana MODAL se abre encima de la página y bloquea lo de atrás hasta que
// se cierra. Se usa para formularios cortos y para confirmar acciones delicadas.
//
// El navegador ya trae una: la etiqueta <dialog>. Al abrirla con showModal():
//   - oscurece el fondo (en CSS se cambia con ::backdrop),
//   - mantiene el foco del teclado dentro de la ventana,
//   - se cierra con la tecla Esc y devuelve el foco al botón que la abrió.
//
// showModal() y close() son funciones del elemento del DOM, no atributos. Por eso
// hacen falta una referencia (useRef) y un efecto que las llame cuando cambie
// la prop "abierto".
//
// Un AVISO (o "toast") es un mensaje breve que confirma lo que pasó y desaparece
// solo. Su lógica está en use-avisos.js, un hook personalizado (sección 06).
//
// Modal y Avisos se exportan porque el proyecto CRUD (sección 09) los reutiliza.
//
// Reto: agrega un botón "Renombrar" que abra una ventana con el nombre actual.

import { useEffect, useId, useRef, useState } from 'react';
import { useAvisos } from './use-avisos.js';

export function Modal({ abierto, titulo, alCerrar, children }) {
  const dialogo = useRef(null);
  const idTitulo = useId(); // un id único para unir la ventana con su título

  useEffect(() => {
    if (abierto && !dialogo.current.open) dialogo.current.showModal();
    if (!abierto && dialogo.current.open) dialogo.current.close();
  }, [abierto]);

  return (
    // onClose también se ejecuta con la tecla Esc: así el estado siempre se entera.
    <dialog ref={dialogo} className="modal" aria-labelledby={idTitulo} onClose={alCerrar}>
      <h3 id={idTitulo}>{titulo}</h3>
      {/* El contenido solo existe mientras está abierta: un formulario empieza
          limpio cada vez. */}
      {abierto && children}
    </dialog>
  );
}

export function Avisos({ avisos, alCerrar }) {
  return (
    <div className="avisos" role="status">
      {avisos.map((aviso) => (
        <div key={aviso.id} className={`aviso ${aviso.tipo}`}>
          {aviso.texto}
          <button type="button" aria-label="Cerrar aviso" onClick={() => alCerrar(aviso.id)}>
            ✕
          </button>
        </div>
      ))}
    </div>
  );
}

export default function ModalesAvisos() {
  const [categorias, setCategorias] = useState(['Papelería', 'Limpieza', 'Cómputo']);
  const [creando, setCreando] = useState(false);
  const [porEliminar, setPorEliminar] = useState(null);
  const { avisos, avisar, cerrarAviso } = useAvisos();

  function crear(e) {
    e.preventDefault();
    const nombre = new FormData(e.target).get('nombre').trim();
    if (nombre === '') return;
    if (categorias.includes(nombre)) {
      avisar(`"${nombre}" ya existe.`, 'fallo');
    } else {
      setCategorias([...categorias, nombre]);
      avisar(`Categoría "${nombre}" creada.`);
    }
    setCreando(false);
  }

  function eliminar() {
    setCategorias(categorias.filter((c) => c !== porEliminar));
    avisar(`Categoría "${porEliminar}" eliminada.`);
    setPorEliminar(null);
  }

  return (
    <>
      <button type="button" onClick={() => setCreando(true)}>
        Nueva categoría
      </button>

      <div className="tabla-contenedor">
        <table className="tabla">
          <caption>Categorías</caption>
          <thead>
            <tr>
              <th scope="col">Nombre</th>
              <th scope="col">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {categorias.map((categoria) => (
              <tr key={categoria}>
                <td>{categoria}</td>
                <td className="acciones">
                  <button
                    type="button"
                    className="peligro"
                    aria-label={`Eliminar ${categoria}`}
                    onClick={() => setPorEliminar(categoria)}
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal abierto={creando} titulo="Nueva categoría" alCerrar={() => setCreando(false)}>
        <form onSubmit={crear}>
          <label>
            Nombre <input name="nombre" required />
          </label>
          <div className="fila">
            <button type="submit">Crear</button>
            <button type="button" className="secundario" onClick={() => setCreando(false)}>
              Cancelar
            </button>
          </div>
        </form>
      </Modal>

      {/* Confirmar: di QUÉ se va a eliminar y usa verbos claros en los botones
          ("Sí, eliminar" se entiende mejor que "Aceptar"). */}
      <Modal
        abierto={porEliminar !== null}
        titulo="Eliminar categoría"
        alCerrar={() => setPorEliminar(null)}
      >
        <p>
          ¿Seguro que quieres eliminar <strong>{porEliminar}</strong>? No se puede deshacer.
        </p>
        <div className="fila">
          <button type="button" className="secundario" onClick={() => setPorEliminar(null)}>
            Cancelar
          </button>
          <button type="button" className="peligro" onClick={eliminar}>
            Sí, eliminar
          </button>
        </div>
      </Modal>

      <Avisos avisos={avisos} alCerrar={cerrarAviso} />
    </>
  );
}
