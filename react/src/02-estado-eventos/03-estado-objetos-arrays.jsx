// Estado con objetos y arrays
// ---------------------------
// Regla de oro: el estado NO se modifica directamente, se REEMPLAZA por una copia
// nueva (inmutabilidad). Si cambias el objeto original, React no ve el cambio.
//
//     persona.edad = 30;                  ✘ modifica el original
//     setPersona({ ...persona, edad: 30 }) ✔ copia con un dato cambiado
//
// Para arrays se usan métodos que devuelven un array NUEVO:
//   - Agregar:   [...lista, nuevo]
//   - Quitar:    lista.filter((x) => x.id !== id)
//   - Modificar: lista.map((x) => (x.id === id ? { ...x, cambio } : x))
// Evita push, splice o sort sobre el estado: modifican el original.
//
// Reto: agrega un botón "−1" que quite la fruta de la lista al llegar a 0.

import { useState } from 'react';

export default function EstadoObjetosArrays() {
  const [persona, setPersona] = useState({ nombre: 'Ana', edad: 28 });
  const [frutas, setFrutas] = useState([
    { id: 1, nombre: 'Manzana', cantidad: 1 },
    { id: 2, nombre: 'Pera', cantidad: 3 },
  ]);
  const [nueva, setNueva] = useState('');

  function cumplirAnios() {
    setPersona({ ...persona, edad: persona.edad + 1 });
  }

  function agregar() {
    if (nueva.trim() === '') return;
    setFrutas([...frutas, { id: Date.now(), nombre: nueva.trim(), cantidad: 1 }]);
    setNueva('');
  }

  function quitar(id) {
    setFrutas(frutas.filter((fruta) => fruta.id !== id));
  }

  function sumarUna(id) {
    setFrutas(
      frutas.map((fruta) => (fruta.id === id ? { ...fruta, cantidad: fruta.cantidad + 1 } : fruta)),
    );
  }

  return (
    <>
      <h3>Objeto</h3>
      <p>
        {persona.nombre} tiene {persona.edad} años.{' '}
        <button type="button" onClick={cumplirAnios}>
          Cumplir años
        </button>
      </p>

      <h3>Array</h3>
      <div className="fila">
        <input
          value={nueva}
          onChange={(e) => setNueva(e.target.value)}
          placeholder="Fruta"
          aria-label="Fruta nueva"
        />
        <button type="button" onClick={agregar}>
          Agregar
        </button>
      </div>
      <ul>
        {frutas.map((fruta) => (
          <li key={fruta.id}>
            {fruta.nombre} × {fruta.cantidad}{' '}
            <button type="button" className="secundario" onClick={() => sumarUna(fruta.id)}>
              +1
            </button>{' '}
            <button type="button" className="peligro" onClick={() => quitar(fruta.id)}>
              Quitar
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}
