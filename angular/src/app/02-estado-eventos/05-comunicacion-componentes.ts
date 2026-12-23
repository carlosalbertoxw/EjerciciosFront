// Comunicación entre componentes: input, output y model
// -----------------------------------------------------
// - input():  datos del PADRE al HIJO        <app-hijo [votos]="3" />
// - output(): el HIJO avisa al PADRE         <app-hijo (votar)="sumarVoto()" />
//     En el hijo:  votar = output();   y para avisar:  this.votar.emit();
//     Se puede enviar un dato: output<string>() y emit('texto'); el padre lo
//     recibe como $event.
// - model():  un valor que comparten los dos y ambos pueden cambiar
//   (enlace de dos direcciones, "banana in a box"):  <app-hijo [(valor)]="x" />
//
// Si dos hermanos necesitan el mismo dato, se guarda en el padre común y se
// reparte a los dos ("levantar el estado").
//
// Reto: agrega un botón que ponga los votos en 0 y muestra qué opción va ganando.
import { Component, computed, input, model, output, signal } from '@angular/core';

@Component({
  selector: 'app-opcion',
  template: `
    <div class="tarjeta fila">
      <strong style="flex: 1">{{ nombre() }}</strong>
      <span>{{ votos() }} votos</span>
      <!-- El hijo no cambia los votos: solo avisa al padre. -->
      <button type="button" (click)="votar.emit(nombre())">Votar</button>
    </div>
  `,
})
export class Opcion {
  readonly nombre = input.required<string>();
  readonly votos = input.required<number>();
  readonly votar = output<string>();
}

@Component({
  selector: 'app-estrellas',
  template: `
    @for (n of [1, 2, 3, 4, 5]; track n) {
      <button
        type="button"
        class="secundario"
        [attr.aria-label]="n + ' estrellas'"
        (click)="valor.set(n)"
      >
        {{ n <= valor() ? '★' : '☆' }}
      </button>
    }
  `,
})
export class Estrellas {
  // model() es como un input que el hijo también puede modificar.
  readonly valor = model(0);
}

@Component({
  selector: 'app-comunicacion-componentes',
  imports: [Opcion, Estrellas],
  template: `
    <h3>¿Qué quieres aprender primero?</h3>
    @for (nombre of nombres; track nombre) {
      <app-opcion [nombre]="nombre" [votos]="votos()[nombre]" (votar)="sumarVoto($event)" />
    }
    <p class="concepto">Total de votos: {{ total() }}</p>

    <h3>Enlace de dos direcciones con model()</h3>
    <app-estrellas [(valor)]="puntuacion" />
    <p>
      Puntuación en el padre: {{ puntuacion() }}
      <button type="button" class="secundario" (click)="puntuacion.set(0)">
        Borrar desde el padre
      </button>
    </p>
  `,
})
export class ComunicacionComponentes {
  readonly nombres = ['React', 'Angular', 'Vue'];
  readonly votos = signal<Record<string, number>>({ React: 0, Angular: 0, Vue: 0 });
  readonly total = computed(() => Object.values(this.votos()).reduce((suma, n) => suma + n, 0));
  readonly puntuacion = signal(3);

  sumarVoto(nombre: string) {
    this.votos.update((votos) => ({ ...votos, [nombre]: votos[nombre] + 1 }));
  }
}
