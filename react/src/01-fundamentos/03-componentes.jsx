// Componer componentes
// --------------------
// Una página se divide en piezas pequeñas (componentes) que se combinan como
// bloques de LEGO. Cada pieza hace una sola cosa y se puede reutilizar.
//
// Aquí todos están en el mismo archivo para verlos juntos. En un proyecto real
// cada componente suele ir en su propio archivo (por ejemplo Encabezado.jsx) y
// se importa donde se necesita:
//     import Encabezado from './Encabezado.jsx';
//
// Reto: crea un componente Aviso con un texto y úsalo antes y después de los productos.

function Encabezado() {
  return <h2>Mi tienda</h2>;
}

function Producto() {
  return (
    <div className="tarjeta">
      <strong>Camiseta</strong>
      <p>Algodón 100 %</p>
    </div>
  );
}

function Pie() {
  return <p className="concepto">© Mi tienda</p>;
}

// El componente principal usa a los demás como si fueran etiquetas HTML.
// Fíjate en que <Producto /> se usa tres veces: escribirlo una vez y
// reutilizarlo es la gran ventaja de los componentes.
export default function Componentes() {
  return (
    <div>
      <Encabezado />
      <Producto />
      <Producto />
      <Producto />
      <Pie />
    </div>
  );
}
