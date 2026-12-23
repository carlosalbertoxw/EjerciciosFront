// useState: datos que cambian
// ---------------------------
// Una variable normal NO sirve para guardar datos que cambian: al modificarla,
// React no se entera y no vuelve a dibujar el componente.
//
// El ESTADO sí: cuando cambia, React vuelve a ejecutar la función del
// componente y actualiza la pantalla.
//
//     const [contador, setContador] = useState(0);
//            ^ valor    ^ función para cambiarlo  ^ valor inicial
//
// - Los "hooks" como useState se llaman siempre arriba del componente,
//   nunca dentro de if, bucles o funciones internas.
// - Si el nuevo valor depende del anterior, pasa una función:
//       setContador((anterior) => anterior + 1);
//
// Reto: impide que el contador baje de 0 y agrega un botón "−3".

import { useState } from 'react';

export default function UseState() {
  const [contador, setContador] = useState(0);
  const [nombre, setNombre] = useState('');

  function sumarTres() {
    // Con la forma de función, cada llamada recibe el valor ya actualizado.
    // Si escribieras setContador(contador + 1) tres veces, solo sumaría 1.
    setContador((anterior) => anterior + 1);
    setContador((anterior) => anterior + 1);
    setContador((anterior) => anterior + 1);
  }

  return (
    <>
      <h3>Contador: {contador}</h3>
      <div className="fila">
        <button type="button" onClick={() => setContador(contador - 1)}>
          −1
        </button>
        <button type="button" onClick={() => setContador(contador + 1)}>
          +1
        </button>
        <button type="button" onClick={sumarTres}>
          +3
        </button>
        <button type="button" className="secundario" onClick={() => setContador(0)}>
          Reiniciar
        </button>
      </div>

      <label>
        ¿Cómo te llamas? <input value={nombre} onChange={(e) => setNombre(e.target.value)} />
      </label>
      <p>{nombre ? `Hola, ${nombre}` : 'Escribe tu nombre arriba.'}</p>
    </>
  );
}
