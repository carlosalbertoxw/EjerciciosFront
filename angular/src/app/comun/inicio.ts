// Página de inicio: el temario completo con un enlace a cada lección.
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { secciones } from '../lecciones';

@Component({
  selector: 'app-inicio',
  imports: [RouterLink],
  template: `
    <h1>Ejercicios de Angular</h1>
    <p class="intro">
      Lecciones cortas para aprender Angular desde cero, en orden. Cada lección es un archivo dentro
      de <code>src/app/</code> con el código comentado; aquí ves el resultado funcionando. Para ver
      los mensajes de <code>console.log</code>, abre las herramientas de desarrollo con F12.
    </p>

    @for (seccion of secciones; track seccion.titulo) {
      <section>
        <h2>{{ seccion.titulo }}</h2>
        <p class="intro">{{ seccion.descripcion }}</p>
        <ul>
          @for (leccion of seccion.lecciones; track leccion.ruta) {
            <li>
              <a [routerLink]="'/' + leccion.ruta">{{ leccion.titulo }}</a>
              <span class="concepto"> — {{ leccion.concepto }}</span>
            </li>
          }
        </ul>
      </section>
    }
  `,
})
export class Inicio {
  protected readonly secciones = secciones;
}
