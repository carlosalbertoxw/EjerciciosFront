// Estilos
// -------
// Dónde poner los estilos en Angular:
//
// 1. Estilos globales (src/styles.css): afectan a toda la aplicación.
//
// 2. Estilos del componente (styles: `...` o styleUrl: './archivo.css'):
//    Angular los ENCAPSULA, es decir, solo afectan a la plantilla de este
//    componente. Puedes usar nombres de clase sencillos sin miedo a chocar con
//    otros componentes. Inspecciona el HTML (F12) y verás atributos como
//    _ngcontent-xxx que Angular añade para lograrlo.
//
// 3. :host se refiere al propio elemento del componente (<app-estilos>).
//
// Clases y estilos dinámicos:
//     [class.activa]="condicion"                 una clase
//     [class]="{ activa: a, grande: b }"         varias a la vez con un objeto
//     [style.width.%]="progreso()"               un estilo con unidad
//
// Si en código antiguo ves [ngClass] o [ngStyle], hacen lo mismo que [class] y [style].
//
// Reto: haz que la barra se vea azul solo cuando el progreso llegue a 100 %.
import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-estilos',
  template: `
    <div class="tarjeta" [class]="{ activa: activa(), grande: grande() }">
      <p>Clases aplicadas: {{ clases() }}</p>
      <div class="fila">
        <button type="button" (click)="activa.set(!activa())">Alternar "activa"</button>
        <button type="button" (click)="grande.set(!grande())">Alternar "grande"</button>
      </div>
    </div>

    <label>
      Progreso: {{ progreso() }} %
      <input
        type="range"
        min="0"
        max="100"
        [value]="progreso()"
        (input)="cambiarProgreso($event)"
      />
    </label>
    <div class="barra">
      <div
        class="relleno"
        [style.width.%]="progreso()"
        [style.background]="progreso() < 50 ? '#f59e0b' : '#16a34a'"
      ></div>
    </div>
  `,
  styles: `
    :host {
      display: block;
    }
    .tarjeta {
      border: 2px solid #cbd5e1;
      transition: all 0.2s;
    }
    .activa {
      border-color: #2563eb;
      background: #eff6ff;
    }
    .grande {
      font-size: 1.25rem;
    }
    input[type='range'] {
      display: block;
      width: 100%;
    }
    .barra {
      height: 14px;
      background: #e5e7eb;
      border-radius: 7px;
      overflow: hidden;
    }
    .relleno {
      height: 100%;
      transition: width 0.2s;
    }
  `,
})
export class Estilos {
  readonly activa = signal(false);
  readonly grande = signal(false);
  readonly progreso = signal(40);
  readonly clases = computed(() =>
    ['tarjeta', this.activa() && 'activa', this.grande() && 'grande'].filter(Boolean).join(' '),
  );

  cambiarProgreso(evento: Event) {
    this.progreso.set(Number((evento.target as HTMLInputElement).value));
  }
}
