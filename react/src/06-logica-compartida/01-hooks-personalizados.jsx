// Hooks personalizados
// --------------------
// Cuando la MISMA lógica con estado o efectos se repite en varios componentes,
// se saca a una función propia cuyo nombre empieza por "use": un hook
// personalizado. Dentro puede usar useState, useEffect y otros hooks.
//
// Cada componente que llama al hook tiene SU PROPIA copia del estado: el hook
// comparte la lógica, no los datos. (Para compartir datos mira la lección
// siguiente: Context.)
//
// En un proyecto real cada hook iría en su archivo, por ejemplo
// src/hooks/useContador.js, para importarlo desde cualquier componente.
//
// Reto: crea useEstadoGuardado(clave, inicial), que guarde en localStorage. Hay
// una solución en el proyecto "Lista de tareas".

import { useEffect, useState } from 'react';

// Hook 1: lógica de un contador con mínimo y máximo.
function useContador(inicial = 0, { min = -Infinity, max = Infinity } = {}) {
  const [valor, setValor] = useState(inicial);
  const sumar = () => setValor((v) => Math.min(v + 1, max));
  const restar = () => setValor((v) => Math.max(v - 1, min));
  const reiniciar = () => setValor(inicial);
  return { valor, sumar, restar, reiniciar };
}

// Hook 2: el ancho de la ventana, actualizado al redimensionar.
function useAnchoVentana() {
  const [ancho, setAncho] = useState(() => window.innerWidth);

  useEffect(() => {
    const alCambiar = () => setAncho(window.innerWidth);
    window.addEventListener('resize', alCambiar);
    return () => window.removeEventListener('resize', alCambiar);
  }, []);

  return ancho;
}

function SelectorCantidad({ producto }) {
  // Cada SelectorCantidad tiene su propio contador independiente.
  const { valor, sumar, restar, reiniciar } = useContador(1, { min: 1, max: 5 });
  return (
    <div className="tarjeta fila">
      <strong style={{ flex: 1 }}>{producto}</strong>
      <button
        type="button"
        className="secundario"
        aria-label={`Quitar ${producto}`}
        onClick={restar}
      >
        −
      </button>
      <span>{valor}</span>
      <button
        type="button"
        className="secundario"
        aria-label={`Agregar ${producto}`}
        onClick={sumar}
      >
        +
      </button>
      <button
        type="button"
        className="secundario"
        aria-label={`Reiniciar ${producto}`}
        onClick={reiniciar}
      >
        ↺
      </button>
    </div>
  );
}

export default function HooksPersonalizados() {
  const ancho = useAnchoVentana();

  return (
    <>
      <h3>useContador (de 1 a 5)</h3>
      <SelectorCantidad producto="Camiseta" />
      <SelectorCantidad producto="Gorra" />

      <h3>useAnchoVentana</h3>
      <p>
        La ventana mide <strong>{ancho}px</strong> de ancho:{' '}
        {ancho < 768 ? 'diseño de móvil' : 'diseño de escritorio'}. Cambia el tamaño de la ventana.
      </p>
    </>
  );
}
