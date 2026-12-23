// Comunicación entre componentes: "levantar el estado"
// ----------------------------------------------------
// Los datos en React viajan hacia ABAJO (del padre al hijo) por props.
// ¿Y si un hijo necesita avisar al padre? El padre le pasa una FUNCIÓN como
// prop, y el hijo la llama cuando ocurre algo.
//
// ¿Y si dos hermanos necesitan el mismo dato? Se guarda el estado en el padre
// común ("levantar el estado") y se reparte a los dos por props.
//
//   Votacion (tiene el estado)
//   ├── Opcion  ← recibe votos y la función alVotar
//   ├── Opcion
//   └── Resumen ← recibe el total
//
// Reto: agrega un botón que ponga los votos en 0 y muestra qué opción va ganando.

import { useState } from 'react';

function Opcion({ nombre, votos, alVotar }) {
  return (
    <div className="tarjeta fila">
      <strong style={{ flex: 1 }}>{nombre}</strong>
      <span>{votos} votos</span>
      {/* El hijo no cambia el estado: solo avisa al padre llamando a su función. */}
      <button type="button" onClick={alVotar}>
        Votar
      </button>
    </div>
  );
}

function Resumen({ total }) {
  return <p className="concepto">Total de votos: {total}</p>;
}

export default function ComunicacionComponentes() {
  const [votos, setVotos] = useState({ React: 0, Angular: 0, Vue: 0 });

  function votar(nombre) {
    setVotos({ ...votos, [nombre]: votos[nombre] + 1 });
  }

  const total = Object.values(votos).reduce((suma, n) => suma + n, 0);

  return (
    <>
      <h3>¿Qué quieres aprender primero?</h3>
      {Object.keys(votos).map((nombre) => (
        <Opcion key={nombre} nombre={nombre} votos={votos[nombre]} alVotar={() => votar(nombre)} />
      ))}
      <Resumen total={total} />
    </>
  );
}
