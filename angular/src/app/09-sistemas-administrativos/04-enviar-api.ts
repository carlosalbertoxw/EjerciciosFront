// Enviar datos a una API
// ----------------------
// En la sección 05 pedimos datos con http.get(). Para MODIFICARLOS, HttpClient
// tiene un método por cada acción. Lo más habitual en una API:
//
//   Acción       Método                      Dirección   Cuerpo
//   Listar       http.get(url)               /posts      —
//   Crear        http.post(url, datos)       /posts      los datos, sin id
//   Actualizar   http.put(url, datos)        /posts/1    el registro completo
//   Eliminar     http.delete(url)            /posts/1    —
//
// Angular convierte los datos a JSON por ti. Recuerda: la petición NO sale hasta
// que alguien llama a subscribe().
//
// Mientras se guarda, los botones se desactivan: así un doble clic no crea dos
// registros. Y la tabla se actualiza DESPUÉS de que el servidor confirme: si
// falla, el usuario sigue viendo los datos reales.
//
// API de pruebas: https://jsonplaceholder.typicode.com (necesita internet).
// Responde como una de verdad pero NO guarda nada: al recargar, todo vuelve a
// estar como al principio.
//
// Reto: agrega un botón "Reintentar" que aparezca solo si falla la carga inicial.
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { finalize, Observable } from 'rxjs';

interface Publicacion {
  id: number;
  title: string;
  body: string;
  local?: boolean; // creada aquí: la API de pruebas no la conoce
}

interface Mensaje {
  tipo: 'exito' | 'error';
  texto: string;
}

const API = 'https://jsonplaceholder.typicode.com';

@Component({
  selector: 'app-enviar-api',
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="formulario" (ngSubmit)="guardar()" class="tarjeta">
      <h3>{{ editando() ? 'Editar publicación' : 'Nueva publicación' }}</h3>
      <div class="campos">
        <label>Título <input formControlName="title" /></label>
        <label>Texto <input formControlName="body" /></label>
      </div>
      <div class="fila">
        <button type="submit" [disabled]="ocupado()">
          {{ ocupado() ? 'Enviando...' : 'Guardar' }}
        </button>
        @if (editando()) {
          <button type="button" class="secundario" [disabled]="ocupado()" (click)="limpiar()">
            Cancelar
          </button>
        }
        <label>
          <input
            type="checkbox"
            [checked]="simularError()"
            (change)="simularError.set(!simularError())"
          />
          Simular un error
        </label>
      </div>
    </form>

    <!-- role="status" hace que los lectores de pantalla lean el mensaje al aparecer. -->
    <div role="status">
      @if (mensaje(); as mensaje) {
        <p [class]="mensaje.tipo">{{ mensaje.texto }}</p>
      }
    </div>

    @if (cargando()) {
      <p>Cargando publicaciones...</p>
    } @else {
      <div class="tabla-contenedor">
        <table class="tabla">
          <caption>
            Publicaciones
          </caption>
          <thead>
            <tr>
              <th scope="col">Título</th>
              <th scope="col">Acciones</th>
            </tr>
          </thead>
          <tbody>
            @for (publicacion of publicaciones(); track publicacion.id) {
              <tr>
                <td>{{ publicacion.title }}</td>
                <td class="acciones">
                  @if (publicacion.local) {
                    <span class="insignia">Solo en esta página</span>
                  } @else {
                    <button
                      type="button"
                      class="secundario"
                      [disabled]="ocupado()"
                      [attr.aria-label]="'Editar ' + publicacion.title"
                      (click)="editar(publicacion)"
                    >
                      Editar
                    </button>
                    <button
                      type="button"
                      class="peligro"
                      [disabled]="ocupado()"
                      [attr.aria-label]="'Eliminar ' + publicacion.title"
                      (click)="eliminar(publicacion)"
                    >
                      Eliminar
                    </button>
                  }
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    }
  `,
})
export class EnviarApi implements OnInit {
  private readonly http = inject(HttpClient);
  private readonly destroyRef = inject(DestroyRef);

  readonly publicaciones = signal<Publicacion[]>([]);
  readonly editando = signal<Publicacion | null>(null);
  readonly cargando = signal(true);
  readonly ocupado = signal(false);
  readonly mensaje = signal<Mensaje | null>(null);
  readonly simularError = signal(false);

  protected readonly formulario = inject(NonNullableFormBuilder).group({
    title: ['', Validators.required],
    body: ['', Validators.required],
  });

  ngOnInit() {
    this.http
      .get<Publicacion[]>(`${API}/posts?_limit=4`)
      .pipe(
        finalize(() => this.cargando.set(false)),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe({
        next: (lista) => this.publicaciones.set(lista),
        error: (error) => this.avisarError('No se pudo cargar', error),
      });
  }

  editar(publicacion: Publicacion) {
    this.editando.set(publicacion);
    this.formulario.reset(publicacion);
  }

  limpiar() {
    this.editando.set(null);
    this.formulario.reset();
  }

  guardar() {
    if (this.formulario.invalid) {
      this.mensaje.set({ tipo: 'error', texto: 'Completa el título y el texto.' });
      return;
    }
    const datos = this.formulario.getRawValue();
    const actual = this.editando();

    if (actual) {
      const peticion = this.http.put<Publicacion>(this.url(actual.id), { ...actual, ...datos });
      this.ejecutar(peticion, 'Cambios guardados.', (guardada) => {
        this.publicaciones.update((lista) =>
          lista.map((p) => (p.id === guardada.id ? guardada : p)),
        );
        this.limpiar();
      });
    } else {
      const peticion = this.http.post<Publicacion>(this.url(), datos);
      this.ejecutar(peticion, 'Publicación creada.', (creada) => {
        // Una API real devuelve un id nuevo cada vez. Esta siempre responde 101 y
        // no guarda el registro: le ponemos un id propio y lo marcamos como local.
        const nueva = { ...creada, id: Date.now(), local: true };
        this.publicaciones.update((lista) => [nueva, ...lista]);
        this.limpiar();
      });
    }
  }

  eliminar(publicacion: Publicacion) {
    if (!window.confirm(`¿Eliminar "${publicacion.title}"?`)) return;
    this.ejecutar(this.http.delete(this.url(publicacion.id)), 'Publicación eliminada.', () => {
      this.publicaciones.update((lista) => lista.filter((p) => p.id !== publicacion.id));
      // Si justo se estaba editando, vaciamos el formulario.
      if (this.editando()?.id === publicacion.id) this.limpiar();
    });
  }

  private url(id?: number) {
    const base = `${API}/${this.simularError() ? 'no-existe' : 'posts'}`;
    return id === undefined ? base : `${base}/${id}`;
  }

  // Crear, actualizar y eliminar siguen los mismos pasos: bloquear los botones,
  // hacer la petición, avisar del resultado y desbloquear pase lo que pase
  // (finalize se ejecuta tanto si sale bien como si falla).
  //
  // Aquí no usamos takeUntilDestroyed: si el usuario cambia de página justo
  // después de guardar, no queremos cancelar el guardado.
  private ejecutar<T>(peticion: Observable<T>, exito: string, alTerminar: (dato: T) => void) {
    this.ocupado.set(true);
    this.mensaje.set(null);
    peticion.pipe(finalize(() => this.ocupado.set(false))).subscribe({
      next: (dato) => {
        alTerminar(dato);
        this.mensaje.set({ tipo: 'exito', texto: exito });
      },
      error: (error) => this.avisarError('No se pudo completar', error),
    });
  }

  private avisarError(texto: string, error: HttpErrorResponse) {
    // status es 0 cuando ni siquiera hubo respuesta (por ejemplo, sin internet).
    const motivo = error.status === 0 ? 'sin conexión' : `el servidor respondió ${error.status}`;
    this.mensaje.set({ tipo: 'error', texto: `${texto}: ${motivo}` });
  }
}
