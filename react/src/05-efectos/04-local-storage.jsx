// Guardar datos en el navegador (localStorage)
// --------------------------------------------
// El estado de React se pierde al recargar la página. localStorage guarda
// texto en el navegador y sobrevive a recargas y cierres.
//
// Patrón:
// 1. Valor inicial perezoso: se pasa una FUNCIÓN a useState para leer
//    localStorage solo la primera vez (no en cada render).
// 2. Un efecto guarda el valor cada vez que cambia.
// 3. localStorage solo guarda texto: los objetos se convierten con
//    JSON.stringify al guardar y JSON.parse al leer.
//
// Recarga la página (F5) después de escribir para comprobarlo.
//
// Reto: guarda también un color de fondo elegido con <input type="color">.

import { useEffect, useState } from 'react';

const CLAVE_NOTA = 'react-ejercicios:nota';
const CLAVE_PREFERENCIAS = 'react-ejercicios:preferencias';

function leerPreferencias() {
  try {
    return JSON.parse(localStorage.getItem(CLAVE_PREFERENCIAS)) ?? { grande: false };
  } catch {
    return { grande: false }; // si el texto guardado no es JSON válido
  }
}

export default function LocalStorage() {
  const [nota, setNota] = useState(() => localStorage.getItem(CLAVE_NOTA) ?? '');
  const [preferencias, setPreferencias] = useState(leerPreferencias);

  useEffect(() => {
    localStorage.setItem(CLAVE_NOTA, nota);
  }, [nota]);

  useEffect(() => {
    localStorage.setItem(CLAVE_PREFERENCIAS, JSON.stringify(preferencias));
  }, [preferencias]);

  function borrarTodo() {
    setNota('');
    setPreferencias({ grande: false });
  }

  return (
    <>
      <label>
        Tu nota (se guarda sola):
        <textarea
          rows="4"
          value={nota}
          onChange={(e) => setNota(e.target.value)}
          style={{
            display: 'block',
            width: '100%',
            fontSize: preferencias.grande ? '1.3rem' : '1rem',
          }}
        />
      </label>

      <label>
        <input
          type="checkbox"
          checked={preferencias.grande}
          onChange={(e) => setPreferencias({ ...preferencias, grande: e.target.checked })}
        />{' '}
        Letra grande (se guarda como JSON)
      </label>

      <button type="button" className="peligro" onClick={borrarTodo}>
        Borrar todo
      </button>
    </>
  );
}
