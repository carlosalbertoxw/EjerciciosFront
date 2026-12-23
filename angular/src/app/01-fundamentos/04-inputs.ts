// Inputs: pasar datos a un componente
// -----------------------------------
// En la lección anterior los tres productos eran iguales. Con input() el
// componente padre le pasa datos al hijo:
//
//   Hijo:   nombre = input.required<string>();   // obligatorio
//           oferta = input(false);               // opcional, con valor por defecto
//   Padre:  <app-producto nombre="Camiseta" [precio]="15" />
//
// - Sin corchetes se pasa un TEXTO fijo; con corchetes [precio]="15" se pasa
//   el resultado de una expresión (aquí el número 15).
// - En el hijo, un input se LEE llamándolo como función: nombre().
// - Los inputs son de solo lectura: el hijo no los modifica.
//
// Proyección de contenido: <ng-content /> marca dónde se coloca lo que el
// padre escribe ENTRE las etiquetas del hijo (como "children" en React).
//
// (@if y el pipe "| currency" se explican en las secciones 03 y 07.)
//
// Reto: agrega al producto un input "existencias" y muestra "Agotado" cuando valga 0.
import { CurrencyPipe } from '@angular/common';
import { booleanAttribute, Component, input } from '@angular/core';

@Component({
  selector: 'app-producto-con-datos',
  imports: [CurrencyPipe],
  template: `
    <div class="tarjeta">
      <strong>{{ nombre() }}</strong> — {{ precio() | currency }}
      @if (oferta()) {
        <span class="exito"> ¡En oferta!</span>
      }
      <p class="concepto">Etiquetas: {{ etiquetas().join(', ') || 'ninguna' }}</p>
    </div>
  `,
})
export class ProductoConDatos {
  readonly nombre = input.required<string>();
  readonly precio = input.required<number>();
  readonly etiquetas = input<string[]>([]);
  // booleanAttribute permite escribir solo <app-producto oferta /> para indicar true.
  readonly oferta = input(false, { transform: booleanAttribute });
}

@Component({
  selector: 'app-caja',
  template: `
    <section class="tarjeta" style="background: #f8fafc">
      <h3>{{ titulo() }}</h3>
      <ng-content />
    </section>
  `,
})
export class Caja {
  readonly titulo = input('');
}

@Component({
  selector: 'app-inputs',
  imports: [ProductoConDatos, Caja],
  template: `
    <app-producto-con-datos nombre="Camiseta" [precio]="15" [etiquetas]="['ropa', 'verano']" />
    <app-producto-con-datos nombre="Gorra" [precio]="8" oferta />
    <app-producto-con-datos nombre="Mochila" [precio]="30" [oferta]="false" />

    <app-caja titulo="Esto es ng-content">
      <p>
        Todo lo que escribo entre &lt;app-caja&gt; y &lt;/app-caja&gt; aparece donde está
        ng-content.
      </p>
      <button type="button">Incluso un botón</button>
    </app-caja>
  `,
})
export class Inputs {}
