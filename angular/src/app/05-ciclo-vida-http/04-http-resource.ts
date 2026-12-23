// httpResource: peticiones que se repiten solas
// ---------------------------------------------
// En la lección anterior teníamos que crear a mano los signals de cargando,
// error y datos, y volver a pedir los datos cuando algo cambiaba.
// httpResource() hace todo eso por ti:
//
//     usuario = httpResource<Usuario>(() => `${API}/users/${this.id()}`);
//
// - La función devuelve la URL. Como lee el signal id(), cada vez que id
//   cambia se hace una petición nueva (y se cancela la anterior si no terminó).
// - Si la función devuelve undefined, no se hace ninguna petición.
// - El resultado se lee con signals:
//     usuario.value()      los datos (undefined mientras no lleguen)
//     usuario.isLoading()  true mientras carga
//     usuario.error()      el error, si lo hubo
//     usuario.hasValue()   true si hay datos
//     usuario.reload()     vuelve a pedirlos
//
// API de pruebas: https://jsonplaceholder.typicode.com (necesita internet).
//
// Reto: muestra debajo las publicaciones del usuario (/posts?userId=1) con otro
// httpResource.
import { httpResource } from '@angular/common/http';
import { Component, signal } from '@angular/core';

interface Usuario {
  id: number;
  name: string;
  email: string;
  phone: string;
  website: string;
  company: { name: string };
}

const API = 'https://jsonplaceholder.typicode.com';

@Component({
  selector: 'app-http-resource',
  template: `
    <div class="fila">
      <button
        type="button"
        class="secundario"
        aria-label="Usuario anterior"
        [disabled]="id() <= 1"
        (click)="id.set(id() - 1)"
      >
        ←
      </button>
      <span>Usuario {{ id() }} de 10</span>
      <button
        type="button"
        class="secundario"
        aria-label="Usuario siguiente"
        [disabled]="id() >= 10"
        (click)="id.set(id() + 1)"
      >
        →
      </button>
      <button type="button" (click)="usuario.reload()">Recargar</button>
    </div>

    @if (usuario.isLoading()) {
      <p>Cargando...</p>
    } @else if (usuario.error()) {
      <p class="error">No se pudo cargar el usuario.</p>
    } @else if (usuario.hasValue()) {
      <div class="tarjeta">
        <h3>{{ usuario.value().name }}</h3>
        <p>✉️ {{ usuario.value().email }} · ☎️ {{ usuario.value().phone }}</p>
        <p class="concepto">
          Trabaja en {{ usuario.value().company.name }} — {{ usuario.value().website }}
        </p>
      </div>
    }
  `,
})
export class HttpResourceLeccion {
  readonly id = signal(1);
  readonly usuario = httpResource<Usuario>(() => `${API}/users/${this.id()}`);
}
