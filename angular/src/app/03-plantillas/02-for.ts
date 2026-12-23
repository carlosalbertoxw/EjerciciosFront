// @for: repetir elementos de una lista
// ------------------------------------
//     @for (producto of productos(); track producto.id) {
//       <li>{{ producto.nombre }}</li>
//     } @empty {
//       <li>No hay productos.</li>
//     }
//
// - track es OBLIGATORIO: un valor único de cada elemento (normalmente su id).
//   Angular lo usa para saber qué elemento cambió, se movió o se borró, y así
//   no tener que volver a dibujar toda la lista.
// - @empty se muestra cuando la lista está vacía.
// - Variables disponibles dentro: $index, $count, $first, $last, $even, $odd.
//
// Antes de dibujar puedes filtrar u ordenar los datos con un computed().
// Si en código antiguo ves *ngFor, es la forma anterior de hacer lo mismo.
//
// Reto: agrega un <select> para ver una sola categoría, junto con la búsqueda.
import { Component, computed, signal } from '@angular/core';

const PRODUCTOS = [
  { id: 1, nombre: 'Teclado', precio: 450, categoria: 'Informática' },
  { id: 2, nombre: 'Ratón', precio: 220, categoria: 'Informática' },
  { id: 3, nombre: 'Silla', precio: 1800, categoria: 'Muebles' },
  { id: 4, nombre: 'Lámpara', precio: 350, categoria: 'Muebles' },
  { id: 5, nombre: 'Monitor', precio: 3200, categoria: 'Informática' },
];

@Component({
  selector: 'app-for',
  template: `
    <div class="fila">
      <input
        placeholder="Buscar producto..."
        aria-label="Buscar producto"
        [value]="busqueda()"
        (input)="buscar($event)"
      />
      <label>
        <input type="checkbox" [checked]="ordenar()" (change)="ordenar.set(!ordenar())" />
        Ordenar por precio
      </label>
    </div>

    <ul>
      @for (producto of visibles(); track producto.id; let i = $index, par = $even) {
        <li [style.background]="par ? '#f8fafc' : 'transparent'">
          {{ i + 1 }}. <strong>{{ producto.nombre }}</strong> — {{ producto.precio }} pesos
          <span class="concepto">({{ producto.categoria }})</span>
        </li>
      } @empty {
        <li>No hay productos que coincidan.</li>
      }
    </ul>
    <p class="concepto">Mostrando {{ visibles().length }} de {{ total }} productos.</p>
  `,
})
export class ControlFor {
  readonly busqueda = signal('');
  readonly ordenar = signal(false);
  readonly total = PRODUCTOS.length;

  readonly visibles = computed(() => {
    const filtrados = PRODUCTOS.filter((p) =>
      p.nombre.toLowerCase().includes(this.busqueda().toLowerCase()),
    );
    // filter ya devuelve un array nuevo, así que sort no toca PRODUCTOS.
    return this.ordenar() ? filtrados.sort((a, b) => a.precio - b.precio) : filtrados;
  });

  buscar(evento: Event) {
    this.busqueda.set((evento.target as HTMLInputElement).value);
  }
}
