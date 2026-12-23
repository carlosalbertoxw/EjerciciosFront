// Context: compartir datos sin pasar props por todos los niveles
// --------------------------------------------------------------
// Si un dato lo necesitan muchos componentes muy separados (el tema de colores,
// el usuario que inició sesión, el idioma...), pasarlo prop a prop por cada
// nivel es pesado. Eso se llama "prop drilling".
//
// Context lo resuelve en tres pasos:
// 1. Crear el contexto:     const TemaContexto = createContext(valorPorDefecto);
// 2. Proveer un valor:      <TemaContexto value={...}> ...hijos... </TemaContexto>
// 3. Leerlo donde haga falta, a cualquier profundidad:
//                           const tema = useContext(TemaContexto);
//
// Cuando el valor cambia, React vuelve a dibujar todos los que lo leen.
// No abuses: para pasar datos a un hijo directo, las props siguen siendo
// lo más claro.
//
// Reto: agrega un tercer tema, "sepia", y haz que el botón pase por los tres.

import { createContext, useContext, useState } from 'react';

const TemaContexto = createContext(null);

const COLORES = {
  claro: { fondo: '#ffffff', texto: '#222222', borde: '#e5e7eb' },
  oscuro: { fondo: '#1e293b', texto: '#f1f5f9', borde: '#475569' },
};

// Este componente está a varios niveles de profundidad y lee el contexto
// directamente: nadie le pasó el tema por props.
function BotonTema() {
  const { tema, alternarTema } = useContext(TemaContexto);
  return (
    <button type="button" onClick={alternarTema}>
      Cambiar a tema {tema === 'claro' ? 'oscuro' : 'claro'}
    </button>
  );
}

function Tarjeta({ children }) {
  const { tema } = useContext(TemaContexto);
  const colores = COLORES[tema];
  return (
    <div
      className="tarjeta"
      style={{ background: colores.fondo, color: colores.texto, borderColor: colores.borde }}
    >
      {children}
    </div>
  );
}

// Componentes intermedios: NO reciben ni pasan el tema.
function BarraHerramientas() {
  return (
    <div className="fila">
      <BotonTema />
    </div>
  );
}

function Contenido() {
  return (
    <>
      <Tarjeta>Primera tarjeta</Tarjeta>
      <Tarjeta>
        <BarraHerramientas />
      </Tarjeta>
    </>
  );
}

export default function Context() {
  const [tema, setTema] = useState('claro');
  const alternarTema = () => setTema(tema === 'claro' ? 'oscuro' : 'claro');

  return (
    // Todo lo que esté dentro puede leer { tema, alternarTema }.
    <TemaContexto value={{ tema, alternarTema }}>
      <p>
        Tema actual: <strong>{tema}</strong>
      </p>
      <Contenido />
    </TemaContexto>
  );
}
