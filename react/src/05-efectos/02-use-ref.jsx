// useRef: referencias a elementos y valores que no se dibujan
// -----------------------------------------------------------
// useRef devuelve una "caja" { current: valor } que se conserva entre renders.
// Se usa para dos cosas:
//
// 1. Acceder a un elemento del DOM, por ejemplo para darle el foco:
//        const campo = useRef(null);
//        <input ref={campo} />
//        campo.current.focus();
//
// 2. Guardar un valor que NO debe redibujar la pantalla al cambiar, como el
//    id de un setInterval.
//
// Diferencia con useState: cambiar ref.current no provoca un nuevo render.
// Si el dato se muestra en pantalla, usa estado; si no, una ref.
//
// Reto: agrega un botón "Vuelta" que guarde los segundos actuales en una lista.

import { useEffect, useRef, useState } from 'react';

export default function UseRef() {
  const campo = useRef(null);

  const [segundos, setSegundos] = useState(0);
  const intervalo = useRef(null); // guarda el id del temporizador

  function iniciar() {
    if (intervalo.current) return; // ya está en marcha
    intervalo.current = setInterval(() => setSegundos((s) => s + 1), 1000);
  }

  function detener() {
    clearInterval(intervalo.current);
    intervalo.current = null;
  }

  function reiniciar() {
    detener();
    setSegundos(0);
  }

  // Si el componente desaparece con el cronómetro en marcha, lo detenemos.
  useEffect(() => detener, []);

  return (
    <>
      <h3>Foco en un input</h3>
      <div className="fila">
        <input ref={campo} placeholder="Aquí irá el foco" aria-label="Campo de ejemplo" />
        <button type="button" onClick={() => campo.current.focus()}>
          Dar foco
        </button>
      </div>

      <h3>Cronómetro</h3>
      <p style={{ fontSize: '1.5rem' }}>{segundos} s</p>
      <div className="fila">
        <button type="button" onClick={iniciar}>
          Iniciar
        </button>
        <button type="button" className="secundario" onClick={detener}>
          Pausar
        </button>
        <button type="button" className="secundario" onClick={reiniciar}>
          Reiniciar
        </button>
      </div>
    </>
  );
}
