// Hook para mostrar avisos que desaparecen solos (lección 06 y proyecto CRUD).
//
//     const { avisos, avisar, cerrarAviso } = useAvisos();
//     avisar('Cliente guardado.');
//     avisar('No se pudo guardar.', 'fallo');
import { useState } from 'react';

const DURACION = 4000; // milisegundos
let ultimoId = 0; // cada aviso necesita un id distinto para su key

export function useAvisos() {
  const [avisos, setAvisos] = useState([]);

  const cerrarAviso = (id) => setAvisos((lista) => lista.filter((aviso) => aviso.id !== id));

  function avisar(texto, tipo = 'exito') {
    const id = ++ultimoId;
    setAvisos((lista) => [...lista, { id, texto, tipo }]);
    setTimeout(() => cerrarAviso(id), DURACION);
  }

  return { avisos, avisar, cerrarAviso };
}
