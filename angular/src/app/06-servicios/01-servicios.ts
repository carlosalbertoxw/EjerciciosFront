// Servicios e inyección de dependencias
// -------------------------------------
// Un SERVICIO es una clase que guarda datos o lógica que NO pertenece a un
// solo componente: el carrito de compras, el usuario que inició sesión, las
// llamadas a una API...
//
//     @Injectable({ providedIn: 'root' })
//     export class CarritoServicio { ... }
//
// providedIn: 'root' significa que Angular crea UNA sola instancia para toda
// la aplicación. Cualquier componente la pide con inject():
//
//     private readonly carrito = inject(CarritoServicio);
//
// Eso es la INYECCIÓN DE DEPENDENCIAS: el componente no crea el servicio con
// "new", se lo pide a Angular. Así todos comparten la misma instancia (y en las
// pruebas se puede cambiar por una versión falsa).
//
// En un proyecto real el servicio iría en su propio archivo:
//     ng generate service carrito
//
// Reto: agrega al servicio un método que quite una unidad, y un botón que lo use.
import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject, Injectable, signal } from '@angular/core';

interface Producto {
  id: number;
  nombre: string;
  precio: number;
}

interface ItemCarrito extends Producto {
  cantidad: number;
}

@Injectable({ providedIn: 'root' })
export class CarritoServicio {
  // El estado es privado: desde fuera solo se puede leer (asReadonly) y
  // cambiar con los métodos del servicio.
  private readonly _items = signal<ItemCarrito[]>([]);
  readonly items = this._items.asReadonly();
  readonly cantidadTotal = computed(() => this._items().reduce((suma, i) => suma + i.cantidad, 0));
  readonly total = computed(() =>
    this._items().reduce((suma, i) => suma + i.precio * i.cantidad, 0),
  );

  agregar(producto: Producto) {
    this._items.update((items) => {
      const existe = items.find((i) => i.id === producto.id);
      return existe
        ? items.map((i) => (i.id === producto.id ? { ...i, cantidad: i.cantidad + 1 } : i))
        : [...items, { ...producto, cantidad: 1 }];
    });
  }

  vaciar() {
    this._items.set([]);
  }
}

// Dos componentes que NO se conocen entre sí, pero comparten el servicio.
@Component({
  selector: 'app-catalogo',
  imports: [CurrencyPipe],
  template: `
    <h3>Menú</h3>
    <div class="fila">
      @for (producto of productos; track producto.id) {
        <button type="button" (click)="carrito.agregar(producto)">
          {{ producto.nombre }} ({{ producto.precio | currency }})
        </button>
      }
    </div>
  `,
})
export class Catalogo {
  protected readonly carrito = inject(CarritoServicio);
  readonly productos: Producto[] = [
    { id: 1, nombre: 'Café', precio: 45 },
    { id: 2, nombre: 'Té', precio: 35 },
    { id: 3, nombre: 'Pastel', precio: 70 },
  ];
}

@Component({
  selector: 'app-resumen-carrito',
  imports: [CurrencyPipe],
  template: `
    <div class="tarjeta">
      <h3>🛒 Carrito ({{ carrito.cantidadTotal() }})</h3>
      @for (item of carrito.items(); track item.id) {
        <p>{{ item.nombre }} × {{ item.cantidad }}</p>
      } @empty {
        <p>El carrito está vacío.</p>
      }
      <p>
        <strong>Total: {{ carrito.total() | currency }}</strong>
        <button type="button" class="peligro" (click)="carrito.vaciar()">Vaciar</button>
      </p>
    </div>
  `,
})
export class ResumenCarrito {
  protected readonly carrito = inject(CarritoServicio);
}

@Component({
  selector: 'app-servicios',
  imports: [Catalogo, ResumenCarrito],
  template: `
    <app-catalogo />
    <app-resumen-carrito />
    <p class="concepto">
      Sal de esta lección y vuelve: el carrito sigue igual, porque el servicio vive mientras la
      aplicación esté abierta.
    </p>
  `,
})
export class Servicios {}
