// Tabla de registros
// ------------------
// Casi todas las pantallas de un sistema administrativo tienen una tabla. Es un
// array dibujado con @for (sección 03): cada objeto es una fila <tr> y cada
// propiedad, una celda <td>.
//
//   <caption>          el título de la tabla
//   <thead> / <tbody>  la cabecera y los registros (<tfoot> para los totales)
//   <th scope="col">   celda de cabecera: dice a qué columna da nombre. Los
//                      lectores de pantalla la leen junto a cada dato.
//
// Los datos se GUARDAN en un formato neutro (18500, '2026-03-05') y solo se les
// da formato al mostrarlos, con los pipes date y currency (sección 07).
//
// Reto: agrega una columna con el IVA (16 % del total) y su suma en el pie.
import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, computed, signal } from '@angular/core';

interface Pedido {
  id: number;
  cliente: string;
  fecha: string;
  total: number;
  pagado: boolean;
}

const PEDIDOS: Pedido[] = [
  { id: 101, cliente: 'Ana Torres', fecha: '2026-03-05', total: 18500, pagado: true },
  { id: 102, cliente: 'Luis Vega', fecha: '2026-03-09', total: 950.5, pagado: false },
  { id: 103, cliente: 'Papelería Sol', fecha: '2026-04-01', total: 4320, pagado: true },
];

@Component({
  selector: 'app-tabla-registros',
  imports: [CurrencyPipe, DatePipe],
  template: `
    <label>
      <input type="checkbox" [checked]="vacia()" (change)="vacia.set(!vacia())" /> Ver la tabla sin
      registros
    </label>

    <div class="tabla-contenedor">
      <table class="tabla">
        <caption>
          Pedidos
        </caption>
        <thead>
          <tr>
            <th scope="col">Folio</th>
            <th scope="col">Cliente</th>
            <th scope="col">Fecha</th>
            <th scope="col">Estado</th>
            <th scope="col" class="numero">Total</th>
          </tr>
        </thead>
        <tbody>
          @for (pedido of pedidos(); track pedido.id) {
            <tr>
              <td>{{ pedido.id }}</td>
              <td>{{ pedido.cliente }}</td>
              <td>{{ pedido.fecha | date: 'd MMM y' }}</td>
              <td>
                <span class="insignia" [class.activo]="pedido.pagado">
                  {{ pedido.pagado ? 'Pagado' : 'Pendiente' }}
                </span>
              </td>
              <td class="numero">{{ pedido.total | currency }}</td>
            </tr>
          } @empty {
            <!-- Una tabla vacía sin explicación parece un error: siempre avisa.
                 colspan hace que la celda ocupe las 5 columnas. -->
            <tr>
              <td colspan="5" class="vacio">Todavía no hay pedidos.</td>
            </tr>
          }
        </tbody>
        <tfoot>
          <tr>
            <th scope="row" colspan="4">Total</th>
            <td class="numero">{{ total() | currency }}</td>
          </tr>
        </tfoot>
      </table>
    </div>
  `,
})
export class TablaRegistros {
  readonly vacia = signal(false);
  readonly pedidos = computed(() => (this.vacia() ? [] : PEDIDOS));
  readonly total = computed(() => this.pedidos().reduce((suma, p) => suma + p.total, 0));
}
