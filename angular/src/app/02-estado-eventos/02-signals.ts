// Signals: datos que cambian
// --------------------------
// Un SIGNAL es una caja que guarda un valor y avisa a Angular cuando cambia,
// para que actualice solo las partes de la pantalla que lo usan.
//
//     contador = signal(0);            // crear con un valor inicial
//     contador()                       // LEER: se llama como una función
//     contador.set(5);                 // CAMBIAR por un valor nuevo
//     contador.update((n) => n + 1);   // CAMBIAR a partir del valor anterior
//
// En la plantilla también se lee con paréntesis: {{ contador() }}
//
// Desde Angular 22 los componentes se actualizan de forma eficiente
// (estrategia OnPush): guarda en signals los datos que cambian y que se
// muestran, y la pantalla siempre estará al día.
//
// Reto: impide que el contador baje de 0 y agrega un botón "−3".
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-signals',
  template: `
    <h3>Contador: {{ contador() }}</h3>
    <div class="fila">
      <button type="button" (click)="restar()">−1</button>
      <button type="button" (click)="sumar()">+1</button>
      <button type="button" (click)="sumarTres()">+3</button>
      <button type="button" class="secundario" (click)="contador.set(0)">Reiniciar</button>
    </div>

    <label>
      ¿Cómo te llamas?
      <input [value]="nombre()" (input)="cambiarNombre($event)" />
    </label>
    <p>{{ nombre() ? 'Hola, ' + nombre() : 'Escribe tu nombre arriba.' }}</p>
  `,
})
export class Signals {
  readonly contador = signal(0);
  readonly nombre = signal('');

  sumar() {
    this.contador.update((n) => n + 1);
  }

  restar() {
    this.contador.update((n) => n - 1);
  }

  sumarTres() {
    // Cada update recibe el valor ya actualizado por el anterior.
    this.contador.update((n) => n + 1);
    this.contador.update((n) => n + 1);
    this.contador.update((n) => n + 1);
  }

  cambiarNombre(evento: Event) {
    this.nombre.set((evento.target as HTMLInputElement).value);
  }
}
