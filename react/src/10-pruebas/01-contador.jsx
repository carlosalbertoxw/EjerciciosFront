// Pruebas automáticas de componentes
// ----------------------------------
// Una prueba es código que usa tu componente como lo haría una persona
// (busca un botón, hace clic, lee el texto) y comprueba el resultado. Así
// sabes que sigue funcionando después de cada cambio, sin probar a mano.
//
// Herramientas (ya instaladas en este proyecto):
//   - Vitest: ejecuta las pruebas.                    npm test
//   - Testing Library: dibuja el componente y lo busca como un usuario
//     (por su texto o su rol: "botón", "título"...).
//
// Este es el componente que se prueba. Las pruebas están al lado, en
// src/10-pruebas/01-contador.test.jsx. Ábrelo y ejecuta: npm test
// Prueba a romper el componente (por ejemplo, que sume 2) y vuelve a ejecutarlas.

import { useState } from 'react';

export default function Contador({ inicial = 0 }) {
  const [valor, setValor] = useState(inicial);

  return (
    <div className="fila">
      <button type="button" onClick={() => setValor(valor - 1)} disabled={valor === 0}>
        Restar
      </button>
      <output aria-label="valor">{valor}</output>
      <button type="button" onClick={() => setValor(valor + 1)}>
        Sumar
      </button>
    </div>
  );
}
