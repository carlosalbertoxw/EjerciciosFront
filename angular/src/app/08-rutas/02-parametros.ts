// Parámetros de ruta, navegación y query params
// ---------------------------------------------
// - Parámetro: una parte de la URL que cambia, marcada con dos puntos.
//       { path: 'producto/:id', component: Detalle }
//   Gracias a withComponentInputBinding() (app.config.ts) llega como un input
//   con el mismo nombre:   id = input.required<string>();
//   Ojo: los parámetros siempre llegan como TEXTO ("3", no 3).
//
// - Query params: la parte "?q=texto" de la URL. También llegan como input
//   (q = input<string>()). Sirven para filtros que se pueden compartir
//   copiando el enlace.
//
// - Router: para navegar desde código (tras guardar, por ejemplo).
//       private readonly router = inject(Router);
//       this.router.navigate(['/inicio']);
//
// - Location.back(): volver a la página anterior del historial.
//
// Reto: agrega al detalle enlaces al producto anterior y al siguiente.
import { Location } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { ActivatedRoute, Router, RouterLink, RouterOutlet, Routes } from '@angular/router';

const PRODUCTOS = [
  { id: 1, nombre: 'Teclado', precio: 450, descripcion: 'Teclado mecánico con luces.' },
  { id: 2, nombre: 'Ratón', precio: 220, descripcion: 'Ratón inalámbrico y silencioso.' },
  { id: 3, nombre: 'Monitor', precio: 3200, descripcion: 'Monitor de 24 pulgadas.' },
  { id: 4, nombre: 'Micrófono', precio: 780, descripcion: 'Micrófono USB para llamadas.' },
];

@Component({
  selector: 'app-listado-productos',
  imports: [RouterLink],
  template: `
    <label>
      Filtrar (mira cómo cambia la URL):
      <input [value]="q() ?? ''" (input)="filtrar($event)" />
    </label>
    <ul>
      @for (producto of visibles(); track producto.id) {
        <li>
          <a [routerLink]="['producto', producto.id]">{{ producto.nombre }}</a>
        </li>
      }
    </ul>
  `,
})
export class ListadoProductos {
  private readonly router = inject(Router);
  private readonly ruta = inject(ActivatedRoute);

  // Viene de ?q=... en la URL (undefined si no está).
  readonly q = input<string>();

  readonly visibles = computed(() =>
    PRODUCTOS.filter((p) => p.nombre.toLowerCase().includes((this.q() ?? '').toLowerCase())),
  );

  filtrar(evento: Event) {
    const texto = (evento.target as HTMLInputElement).value;
    // Misma ruta, solo cambian los query params. null quita el parámetro.
    this.router.navigate([], {
      relativeTo: this.ruta,
      queryParams: { q: texto || null },
      replaceUrl: true,
    });
  }
}

@Component({
  selector: 'app-detalle-producto',
  imports: [RouterLink],
  template: `
    @if (producto(); as producto) {
      <div class="tarjeta">
        <h3>{{ producto.nombre }}</h3>
        <p>{{ producto.descripcion }}</p>
        <p>
          <strong>{{ producto.precio }} pesos</strong> — id en la URL: <code>{{ id() }}</code>
        </p>
        <div class="fila">
          <button type="button" class="secundario" (click)="atras()">← Atrás</button>
          <!-- Cada ".." sube un segmento de la URL: producto/2 tiene dos, por eso "../.." -->
          <a routerLink="../..">Ir al listado</a>
        </div>
      </div>
    } @else {
      <p class="error">No existe un producto con id {{ id() }}.</p>
    }
  `,
})
export class DetalleProducto {
  private readonly location = inject(Location);

  // Viene de :id en la URL.
  readonly id = input.required<string>();
  readonly producto = computed(() => PRODUCTOS.find((p) => p.id === Number(this.id())));

  atras() {
    this.location.back();
  }
}

export const rutasParametros: Routes = [
  { path: '', component: ListadoProductos },
  { path: 'producto/:id', component: DetalleProducto },
];

@Component({
  selector: 'app-parametros',
  imports: [RouterOutlet],
  template: `<router-outlet />`,
})
export class Parametros {}
