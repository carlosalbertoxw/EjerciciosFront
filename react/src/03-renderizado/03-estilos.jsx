// Estilos
// -------
// Tres formas habituales de dar estilo en React:
//
// 1. CSS global (src/index.css): se importa una vez en main.jsx y afecta a toda
//    la app. Cómodo, pero los nombres de clase pueden chocar entre sí.
//
// 2. CSS Modules (archivo .module.css): las clases solo existen para el
//    componente que importa el archivo. Vite les cambia el nombre por uno único
//    (por ejemplo "boton_x7f2a"), así que nunca chocan con otras.
//        import estilos from './03-estilos.module.css';
//        <div className={estilos.tarjeta}>
//
// 3. Estilos en línea (style={{ ... }}): útiles para valores que se calculan
//    en el momento, como un ancho en porcentaje.
//
// Las clases también pueden ser dinámicas: se construye el texto de className
// según el estado.
//
// Reto: haz que la barra se vea azul solo cuando el progreso llegue a 100 %.

import { useState } from 'react';
import estilos from './03-estilos.module.css';

export default function Estilos() {
  const [activo, setActivo] = useState(false);
  const [progreso, setProgreso] = useState(40);

  // Clase dinámica: siempre "tarjeta" y además "activa" si activo es true.
  const clases = `${estilos.tarjeta} ${activo ? estilos.activa : ''}`;

  return (
    <>
      <div className={clases}>
        <p>
          Esta tarjeta usa CSS Modules. Su clase real es: <code>{estilos.tarjeta}</code>
        </p>
        <button type="button" onClick={() => setActivo(!activo)}>
          {activo ? 'Desactivar' : 'Activar'}
        </button>
      </div>

      <label>
        Progreso: {progreso} %
        <input
          type="range"
          min="0"
          max="100"
          value={progreso}
          onChange={(e) => setProgreso(Number(e.target.value))}
          style={{ display: 'block', width: '100%' }}
        />
      </label>
      <div className={estilos.barra}>
        {/* Estilo en línea: el ancho depende del estado */}
        <div
          className={estilos.relleno}
          style={{ width: `${progreso}%`, background: progreso < 50 ? '#f59e0b' : '#16a34a' }}
        />
      </div>
    </>
  );
}
