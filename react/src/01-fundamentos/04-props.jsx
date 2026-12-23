// Props: pasar datos a un componente
// ----------------------------------
// En la lección anterior los tres productos eran iguales. Con las PROPS el
// componente padre le pasa datos al hijo, igual que los atributos en HTML:
//     <Producto nombre="Camiseta" precio={15} />
//
// - El hijo recibe todas las props en un objeto. Lo normal es desestructurarlo:
//   function Producto({ nombre, precio }) { ... }
// - Los textos van entre comillas; cualquier otro valor (números, booleanos,
//   arrays, objetos, funciones) va entre llaves.
// - Se puede dar un valor por defecto: { oferta = false }.
// - Las props son de SOLO LECTURA: el hijo nunca debe modificarlas.
// - "children" es una prop especial: lo que se escribe ENTRE las etiquetas.
//
// Reto: agrega a Producto una prop "existencias" y muestra "Agotado" cuando valga 0.

function Producto({ nombre, precio, etiquetas = [], oferta = false }) {
  return (
    <div className="tarjeta">
      <strong>{nombre}</strong> — ${precio}
      {oferta && <span className="exito"> ¡En oferta!</span>}
      <p className="concepto">Etiquetas: {etiquetas.join(', ') || 'ninguna'}</p>
    </div>
  );
}

function Caja({ titulo, children }) {
  return (
    <section className="tarjeta" style={{ background: '#f8fafc' }}>
      <h3>{titulo}</h3>
      {children}
    </section>
  );
}

export default function Props() {
  return (
    <>
      <Producto nombre="Camiseta" precio={15} etiquetas={['ropa', 'verano']} />
      <Producto nombre="Gorra" precio={8} oferta />
      <Producto nombre="Mochila" precio={30} oferta={false} />

      <Caja titulo="Esto es children">
        <p>Todo lo que escribo entre &lt;Caja&gt; y &lt;/Caja&gt; llega como children.</p>
        <button type="button">Incluso un botón</button>
      </Caja>
    </>
  );
}
