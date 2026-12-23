// Pruebas automáticas de componentes
// ----------------------------------
// Una prueba es código que usa tu componente como lo haría una persona
// (busca un botón, hace clic, lee el texto) y comprueba el resultado. Así
// sabes que sigue funcionando después de cada cambio, sin probar a mano.
//
// Herramientas (ya incluidas al crear el proyecto con el CLI):
//   - Vitest: ejecuta las pruebas.                       npm test
//   - TestBed: crea el componente dentro de un pequeño entorno de Angular.
//
// Las pruebas van en un archivo .spec.ts al lado del componente. Las de este
// están en src/app/11-pruebas/01-contador.spec.ts. Ábrelo y ejecuta: npm test
// Prueba a romper el componente (por ejemplo, que sume 2) y vuelve a ejecutarlas.
import { Component, input, linkedSignal } from '@angular/core';

@Component({
  selector: 'app-contador',
  template: `
    <div class="fila">
      <button type="button" [disabled]="valor() === 0" (click)="restar()">Restar</button>
      <output aria-label="valor">{{ valor() }}</output>
      <button type="button" (click)="sumar()">Sumar</button>
    </div>
  `,
})
export class Contador {
  readonly inicial = input(0);
  // linkedSignal: un signal que se puede cambiar, pero empieza (y se
  // reinicia) con el valor del input "inicial".
  readonly valor = linkedSignal(() => this.inicial());

  sumar() {
    this.valor.update((v) => v + 1);
  }

  restar() {
    this.valor.update((v) => Math.max(0, v - 1));
  }
}
