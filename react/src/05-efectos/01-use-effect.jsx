// useEffect: sincronizar con el mundo exterior
// --------------------------------------------
// Un componente debe limitarse a calcular qué dibujar. Todo lo que toca algo
// FUERA de React (el <body> de la página, temporizadores, peticiones a un
// servidor, eventos de window...) va dentro de useEffect.
//
//     useEffect(() => {
//       // 1. código del efecto: se ejecuta DESPUÉS de dibujar
//       return () => {
//         // 2. limpieza (opcional): se ejecuta antes del siguiente efecto
//         //    y cuando el componente desaparece
//       };
//     }, [dependencias]); // 3. ¿cuándo se repite?
//
// El array de dependencias:
//   - [a, b]  → se ejecuta al montar y cada vez que cambie a o b
//   - []      → solo una vez, al montar
//   - (nada)  → después de CADA render (casi nunca es lo que quieres)
//
// En desarrollo, StrictMode monta, desmonta y vuelve a montar cada componente
// para comprobar que tu limpieza funciona: por eso ves algunos logs dos veces.
//
// Reto: muestra si hay conexión con navigator.onLine y los eventos "online" y
// "offline" de window. No olvides la limpieza.

import { useEffect, useState } from 'react';

function Reloj() {
  const [hora, setHora] = useState(() => new Date());

  useEffect(() => {
    console.log('Reloj: inicio el temporizador');
    const id = setInterval(() => setHora(new Date()), 1000);

    // Sin esta limpieza, el temporizador seguiría funcionando aunque el reloj
    // ya no estuviera en pantalla.
    return () => {
      console.log('Reloj: detengo el temporizador');
      clearInterval(id);
    };
  }, []); // [] → solo al montar

  return <p style={{ fontSize: '1.5rem' }}>{hora.toLocaleTimeString('es')}</p>;
}

export default function UseEffect() {
  const [tamano, setTamano] = useState(16);
  const [verReloj, setVerReloj] = useState(true);

  // Efecto con dependencia: se repite cada vez que cambia "tamano". El <body> no
  // lo dibuja React (está en index.html), por eso hace falta un efecto.
  useEffect(() => {
    document.body.style.fontSize = `${tamano}px`;
    return () => {
      document.body.style.fontSize = ''; // al salir, la página vuelve a la normalidad
    };
  }, [tamano]);

  return (
    <>
      <h3>Tamaño de letra de la página</h3>
      <div className="fila">
        <button type="button" onClick={() => setTamano(tamano - 2)}>
          Más pequeña
        </button>
        <span>{tamano} px</span>
        <button type="button" onClick={() => setTamano(tamano + 2)}>
          Más grande
        </button>
      </div>
      <p className="concepto">Cambia toda la página, no solo este ejemplo.</p>

      <h3>Temporizador con limpieza</h3>
      <button type="button" className="secundario" onClick={() => setVerReloj(!verReloj)}>
        {verReloj ? 'Ocultar reloj' : 'Mostrar reloj'}
      </button>
      {verReloj && <Reloj />}
      <p className="concepto">Abre la consola (F12) y oculta/muestra el reloj.</p>
    </>
  );
}
