// Plantillas: interpolación y enlaces (binding)
// ---------------------------------------------
// La plantilla es HTML con algunos añadidos para conectar con la clase:
//
// - Interpolación {{ expresión }}: muestra un valor como texto.
//     <p>{{ usuario.nombre }}</p>    <p>{{ precio * 2 }}</p>
//
// - Enlace de propiedad [propiedad]="expresión": asigna un valor a una
//   propiedad del elemento. Sin corchetes, el valor sería un texto fijo.
//     <img [src]="foto" />    <button [disabled]="cargando">
//
// - Enlace de atributo [attr.nombre]: para atributos que no son propiedades
//   del DOM, como aria-label o colspan.
//
// - Enlace de clase y estilo:
//     [class.activa]="condición"   añade/quita una clase
//     [style.width.px]="ancho"     un estilo con su unidad
//
// Las expresiones de la plantilla son como JavaScript, pero más limitadas:
// no se puede asignar (=), ni usar new, ni acceder a window.
//
// Reto: agrega una ciudad al usuario y muéstrala. Después muestra cuántas aficiones tiene.
import { Component } from '@angular/core';

@Component({
  selector: 'app-plantillas',
  template: `
    <p>Nombre: {{ usuario.nombre }}</p>
    <p>Dentro de 5 años tendrá {{ usuario.edad + 5 }} años.</p>
    <p>En mayúsculas: {{ usuario.nombre.toUpperCase() }}</p>
    <p>Le gusta {{ usuario.aficiones.join(', ') }}.</p>

    <p>
      <input aria-label="Nombre" [value]="usuario.nombre" [disabled]="soloLectura" />
      <button
        type="button"
        [attr.aria-label]="'Editar a ' + usuario.nombre"
        [disabled]="soloLectura"
      >
        ✏️
      </button>
    </p>

    <p class="tarjeta" [class.destacada]="usuario.premium">
      Esta tarjeta tiene la clase "destacada" porque usuario.premium es true.
    </p>

    <div class="barra">
      <div class="relleno" [style.width.%]="progreso" [style.background]="colorProgreso"></div>
    </div>
    <p class="concepto">Progreso: {{ progreso }} %</p>
  `,
  // Estilos de este componente: no afectan al resto de la aplicación.
  styles: `
    .destacada {
      border-color: #f59e0b;
      background: #fffbeb;
    }
    .barra {
      height: 14px;
      background: #e5e7eb;
      border-radius: 7px;
      overflow: hidden;
    }
    .relleno {
      height: 100%;
    }
  `,
})
export class Plantillas {
  usuario = { nombre: 'Ana', edad: 28, premium: true, aficiones: ['leer', 'correr', 'programar'] };
  soloLectura = true;
  progreso = 65;
  colorProgreso = '#16a34a';
}
