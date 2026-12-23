// Editar y eliminar registros de una tabla
// ----------------------------------------
// Cada fila lleva sus propios botones. La clave es que el botón sepa SOBRE QUÉ
// registro actúa: dentro del @for le pasamos el registro de esa fila.
//
//     <button (click)="eliminar(producto)">Eliminar</button>
//
// Eliminar → pedir confirmación y quitar el registro con filter.
// Editar   → guardar qué id se está editando y COPIAR sus datos en otros signals
//            (el "borrador"). Esa fila se dibuja con inputs. Como es una copia,
//            "Cancelar" solo tiene que olvidar el id.
//
// Aquí se edita dentro de la propia fila, que va bien con pocos campos. Con
// muchos es mejor un formulario aparte: es la siguiente lección.
//
// Reto: agrega a cada fila un botón "Duplicar" que cree una copia con otro id.
import { CurrencyPipe } from '@angular/common';
import { afterRenderEffect, Component, ElementRef, signal, viewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Producto {
  id: number;
  nombre: string;
  precio: number;
}

const INICIALES: Producto[] = [
  { id: 1, nombre: 'Teclado', precio: 850 },
  { id: 2, nombre: 'Ratón', precio: 320 },
  { id: 3, nombre: 'Monitor', precio: 4200 },
];

@Component({
  selector: 'app-acciones-fila',
  imports: [FormsModule, CurrencyPipe],
  template: `
    <!-- HTML no permite un <form> entre <table> y <tr>. La solución: ponerlo fuera
         y conectar cada input y el botón con el atributo form="id-del-formulario".
         ngNativeValidate deja que el navegador compruebe required y min
         (Angular desactiva esa comprobación si no se lo pides). -->
    <form id="editar-fila" ngNativeValidate (ngSubmit)="guardar()"></form>

    <div class="tabla-contenedor">
      <table class="tabla">
        <caption>
          Productos
        </caption>
        <thead>
          <tr>
            <th scope="col">Nombre</th>
            <th scope="col">Precio</th>
            <th scope="col">Acciones</th>
          </tr>
        </thead>
        <tbody>
          @for (producto of productos(); track producto.id) {
            @if (producto.id === editandoId()) {
              <tr>
                <td>
                  <input
                    #campoNombre
                    form="editar-fila"
                    name="nombre"
                    aria-label="Nombre"
                    required
                    [(ngModel)]="nombre"
                  />
                </td>
                <td>
                  <input
                    form="editar-fila"
                    type="number"
                    name="precio"
                    aria-label="Precio"
                    required
                    min="1"
                    step="0.01"
                    style="width: 7rem"
                    [(ngModel)]="precio"
                  />
                </td>
                <td class="acciones">
                  <button type="submit" form="editar-fila">Guardar</button>
                  <button type="button" class="secundario" (click)="editandoId.set(null)">
                    Cancelar
                  </button>
                </td>
              </tr>
            } @else {
              <tr>
                <td>{{ producto.nombre }}</td>
                <td>{{ producto.precio | currency }}</td>
                <td class="acciones">
                  <!-- aria-label distingue los botones: sin él, un lector de
                       pantalla diría "Editar, Editar, Editar". -->
                  <button
                    type="button"
                    class="secundario"
                    [attr.aria-label]="'Editar ' + producto.nombre"
                    (click)="editar(producto)"
                  >
                    Editar
                  </button>
                  <button
                    type="button"
                    class="peligro"
                    [attr.aria-label]="'Eliminar ' + producto.nombre"
                    (click)="eliminar(producto)"
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            }
          } @empty {
            <tr>
              <td colspan="3" class="vacio">No quedan productos.</td>
            </tr>
          }
        </tbody>
      </table>
    </div>

    <button type="button" class="secundario" (click)="restaurar()">Restaurar productos</button>
  `,
})
export class AccionesFila {
  readonly productos = signal(INICIALES);

  readonly editandoId = signal<number | null>(null); // null = no se está editando nada
  readonly nombre = signal('');
  readonly precio = signal(0);

  private readonly campoNombre = viewChild<ElementRef<HTMLInputElement>>('campoNombre');

  constructor() {
    // Al abrir la edición, lleva el cursor al primer campo. afterRenderEffect se
    // ejecuta cuando la pantalla ya está dibujada, así que el input ya existe.
    afterRenderEffect(() => this.campoNombre()?.nativeElement.focus());
  }

  eliminar(producto: Producto) {
    // confirm() detiene la página hasta que el usuario responde: true o false.
    // En la lección 06 lo cambiamos por una ventana con nuestro propio diseño.
    if (!window.confirm(`¿Eliminar "${producto.nombre}"?`)) return;
    this.productos.update((lista) => lista.filter((p) => p.id !== producto.id));
  }

  editar(producto: Producto) {
    this.editandoId.set(producto.id);
    this.nombre.set(producto.nombre);
    this.precio.set(producto.precio);
  }

  guardar() {
    this.productos.update((lista) =>
      lista.map((p) =>
        p.id === this.editandoId() ? { ...p, nombre: this.nombre(), precio: this.precio() } : p,
      ),
    );
    this.editandoId.set(null);
  }

  restaurar() {
    this.productos.set(INICIALES);
    this.editandoId.set(null);
  }
}
