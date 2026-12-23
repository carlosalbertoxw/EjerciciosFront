// Componer componentes
// --------------------
// Una página se divide en piezas pequeñas (componentes) que se combinan como
// bloques de LEGO. Cada pieza hace una sola cosa y se puede reutilizar.
//
// Para usar un componente dentro de otro:
//   1. El hijo tiene un selector, por ejemplo 'app-producto'.
//   2. El padre lo añade a su lista "imports".
//   3. El padre lo usa en su plantilla como una etiqueta: <app-producto />
//
// Aquí todos están en el mismo archivo para verlos juntos. En un proyecto real
// cada componente va en su propio archivo; el CLI lo crea por ti:
//     ng generate component producto     (o abreviado: ng g c producto)
// y genera producto.ts, producto.html, producto.css y producto.spec.ts.
//
// Reto: crea un componente Aviso con un texto y úsalo antes y después de los productos.
import { Component } from '@angular/core';

@Component({
  selector: 'app-encabezado',
  template: `<h2>Mi tienda</h2>`,
})
export class Encabezado {}

@Component({
  selector: 'app-producto',
  template: `
    <div class="tarjeta">
      <strong>Camiseta</strong>
      <p>Algodón 100 %</p>
    </div>
  `,
})
export class Producto {}

@Component({
  selector: 'app-pie',
  template: `<p class="concepto">© Mi tienda</p>`,
})
export class Pie {}

// El componente principal usa a los demás como si fueran etiquetas HTML.
// Fíjate en que <app-producto /> se usa tres veces: escribirlo una vez y
// reutilizarlo es la gran ventaja de los componentes.
@Component({
  selector: 'app-componentes',
  imports: [Encabezado, Producto, Pie],
  template: `
    <app-encabezado />
    <app-producto />
    <app-producto />
    <app-producto />
    <app-pie />
  `,
})
export class Componentes {}
