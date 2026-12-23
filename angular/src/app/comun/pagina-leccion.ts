// Marco común de cada lección: título, explicación corta, archivo con el código,
// el ejemplo funcionando y enlaces a la lección anterior y siguiente.
import { Component, computed, input } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { LeccionConSeccion, todasLasLecciones } from '../lecciones';

@Component({
  selector: 'app-pagina-leccion',
  imports: [RouterLink, RouterOutlet],
  template: `
    <article>
      <p class="migas"><a routerLink="/">Inicio</a> / {{ leccion().seccion }}</p>
      <h1>{{ leccion().titulo }}</h1>
      <p class="intro">{{ leccion().concepto }}</p>
      <p class="archivo">
        Código: <code>src/app/{{ leccion().ruta }}.ts</code>
      </p>

      <section class="demo">
        <!-- Aquí se dibuja el componente de la lección (ruta hija). -->
        <router-outlet />
      </section>

      <nav class="paginacion">
        @if (anterior(); as anterior) {
          <a [routerLink]="'/' + anterior.ruta">← {{ anterior.titulo }}</a>
        } @else {
          <span></span>
        }
        @if (siguiente(); as siguiente) {
          <a [routerLink]="'/' + siguiente.ruta">{{ siguiente.titulo }} →</a>
        }
      </nav>
    </article>
  `,
})
export class PaginaLeccion {
  // Llega desde "data" de la ruta gracias a withComponentInputBinding() (app.config.ts).
  readonly leccion = input.required<LeccionConSeccion>();

  private readonly posicion = computed(() => todasLasLecciones.indexOf(this.leccion()));
  protected readonly anterior = computed(() => todasLasLecciones[this.posicion() - 1]);
  protected readonly siguiente = computed(() => todasLasLecciones[this.posicion() + 1]);
}
