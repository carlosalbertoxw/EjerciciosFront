// Pedir datos a una API con HttpClient
// ------------------------------------
// HttpClient es el servicio de Angular para hablar con un servidor. Se activa
// una vez con provideHttpClient() en app.config.ts y se pide con inject():
//
//     private readonly http = inject(HttpClient);
//     this.http.get<Usuario[]>(url).subscribe({ next, error });
//
// get() devuelve un Observable (de la librería RxJS): la petición NO se hace
// hasta que alguien se suscribe con subscribe(). Al llegar la respuesta se
// ejecuta "next"; si falla, "error". La respuesta ya viene convertida de JSON.
//
// Casi siempre hay tres estados que mostrar: cargando, error y datos.
// unsubscribe() cancela una petición en curso, y takeUntilDestroyed() la cancela
// sola si el componente desaparece antes de que llegue la respuesta.
//
// API de pruebas: https://jsonplaceholder.typicode.com (necesita internet).
//
// Reto: agrega un campo que filtre por nombre los usuarios ya cargados.
import { HttpClient } from '@angular/common/http';
import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Subscription } from 'rxjs';

interface Usuario {
  id: number;
  name: string;
  email: string;
}

const API = 'https://jsonplaceholder.typicode.com';

@Component({
  selector: 'app-http-client',
  template: `
    <div class="fila">
      <button type="button" (click)="cargar()">Recargar</button>
      <label>
        <input type="checkbox" [checked]="simularError()" (change)="alternarError()" />
        Simular un error
      </label>
    </div>

    @if (cargando()) {
      <p>Cargando usuarios...</p>
    } @else if (error()) {
      <p class="error">No se pudieron cargar los usuarios: {{ error() }}</p>
    } @else {
      <ul>
        @for (usuario of usuarios(); track usuario.id) {
          <li>
            <strong>{{ usuario.name }}</strong> <span class="concepto">— {{ usuario.email }}</span>
          </li>
        }
      </ul>
    }
  `,
})
export class HttpClientLeccion implements OnInit {
  private readonly http = inject(HttpClient);
  private readonly destroyRef = inject(DestroyRef);

  readonly usuarios = signal<Usuario[]>([]);
  readonly cargando = signal(false);
  readonly error = signal<string | null>(null);
  readonly simularError = signal(false);
  private peticion?: Subscription;

  ngOnInit() {
    this.cargar();
  }

  alternarError() {
    this.simularError.set(!this.simularError());
    this.cargar();
  }

  cargar() {
    const url = this.simularError() ? `${API}/no-existe` : `${API}/users`;
    this.cargando.set(true);
    this.error.set(null);

    // Si había una petición sin terminar, la cancelamos: solo nos interesa la última.
    this.peticion?.unsubscribe();
    this.peticion = this.http
      .get<Usuario[]>(url)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (usuarios) => {
          this.usuarios.set(usuarios);
          this.cargando.set(false);
        },
        error: (err) => {
          this.error.set(err.message);
          this.cargando.set(false);
        },
      });
  }
}
