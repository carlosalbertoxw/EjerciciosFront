// Proyecto: buscador con datos de una API
// ---------------------------------------
// Un patrón muy común en el front: "lista + detalle".
//   1. Al entrar se cargan los usuarios de la API (httpResource).
//   2. Un buscador filtra la lista mientras escribes (computed).
//   3. Al elegir un usuario se cargan SUS publicaciones: otro httpResource
//      cuya URL depende del signal "elegido". Mientras no hay nadie elegido
//      la función devuelve undefined y no se hace ninguna petición.
//
// Repasa: httpResource, signals, computed, @if/@for, componentes con input().
// API de pruebas: https://jsonplaceholder.typicode.com (necesita internet).
//
// Reto: al pulsar una publicación, muestra sus comentarios (/comments?postId=1).
import { httpResource } from '@angular/common/http';
import { Component, computed, input, signal } from '@angular/core';

interface Usuario {
  id: number;
  name: string;
}

interface Publicacion {
  id: number;
  title: string;
}

const API = 'https://jsonplaceholder.typicode.com';

@Component({
  selector: 'app-publicaciones',
  template: `
    <div class="tarjeta">
      <h3>Publicaciones de {{ usuario().name }}</h3>
      @if (publicaciones.isLoading()) {
        <p>Cargando publicaciones...</p>
      } @else if (publicaciones.error()) {
        <p class="error">No se pudieron cargar las publicaciones.</p>
      } @else {
        <ol>
          @for (publicacion of publicaciones.value(); track publicacion.id) {
            <li>{{ publicacion.title }}</li>
          }
        </ol>
      }
    </div>
  `,
})
export class Publicaciones {
  readonly usuario = input.required<Usuario>();
  // Al cambiar el input usuario, la URL cambia y se hace una petición nueva.
  readonly publicaciones = httpResource<Publicacion[]>(
    () => `${API}/posts?userId=${this.usuario().id}`,
    { defaultValue: [] },
  );
}

@Component({
  selector: 'app-buscador-api',
  imports: [Publicaciones],
  template: `
    @if (usuarios.isLoading()) {
      <p>Cargando usuarios...</p>
    } @else if (usuarios.error()) {
      <p class="error">No se pudieron cargar los usuarios.</p>
    } @else {
      <input
        type="search"
        placeholder="Buscar usuario por nombre..."
        aria-label="Buscar usuario"
        style="width: 100%"
        [value]="busqueda()"
        (input)="buscar($event)"
      />
      <p class="concepto">{{ filtrados().length }} usuarios encontrados.</p>
      <div class="fila">
        @for (usuario of filtrados(); track usuario.id) {
          <button
            type="button"
            [class.secundario]="elegido()?.id !== usuario.id"
            (click)="elegido.set(usuario)"
          >
            {{ usuario.name }}
          </button>
        }
      </div>

      @if (elegido(); as usuario) {
        <app-publicaciones [usuario]="usuario" />
      }
    }
  `,
})
export class BuscadorApi {
  readonly usuarios = httpResource<Usuario[]>(() => `${API}/users`, { defaultValue: [] });
  readonly busqueda = signal('');
  readonly elegido = signal<Usuario | null>(null);

  readonly filtrados = computed(() =>
    this.usuarios
      .value()
      .filter((u) => u.name.toLowerCase().includes(this.busqueda().toLowerCase())),
  );

  buscar(evento: Event) {
    this.busqueda.set((evento.target as HTMLInputElement).value);
  }
}
