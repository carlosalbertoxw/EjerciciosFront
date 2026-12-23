// Validación de formularios
// -------------------------
// Idea: una función validar(datos) recibe los valores y devuelve un objeto con
// los errores. Como se recalcula en cada render, los errores siempre están al día.
//
// Para no regañar al usuario antes de tiempo, solo mostramos el error de un
// campo cuando ya lo "tocó" (salió de él: evento onBlur) o intentó enviar.
//
// Importante: validar en el navegador mejora la experiencia, pero el servidor
// SIEMPRE debe volver a validar: cualquiera puede saltarse el JavaScript.
//
// Reto: agrega un campo "nombre" obligatorio, de 3 letras o más, con su error.

import { useState } from 'react';

function validar({ correo, clave, repetir }) {
  const errores = {};
  if (!correo) errores.correo = 'El correo es obligatorio.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) errores.correo = 'El correo no es válido.';

  if (clave.length < 8) errores.clave = 'Mínimo 8 caracteres.';
  else if (!/\d/.test(clave)) errores.clave = 'Debe incluir al menos un número.';

  if (repetir !== clave) errores.repetir = 'Las contraseñas no coinciden.';
  return errores;
}

// Componente para no repetir tres veces etiqueta + input + error.
// Ojo: se define FUERA del formulario. Si lo definieras dentro, React lo vería
// como un componente nuevo en cada render y el input perdería el foco.
function Campo({ etiqueta, error, ...propsDelInput }) {
  return (
    <label>
      {etiqueta}
      <input {...propsDelInput} aria-invalid={Boolean(error)} style={{ display: 'block' }} />
      {error && <span className="error">{error}</span>}
    </label>
  );
}

export default function Validacion() {
  const [datos, setDatos] = useState({ correo: '', clave: '', repetir: '' });
  const [tocados, setTocados] = useState({});
  const [enviado, setEnviado] = useState(false);

  const errores = validar(datos);
  const esValido = Object.keys(errores).length === 0;

  function cambiar(e) {
    setDatos({ ...datos, [e.target.name]: e.target.value });
    setEnviado(false);
  }

  function tocar(e) {
    setTocados({ ...tocados, [e.target.name]: true });
  }

  function enviar(e) {
    e.preventDefault();
    // Al intentar enviar marcamos todos como tocados para mostrar cada error.
    setTocados({ correo: true, clave: true, repetir: true });
    if (esValido) setEnviado(true);
  }

  // Devuelve el error solo si el campo ya fue tocado.
  const errorDe = (nombre) => (tocados[nombre] ? errores[nombre] : undefined);

  return (
    <form onSubmit={enviar} noValidate>
      <Campo
        etiqueta="Correo"
        type="email"
        name="correo"
        value={datos.correo}
        onChange={cambiar}
        onBlur={tocar}
        error={errorDe('correo')}
      />
      <Campo
        etiqueta="Contraseña"
        type="password"
        name="clave"
        value={datos.clave}
        onChange={cambiar}
        onBlur={tocar}
        error={errorDe('clave')}
      />
      <Campo
        etiqueta="Repite la contraseña"
        type="password"
        name="repetir"
        value={datos.repetir}
        onChange={cambiar}
        onBlur={tocar}
        error={errorDe('repetir')}
      />

      <button type="submit">Crear cuenta</button>
      {enviado && <p className="exito">¡Cuenta creada para {datos.correo}!</p>}
    </form>
  );
}
