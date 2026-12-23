// computed y effect
// -----------------
// computed(): un signal de SOLO LECTURA cuyo valor se calcula a partir de
// otros signals. Angular recuerda el resultado y solo lo recalcula cuando
// cambia alguno de los signals que lee.
//
//     subtotal = computed(() => this.precio() * this.cantidad());
//
// effect(): ejecuta código cada vez que cambian los signals que lee. Sirve
// para sincronizar con algo de FUERA de Angular: la consola, localStorage,
// una librería externa... No lo uses para calcular datos: para eso está
// computed.
//
// Abre la consola (F12) y cambia la cantidad.
//
// Reto: agrega otro 10 % de descuento para los grupos, con su propio computed.
import { Component, computed, effect, signal } from '@angular/core';

@Component({
  selector: 'app-computed-effect',
  template: `
    <label>
      Cantidad de entradas:
      <input type="number" min="0" [value]="cantidad()" (input)="cambiarCantidad($event)" />
    </label>
    <label>
      <input
        type="checkbox"
        [checked]="esEstudiante()"
        (change)="esEstudiante.set(!esEstudiante())"
      />
      Soy estudiante (50 % de descuento)
    </label>

    <ul>
      <li>Precio por entrada: {{ precio }} pesos</li>
      <li>Subtotal: {{ subtotal() }} pesos</li>
      <li>Descuento: {{ descuento() }} pesos</li>
      <li>
        <strong>Total: {{ total() }} pesos</strong>
      </li>
    </ul>
    @if (esGrupo()) {
      <p class="exito">¡Compra de grupo! (10 entradas o más)</p>
    }
  `,
})
export class ComputedEffect {
  readonly precio = 120;
  readonly cantidad = signal(1);
  readonly esEstudiante = signal(false);

  // Cada computed depende de otros signals (o de otros computed).
  readonly subtotal = computed(() => this.precio * this.cantidad());
  readonly descuento = computed(() => (this.esEstudiante() ? this.subtotal() * 0.5 : 0));
  readonly total = computed(() => this.subtotal() - this.descuento());
  readonly esGrupo = computed(() => this.cantidad() >= 10);

  constructor() {
    // Los effect se crean en el constructor. Este se repite cada vez que cambia total().
    effect(() => {
      console.log(`El total ahora es ${this.total()} pesos`);
    });
  }

  cambiarCantidad(evento: Event) {
    const valor = Number((evento.target as HTMLInputElement).value);
    this.cantidad.set(Math.max(0, valor));
  }
}
