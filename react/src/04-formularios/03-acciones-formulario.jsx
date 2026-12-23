// Acciones de formulario (React 19)
// ---------------------------------
// Desde React 19 un <form> puede recibir una función en "action". React:
//   - evita la recarga de la página (no hace falta preventDefault),
//   - te pasa los valores en un objeto FormData (se leen por el atributo name),
//   - y al terminar limpia los campos.
//
// useActionState guarda el resultado de la acción y te dice si está en curso:
//     const [estado, accion, pendiente] = useActionState(funcion, estadoInicial);
//
// Aquí los inputs NO son controlados (no tienen value + onChange): el
// navegador guarda su valor y lo leemos al enviar. Es más simple cuando solo
// necesitas los datos al final. Para conservar lo escrito tras un error,
// devolvemos los valores y los usamos como defaultValue.
//
// Reto: agrega un <select> "frecuencia" (diaria o semanal) y úsalo en el mensaje.

import { useActionState } from 'react';

// Simula una petición a un servidor que tarda un segundo.
function esperar(ms) {
  return new Promise((resolver) => setTimeout(resolver, ms));
}

async function suscribirse(estadoAnterior, formData) {
  const nombre = formData.get('nombre').trim();
  const correo = formData.get('correo').trim();

  await esperar(1000);

  if (!nombre || !correo.includes('@')) {
    return { error: 'Revisa el nombre y el correo.', valores: { nombre, correo } };
  }
  return { mensaje: `¡Gracias, ${nombre}! Te escribiremos a ${correo}.`, valores: {} };
}

export default function AccionesFormulario() {
  const [estado, accion, pendiente] = useActionState(suscribirse, { valores: {} });

  return (
    <form action={accion}>
      <label>
        Nombre <input name="nombre" defaultValue={estado.valores.nombre} />
      </label>
      <label>
        Correo <input name="correo" defaultValue={estado.valores.correo} />
      </label>

      <button type="submit" disabled={pendiente}>
        {pendiente ? 'Enviando...' : 'Suscribirme'}
      </button>

      {estado.error && <p className="error">{estado.error}</p>}
      {estado.mensaje && <p className="exito">{estado.mensaje}</p>}
    </form>
  );
}
