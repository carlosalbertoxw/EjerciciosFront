// Proyecto: lista de tareas
// -------------------------
// Une casi todo lo visto hasta ahora:
//   - Componentes y props (FormularioTarea, ItemTarea, Filtros)
//   - Estado con arrays sin mutarlos (map, filter, spread)
//   - Formulario controlado
//   - Listas con key y renderizado condicional
//   - Un hook personalizado que guarda en localStorage
//   - Datos derivados (pendientes, tareas visibles) calculados en cada render
//
// Ideas para seguir practicando: editar una tarea con doble clic, añadir fecha
// límite, o arrastrar para reordenar.

import { useEffect, useState } from 'react';

function useEstadoGuardado(clave, valorInicial) {
  const [valor, setValor] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(clave)) ?? valorInicial;
    } catch {
      return valorInicial;
    }
  });

  useEffect(() => {
    localStorage.setItem(clave, JSON.stringify(valor));
  }, [clave, valor]);

  return [valor, setValor];
}

function FormularioTarea({ alAgregar }) {
  const [texto, setTexto] = useState('');

  function enviar(e) {
    e.preventDefault();
    if (texto.trim() === '') return;
    alAgregar(texto.trim());
    setTexto('');
  }

  return (
    <form onSubmit={enviar} className="fila">
      <input
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        placeholder="¿Qué tienes que hacer?"
        aria-label="Tarea nueva"
        style={{ flex: 1 }}
      />
      <button type="submit">Agregar</button>
    </form>
  );
}

function ItemTarea({ tarea, alAlternar, alBorrar }) {
  return (
    <li className="fila" style={{ padding: '0.25rem 0' }}>
      <label style={{ flex: 1, margin: 0 }}>
        <input type="checkbox" checked={tarea.hecha} onChange={() => alAlternar(tarea.id)} />{' '}
        <span style={{ textDecoration: tarea.hecha ? 'line-through' : 'none' }}>{tarea.texto}</span>
      </label>
      <button
        type="button"
        className="peligro"
        aria-label={`Borrar ${tarea.texto}`}
        onClick={() => alBorrar(tarea.id)}
      >
        ✕
      </button>
    </li>
  );
}

const FILTROS = {
  todas: () => true,
  pendientes: (tarea) => !tarea.hecha,
  hechas: (tarea) => tarea.hecha,
};

function Filtros({ actual, alCambiar }) {
  return (
    <div className="fila">
      {Object.keys(FILTROS).map((nombre) => (
        <button
          key={nombre}
          type="button"
          className={nombre === actual ? '' : 'secundario'}
          onClick={() => alCambiar(nombre)}
        >
          {nombre}
        </button>
      ))}
    </div>
  );
}

export default function ListaTareas() {
  const [tareas, setTareas] = useEstadoGuardado('react-ejercicios:tareas', [
    { id: 1, texto: 'Aprender componentes', hecha: true },
    { id: 2, texto: 'Aprender useState', hecha: false },
  ]);
  const [filtro, setFiltro] = useState('todas');

  const agregar = (texto) => setTareas([...tareas, { id: Date.now(), texto, hecha: false }]);
  const alternar = (id) =>
    setTareas(tareas.map((t) => (t.id === id ? { ...t, hecha: !t.hecha } : t)));
  const borrar = (id) => setTareas(tareas.filter((t) => t.id !== id));
  const limpiarHechas = () => setTareas(tareas.filter((t) => !t.hecha));

  const visibles = tareas.filter(FILTROS[filtro]);
  const pendientes = tareas.filter((t) => !t.hecha).length;

  return (
    <>
      <FormularioTarea alAgregar={agregar} />
      <Filtros actual={filtro} alCambiar={setFiltro} />

      {visibles.length === 0 ? (
        <p className="concepto">No hay tareas en esta vista.</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {visibles.map((tarea) => (
            <ItemTarea key={tarea.id} tarea={tarea} alAlternar={alternar} alBorrar={borrar} />
          ))}
        </ul>
      )}

      <div className="fila">
        <span style={{ flex: 1 }}>
          {pendientes === 1 ? 'Queda 1 tarea' : `Quedan ${pendientes} tareas`}
        </span>
        <button type="button" className="secundario" onClick={limpiarHechas}>
          Borrar hechas
        </button>
      </div>
    </>
  );
}
