// Formularios con ngModel (formularios de plantilla)
// --------------------------------------------------
// La forma más rápida de conectar un input con un dato: [(ngModel)].
// Es un enlace de DOS direcciones: lo que escribes se guarda en el signal y,
// si el signal cambia desde el código, el input se actualiza.
//
//     imports: [FormsModule]
//     <input name="nombre" [(ngModel)]="nombre" />      // nombre = signal('')
//
// Funciona con todos los controles: text, textarea, select, radio y checkbox.
// Dentro de un <form>, cada control con ngModel necesita el atributo "name".
//
// Es ideal para formularios pequeños. Para formularios grandes o con muchas
// validaciones, mira las dos lecciones siguientes.
//
// Reto: agrega un campo "edad" de tipo number y un botón que vacíe el formulario.
import { JsonPipe } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-ngmodel',
  imports: [FormsModule, JsonPipe],
  template: `
    <label>Nombre <input name="nombre" [(ngModel)]="nombre" /></label>

    <label>
      Comentario
      <textarea
        name="comentario"
        rows="2"
        [(ngModel)]="comentario"
        style="display: block; width: 100%"
      ></textarea>
    </label>

    <label>
      País
      <select name="pais" [(ngModel)]="pais">
        <option value="mx">México</option>
        <option value="es">España</option>
        <option value="ar">Argentina</option>
        <option value="co">Colombia</option>
      </select>
    </label>

    <fieldset>
      <legend>Nivel</legend>
      @for (opcion of niveles; track opcion) {
        <label style="display: inline-block; margin-right: 1rem">
          <input type="radio" name="nivel" [value]="opcion" [(ngModel)]="nivel" /> {{ opcion }}
        </label>
      }
    </fieldset>

    <label>
      <input type="checkbox" name="noticias" [(ngModel)]="noticias" /> Quiero recibir noticias
    </label>

    <button type="button" class="secundario" (click)="nombre.set('Ana')">
      Poner "Ana" desde el código
    </button>

    <p>Los datos en este momento:</p>
    <pre>{{ datos() | json }}</pre>
  `,
})
export class FormulariosNgModel {
  readonly niveles = ['principiante', 'intermedio', 'avanzado'];

  readonly nombre = signal('');
  readonly comentario = signal('');
  readonly pais = signal('mx');
  readonly nivel = signal('principiante');
  readonly noticias = signal(false);

  readonly datos = computed(() => ({
    nombre: this.nombre(),
    comentario: this.comentario(),
    pais: this.pais(),
    nivel: this.nivel(),
    noticias: this.noticias(),
  }));
}
