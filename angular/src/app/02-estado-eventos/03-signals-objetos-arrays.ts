// Signals con objetos y arrays
// ----------------------------
// Un signal avisa de un cambio cuando recibe un valor NUEVO. Si modificas el
// objeto o el array que ya tiene (push, cambiar una propiedad...), el signal
// sigue apuntando al mismo objeto y NO avisa. Por eso se crea una copia:
//
//     persona.update((p) => ({ ...p, edad: p.edad + 1 }));   // objeto
//
//   - Agregar:   lista.update((l) => [...l, nuevo])
//   - Quitar:    lista.update((l) => l.filter((x) => x.id !== id))
//   - Modificar: lista.update((l) => l.map((x) => (x.id === id ? { ...x, cambio } : x)))
//
// A esta forma de trabajar se le llama INMUTABILIDAD.
//
// Reto: agrega un botón "−1" que quite la fruta de la lista al llegar a 0.
import { Component, signal } from '@angular/core';

interface Fruta {
  id: number;
  nombre: string;
  cantidad: number;
}

@Component({
  selector: 'app-signals-objetos-arrays',
  template: `
    <h3>Objeto</h3>
    <p>
      {{ persona().nombre }} tiene {{ persona().edad }} años.
      <button type="button" (click)="cumplirAnios()">Cumplir años</button>
    </p>

    <h3>Array</h3>
    <div class="fila">
      <!-- #campo es una variable de plantilla: da acceso al elemento <input>. -->
      <input #campo placeholder="Fruta" aria-label="Fruta nueva" (keyup.enter)="agregar(campo)" />
      <button type="button" (click)="agregar(campo)">Agregar</button>
    </div>
    <ul>
      @for (fruta of frutas(); track fruta.id) {
        <li>
          {{ fruta.nombre }} × {{ fruta.cantidad }}
          <button type="button" class="secundario" (click)="sumarUna(fruta.id)">+1</button>
          <button type="button" class="peligro" (click)="quitar(fruta.id)">Quitar</button>
        </li>
      }
    </ul>
  `,
})
export class SignalsObjetosArrays {
  readonly persona = signal({ nombre: 'Ana', edad: 28 });
  readonly frutas = signal<Fruta[]>([
    { id: 1, nombre: 'Manzana', cantidad: 1 },
    { id: 2, nombre: 'Pera', cantidad: 3 },
  ]);

  cumplirAnios() {
    this.persona.update((p) => ({ ...p, edad: p.edad + 1 }));
  }

  agregar(campo: HTMLInputElement) {
    const nombre = campo.value.trim();
    if (nombre === '') return;
    this.frutas.update((lista) => [...lista, { id: Date.now(), nombre, cantidad: 1 }]);
    campo.value = '';
  }

  quitar(id: number) {
    this.frutas.update((lista) => lista.filter((fruta) => fruta.id !== id));
  }

  sumarUna(id: number) {
    this.frutas.update((lista) =>
      lista.map((fruta) => (fruta.id === id ? { ...fruta, cantidad: fruta.cantidad + 1 } : fruta)),
    );
  }
}
