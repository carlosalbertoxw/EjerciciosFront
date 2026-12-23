// Eventos
// -------
// Para responder al usuario se pasan FUNCIONES a props que empiezan con "on":
// onClick, onChange, onMouseEnter, onKeyDown, onSubmit...
//
// - Se pasa la función, NO se llama:  onClick={saludar}   ✔
//                                     onClick={saludar()} ✘ (se ejecutaría al dibujar)
// - Si necesitas pasar un argumento, envuélvela en una función flecha:
//       onClick={() => saludar('Ana')}
// - React le pasa a tu función el objeto del evento (e) con información útil:
//   e.target.value, e.key, e.preventDefault()...
//
// Abre la consola (F12) para ver los mensajes. En la siguiente lección
// usaremos el estado para mostrar los cambios en la propia página.
//
// Reto: escribe otro mensaje en la consola cuando se pulse la tecla Escape.

export default function Eventos() {
  function saludar(nombre) {
    alert(`¡Hola, ${nombre}!`);
  }

  function alEscribir(e) {
    console.log('Texto actual:', e.target.value);
  }

  function alPulsarTecla(e) {
    if (e.key === 'Enter') {
      console.log('Pulsaste Enter');
    }
  }

  function alEnviar(e) {
    e.preventDefault(); // evita que el navegador recargue la página
    console.log('Formulario enviado sin recargar');
  }

  return (
    <>
      <div className="fila">
        <button type="button" onClick={() => saludar('Ana')}>
          Saludar a Ana
        </button>
        <button type="button" onClick={() => saludar('Luis')}>
          Saludar a Luis
        </button>
      </div>

      <label>
        Escribe y mira la consola: <input onChange={alEscribir} onKeyDown={alPulsarTecla} />
      </label>

      <p
        className="tarjeta"
        onMouseEnter={() => console.log('El ratón entró')}
        onMouseLeave={() => console.log('El ratón salió')}
      >
        Pasa el ratón por encima de esta caja.
      </p>

      <form onSubmit={alEnviar} className="fila">
        <input aria-label="Texto para enviar" placeholder="Pulsa Enter o el botón" />
        <button type="submit">Enviar</button>
      </form>
    </>
  );
}
