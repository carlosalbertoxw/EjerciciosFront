// Inputs controlados
// ------------------
// Un input es CONTROLADO cuando su valor viene del estado de React:
//     <input value={nombre} onChange={(e) => setNombre(e.target.value)} />
// El estado es la "fuente de la verdad": lo que ves en el input es siempre
// lo que hay en el estado, así que puedes leerlo, validarlo o cambiarlo.
//
// Cada tipo de control usa una propiedad distinta:
//   - text, textarea, select → value      (se lee en e.target.value)
//   - checkbox               → checked    (se lee en e.target.checked)
//   - radio                  → checked={valor === 'opción'}
//
// Con muchos campos, conviene un solo objeto de estado y una sola función
// que use el atributo "name" de cada input para saber qué campo cambió.
//
// Reto: agrega un campo "edad" de tipo number y un botón que vacíe el formulario.

import { useState } from 'react';

export default function InputsControlados() {
  const [datos, setDatos] = useState({
    nombre: '',
    comentario: '',
    pais: 'mx',
    nivel: 'principiante',
    noticias: false,
  });

  function cambiar(e) {
    const { name, type, value, checked } = e.target;
    setDatos({ ...datos, [name]: type === 'checkbox' ? checked : value });
  }

  return (
    <>
      <label>
        Nombre <input name="nombre" value={datos.nombre} onChange={cambiar} />
      </label>

      <label>
        Comentario
        <textarea
          name="comentario"
          rows="2"
          value={datos.comentario}
          onChange={cambiar}
          style={{ display: 'block', width: '100%' }}
        />
      </label>

      <label>
        País{' '}
        <select name="pais" value={datos.pais} onChange={cambiar}>
          <option value="mx">México</option>
          <option value="es">España</option>
          <option value="ar">Argentina</option>
          <option value="co">Colombia</option>
        </select>
      </label>

      <fieldset>
        <legend>Nivel</legend>
        {['principiante', 'intermedio', 'avanzado'].map((nivel) => (
          <label key={nivel} style={{ display: 'inline-block', marginRight: '1rem' }}>
            <input
              type="radio"
              name="nivel"
              value={nivel}
              checked={datos.nivel === nivel}
              onChange={cambiar}
            />{' '}
            {nivel}
          </label>
        ))}
      </fieldset>

      <label>
        <input type="checkbox" name="noticias" checked={datos.noticias} onChange={cambiar} /> Quiero
        recibir noticias
      </label>

      <p>El estado en este momento:</p>
      <pre>{JSON.stringify(datos, null, 2)}</pre>
    </>
  );
}
