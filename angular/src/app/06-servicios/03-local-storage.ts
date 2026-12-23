// Guardar datos en el navegador con un servicio (localStorage)
// ------------------------------------------------------------
// Los signals se pierden al recargar la página. localStorage guarda texto en
// el navegador y sobrevive a recargas y cierres.
//
// Patrón:
// 1. Al crear el signal, se lee el valor guardado (o uno por defecto).
// 2. Un effect() guarda el valor cada vez que cambia.
// 3. localStorage solo guarda texto: los objetos se convierten con
//    JSON.stringify al guardar y JSON.parse al leer.
//
// Ponerlo en un servicio permite que cualquier componente use las
// preferencias sin repetir este código.
//
// Recarga la página (F5) después de escribir para comprobarlo.
//
// Reto: guarda también un color de fondo elegido con <input type="color">.
import { Component, effect, inject, Injectable, signal } from '@angular/core';

interface Preferencias {
  nota: string;
  letraGrande: boolean;
}

const CLAVE = 'angular-ejercicios:preferencias';
const POR_DEFECTO: Preferencias = { nota: '', letraGrande: false };

function leerGuardado(): Preferencias {
  try {
    return { ...POR_DEFECTO, ...JSON.parse(localStorage.getItem(CLAVE) ?? '{}') };
  } catch {
    return POR_DEFECTO; // si el texto guardado no es JSON válido
  }
}

@Injectable({ providedIn: 'root' })
export class PreferenciasServicio {
  readonly preferencias = signal<Preferencias>(leerGuardado());

  constructor() {
    effect(() => {
      localStorage.setItem(CLAVE, JSON.stringify(this.preferencias()));
    });
  }

  cambiar(cambios: Partial<Preferencias>) {
    this.preferencias.update((actual) => ({ ...actual, ...cambios }));
  }

  borrar() {
    this.preferencias.set(POR_DEFECTO);
  }
}

@Component({
  selector: 'app-local-storage',
  template: `
    <label>
      Tu nota (se guarda sola):
      <textarea
        rows="4"
        style="display: block; width: 100%"
        [style.font-size]="servicio.preferencias().letraGrande ? '1.3rem' : '1rem'"
        [value]="servicio.preferencias().nota"
        (input)="cambiarNota($event)"
      ></textarea>
    </label>

    <label>
      <input
        type="checkbox"
        [checked]="servicio.preferencias().letraGrande"
        (change)="servicio.cambiar({ letraGrande: !servicio.preferencias().letraGrande })"
      />
      Letra grande
    </label>

    <button type="button" class="peligro" (click)="servicio.borrar()">Borrar todo</button>
  `,
})
export class LocalStorage {
  protected readonly servicio = inject(PreferenciasServicio);

  cambiarNota(evento: Event) {
    this.servicio.cambiar({ nota: (evento.target as HTMLTextAreaElement).value });
  }
}
