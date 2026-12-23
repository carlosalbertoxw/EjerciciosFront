// Ciclo de vida de un componente
// ------------------------------
// Un componente NACE (se crea y se dibuja), VIVE (se actualiza) y MUERE (se
// quita de la página). Angular te deja ejecutar código en esos momentos:
//
// - constructor:      se crea la clase. Aquí aún no llegaron los inputs.
// - ngOnInit():       los inputs ya tienen valor. Buen sitio para empezar a
//                     cargar datos o arrancar temporizadores.
// - afterNextRender(): después de que el HTML está en la página (para medir
//                     elementos o usar librerías que tocan el DOM).
// - ngOnDestroy():    justo antes de que el componente desaparezca. Aquí se
//                     LIMPIA: detener temporizadores, cancelar suscripciones...
//
// Alternativa moderna a ngOnDestroy: inject(DestroyRef).onDestroy(() => ...).
//
// Abre la consola (F12) y oculta/muestra el reloj.
//
// Reto: agrega al reloj un input "formato" para elegir "shortTime" o "mediumTime".
import {
  afterNextRender,
  Component,
  DestroyRef,
  inject,
  OnDestroy,
  OnInit,
  signal,
} from '@angular/core';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-reloj',
  imports: [DatePipe],
  template: `<p style="font-size: 1.5rem">{{ hora() | date: 'mediumTime' }}</p>`,
})
export class Reloj implements OnInit, OnDestroy {
  readonly hora = signal(new Date());
  private intervalo?: ReturnType<typeof setInterval>;

  constructor() {
    console.log('Reloj: constructor');
    afterNextRender(() => console.log('Reloj: ya está dibujado en la página'));
    inject(DestroyRef).onDestroy(() => console.log('Reloj: DestroyRef avisa que se destruye'));
  }

  ngOnInit() {
    console.log('Reloj: ngOnInit → inicio el temporizador');
    this.intervalo = setInterval(() => this.hora.set(new Date()), 1000);
  }

  ngOnDestroy() {
    // Sin esta limpieza, el temporizador seguiría funcionando aunque el reloj
    // ya no estuviera en pantalla.
    console.log('Reloj: ngOnDestroy → detengo el temporizador');
    clearInterval(this.intervalo);
  }
}

@Component({
  selector: 'app-ciclo-vida',
  imports: [Reloj],
  template: `
    <button type="button" class="secundario" (click)="verReloj.set(!verReloj())">
      {{ verReloj() ? 'Ocultar reloj' : 'Mostrar reloj' }}
    </button>
    @if (verReloj()) {
      <app-reloj />
    }
    <p class="concepto">
      Mira la consola: cada vez que el reloj aparece o desaparece se ejecutan sus métodos.
    </p>
  `,
})
export class CicloVida {
  readonly verReloj = signal(true);
}
