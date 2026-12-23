// Optimizar: useMemo, memo y useCallback
// --------------------------------------
// Cada vez que el estado cambia, React vuelve a ejecutar el componente y a
// sus hijos. Casi siempre es rapidísimo y NO hace falta optimizar nada.
// Solo si notas lentitud, tienes estas herramientas:
//
// - useMemo(() => calculo, [deps]): recuerda el RESULTADO de un cálculo caro
//   y solo lo repite si cambian sus dependencias.
// - memo(Componente): el componente no se vuelve a dibujar si sus props
//   no cambiaron.
// - useCallback(fn, [deps]): recuerda una FUNCIÓN para que no sea "nueva"
//   en cada render (si no, memo vería una prop distinta cada vez).
//
// Nota: el React Compiler puede añadir estas optimizaciones automáticamente
// al compilar. Aun así conviene entenderlas porque las verás en mucho código.
//
// Abre la consola (F12): escribe en "Nota" y verás que ni el filtro ni la
// lista se recalculan; cambia "Buscar" y sí lo hacen.
//
// Reto: quita useCallback, escribe en "Nota" y mira la consola. ¿Qué cambia y por qué?

import { memo, useCallback, useMemo, useState } from 'react';

// 5000 números para que el filtro tenga algo de trabajo.
const NUMEROS = Array.from({ length: 5000 }, (_, i) => i + 1);

const ListaResultados = memo(function ListaResultados({ numeros, alElegir }) {
  console.log('Dibujando ListaResultados');
  return (
    <div className="fila">
      {numeros.slice(0, 20).map((n) => (
        <button key={n} type="button" className="secundario" onClick={() => alElegir(n)}>
          {n}
        </button>
      ))}
    </div>
  );
});

export default function Memo() {
  const [busqueda, setBusqueda] = useState('7');
  const [nota, setNota] = useState('');
  const [elegido, setElegido] = useState(null);

  const resultados = useMemo(() => {
    console.log('Filtrando 5000 números...');
    return NUMEROS.filter((n) => String(n).includes(busqueda));
  }, [busqueda]);

  // setElegido nunca cambia, así que la función se crea una sola vez.
  const alElegir = useCallback((n) => setElegido(n), []);

  return (
    <>
      <label>
        Buscar números que contengan:{' '}
        <input value={busqueda} onChange={(e) => setBusqueda(e.target.value)} />
      </label>
      <label>
        Nota (no afecta a la lista):{' '}
        <input value={nota} onChange={(e) => setNota(e.target.value)} />
      </label>

      <p>
        {resultados.length} resultados (se muestran los primeros 20).
        {elegido && ` Elegiste el ${elegido}.`}
      </p>
      <ListaResultados numeros={resultados} alElegir={alElegir} />
    </>
  );
}
