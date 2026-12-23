// RxJS y Observables
// ------------------
// Un Observable es un flujo de valores que llegan con el tiempo: clics,
// teclas pulsadas, respuestas de un servidor, un temporizador... Angular usa
// la librería RxJS en HttpClient, en el router y en los formularios reactivos.
//
// - Se transforma con operadores dentro de pipe():
//     map (cambiar cada valor), filter (dejar pasar algunos),
//     debounceTime (esperar a que el usuario deje de escribir),
//     distinctUntilChanged (ignorar valores repetidos)...
// - Para recibir los valores hay que suscribirse. La forma más cómoda en un
//   componente es convertirlo en signal con toSignal(): Angular se suscribe
//   y cancela la suscripción solo cuando el componente desaparece.
//
// Regla práctica: signals para el ESTADO (lo que se muestra) y RxJS para
// EVENTOS que ocurren en el tiempo y hay que combinar o esperar.
//
// Reto: usa filter para ignorar las búsquedas de una sola letra.
import { Component, computed } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged, filter, interval, map, take } from 'rxjs';

const PALABRAS = [
  'angular',
  'componente',
  'servicio',
  'signal',
  'observable',
  'plantilla',
  'directiva',
  'pipe',
  'ruta',
  'formulario',
  'inyección',
  'módulo',
  'prueba',
];

@Component({
  selector: 'app-rxjs',
  imports: [ReactiveFormsModule],
  template: `
    <h3>Un temporizador transformado</h3>
    <p>
      interval(1000) → filter (solo pares) → map (×10) → take(10):
      <strong>{{ temporizador() }}</strong>
    </p>

    <h3>Buscador con debounceTime</h3>
    <input
      aria-label="Buscar palabra"
      [formControl]="busqueda"
      placeholder="Escribe: an, pi, ru..."
    />
    <p class="concepto">Se busca 400 ms después de que dejas de escribir: "{{ termino() }}"</p>
    <ul>
      @for (palabra of resultados(); track palabra) {
        <li>{{ palabra }}</li>
      } @empty {
        <li>Sin resultados.</li>
      }
    </ul>
  `,
})
export class Rxjs {
  // 0, 1, 2, 3... cada segundo → solo los pares → multiplicados por 10 → los 10 primeros.
  readonly temporizador = toSignal(
    interval(1000).pipe(
      filter((n) => n % 2 === 0),
      map((n) => n * 10),
      take(10),
    ),
    { initialValue: 0 },
  );

  readonly busqueda = new FormControl('', { nonNullable: true });

  // valueChanges es un Observable con cada valor que se escribe en el input.
  readonly termino = toSignal(
    this.busqueda.valueChanges.pipe(
      debounceTime(400),
      map((texto) => texto.trim().toLowerCase()),
      distinctUntilChanged(),
    ),
    { initialValue: '' },
  );

  // Simulamos la búsqueda filtrando una lista (en una app real sería una petición HTTP).
  readonly resultados = computed(() => PALABRAS.filter((p) => p.includes(this.termino())));
}
