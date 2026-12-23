// Renderizado condicional
// -----------------------
// Mostrar una cosa u otra según el estado. Como JSX es JavaScript, se usan
// las herramientas de siempre:
//   - if / return anticipado:  if (!usuario) return <p>Inicia sesión</p>;
//   - Operador ternario:       {conectado ? <Salir /> : <Entrar />}
//   - Operador &&:             {hayAvisos && <p>Tienes avisos</p>}
//   - Devolver null:           el componente no dibuja nada.
//
// Cuidado con &&: si la condición es el número 0, React dibuja un "0".
//     {mensajes.length && <p>...</p>}      ✘ muestra 0 cuando no hay mensajes
//     {mensajes.length > 0 && <p>...</p>}  ✔
//
// Reto: cuando haya más de 5 mensajes, muestra además "Bandeja llena".

import { useState } from 'react';

function Bienvenida({ usuario }) {
  // if con return anticipado
  if (!usuario) {
    return <p>No has iniciado sesión.</p>;
  }
  return <p>Bienvenido de nuevo, {usuario}.</p>;
}

function Aviso({ visible }) {
  if (!visible) return null; // no dibuja nada
  return <p className="exito">Este aviso solo aparece si está activado.</p>;
}

function textoNivel(puntos) {
  if (puntos >= 10) return 'Experto';
  if (puntos >= 5) return 'Intermedio';
  return 'Principiante';
}

export default function Condicional() {
  const [usuario, setUsuario] = useState(null);
  const [aviso, setAviso] = useState(false);
  const [mensajes, setMensajes] = useState(0);
  const [puntos, setPuntos] = useState(0);

  return (
    <>
      <Bienvenida usuario={usuario} />
      {/* Ternario: elige entre dos botones */}
      {usuario ? (
        <button type="button" className="secundario" onClick={() => setUsuario(null)}>
          Cerrar sesión
        </button>
      ) : (
        <button type="button" onClick={() => setUsuario('Ana')}>
          Iniciar sesión como Ana
        </button>
      )}

      <label>
        <input type="checkbox" checked={aviso} onChange={(e) => setAviso(e.target.checked)} />{' '}
        Mostrar aviso
      </label>
      <Aviso visible={aviso} />

      <div className="fila">
        <button type="button" onClick={() => setMensajes(mensajes + 1)}>
          Recibir mensaje
        </button>
        <button type="button" className="secundario" onClick={() => setMensajes(0)}>
          Leer todos
        </button>
      </div>
      {mensajes > 0 && <p>Tienes {mensajes} mensajes sin leer.</p>}

      <p>
        Puntos: {puntos} → nivel <strong>{textoNivel(puntos)}</strong>{' '}
        <button type="button" onClick={() => setPuntos(puntos + 1)}>
          +1 punto
        </button>
      </p>
    </>
  );
}
