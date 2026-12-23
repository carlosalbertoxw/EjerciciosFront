// Ventanas modales y avisos
// -------------------------
// Una ventana MODAL se abre encima de la página y bloquea lo de atrás hasta que
// se cierra. Se usa para formularios cortos y para confirmar acciones delicadas.
//
// El navegador ya trae una: la etiqueta <dialog>. Al abrirla con showModal():
//   - oscurece el fondo (en CSS se cambia con ::backdrop),
//   - mantiene el foco del teclado dentro de la ventana,
//   - se cierra con la tecla Esc y devuelve el foco al botón que la abrió.
//
// showModal() y close() son funciones del elemento del DOM, no propiedades. Por
// eso hacen falta viewChild() para llegar al elemento y afterRenderEffect(), que
// es como effect() pero se ejecuta con la pantalla ya dibujada.
//
// Un AVISO (o "toast") es un mensaje breve que confirma lo que pasó y desaparece
// solo. Los avisos viven en un servicio: cualquier componente puede mostrar uno.
//
// Modal, ListaAvisos y AvisosServicio se exportan porque el proyecto CRUD
// (sección 10) los reutiliza.
//
// Reto: agrega un botón "Renombrar" que abra una ventana con el nombre actual.
import {
  afterRenderEffect,
  Component,
  ElementRef,
  inject,
  Injectable,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';

@Component({
  selector: 'app-modal',
  template: `
    <!-- (close) también se ejecuta con la tecla Esc: así el padre siempre se entera. -->
    <dialog #dialogo class="modal" [attr.aria-label]="titulo()" (close)="cerrar.emit()">
      <h3>{{ titulo() }}</h3>
      <ng-content />
    </dialog>
  `,
})
export class Modal {
  readonly abierto = input.required<boolean>();
  readonly titulo = input.required<string>();
  readonly cerrar = output();

  private readonly dialogo = viewChild.required<ElementRef<HTMLDialogElement>>('dialogo');

  constructor() {
    afterRenderEffect(() => {
      const dialogo = this.dialogo().nativeElement;
      if (this.abierto() && !dialogo.open) dialogo.showModal();
      if (!this.abierto() && dialogo.open) dialogo.close();
    });
  }
}

interface Aviso {
  id: number;
  texto: string;
  tipo: 'exito' | 'fallo';
}

const DURACION = 4000; // milisegundos

// Sin providedIn: cada lección lo declara en sus "providers" y tiene sus propios
// avisos. En una aplicación real usarías providedIn: 'root' para tener una sola lista.
@Injectable()
export class AvisosServicio {
  private readonly _avisos = signal<Aviso[]>([]);
  readonly avisos = this._avisos.asReadonly();
  private ultimoId = 0;

  mostrar(texto: string, tipo: Aviso['tipo'] = 'exito') {
    const id = ++this.ultimoId;
    this._avisos.update((lista) => [...lista, { id, texto, tipo }]);
    setTimeout(() => this.cerrar(id), DURACION);
  }

  cerrar(id: number) {
    this._avisos.update((lista) => lista.filter((aviso) => aviso.id !== id));
  }
}

@Component({
  selector: 'app-lista-avisos',
  template: `
    <div class="avisos" role="status">
      @for (aviso of servicio.avisos(); track aviso.id) {
        <div class="aviso" [class.fallo]="aviso.tipo === 'fallo'">
          {{ aviso.texto }}
          <button type="button" aria-label="Cerrar aviso" (click)="servicio.cerrar(aviso.id)">
            ✕
          </button>
        </div>
      }
    </div>
  `,
})
export class ListaAvisos {
  protected readonly servicio = inject(AvisosServicio);
}

@Component({
  selector: 'app-modales-avisos',
  imports: [Modal, ListaAvisos],
  providers: [AvisosServicio],
  template: `
    <button type="button" (click)="creando.set(true)">Nueva categoría</button>

    <div class="tabla-contenedor">
      <table class="tabla">
        <caption>
          Categorías
        </caption>
        <thead>
          <tr>
            <th scope="col">Nombre</th>
            <th scope="col">Acciones</th>
          </tr>
        </thead>
        <tbody>
          @for (categoria of categorias(); track categoria) {
            <tr>
              <td>{{ categoria }}</td>
              <td class="acciones">
                <button
                  type="button"
                  class="peligro"
                  [attr.aria-label]="'Eliminar ' + categoria"
                  (click)="porEliminar.set(categoria)"
                >
                  Eliminar
                </button>
              </td>
            </tr>
          }
        </tbody>
      </table>
    </div>

    <app-modal [abierto]="creando()" titulo="Nueva categoría" (cerrar)="creando.set(false)">
      <!-- Con @if el formulario solo existe mientras está abierta: empieza limpio
           cada vez. -->
      @if (creando()) {
        <form (submit)="crear($event, campo.value)">
          <label>Nombre <input #campo name="nombre" required /></label>
          <div class="fila">
            <button type="submit">Crear</button>
            <button type="button" class="secundario" (click)="creando.set(false)">Cancelar</button>
          </div>
        </form>
      }
    </app-modal>

    <!-- Confirmar: di QUÉ se va a eliminar y usa verbos claros en los botones
         ("Sí, eliminar" se entiende mejor que "Aceptar"). -->
    <app-modal
      [abierto]="porEliminar() !== null"
      titulo="Eliminar categoría"
      (cerrar)="porEliminar.set(null)"
    >
      @if (porEliminar(); as categoria) {
        <p>
          ¿Seguro que quieres eliminar <strong>{{ categoria }}</strong>? No se puede deshacer.
        </p>
        <div class="fila">
          <button type="button" class="secundario" (click)="porEliminar.set(null)">Cancelar</button>
          <button type="button" class="peligro" (click)="eliminar(categoria)">Sí, eliminar</button>
        </div>
      }
    </app-modal>

    <app-lista-avisos />
  `,
})
export class ModalesAvisos {
  private readonly avisos = inject(AvisosServicio);

  readonly categorias = signal(['Papelería', 'Limpieza', 'Cómputo']);
  readonly creando = signal(false);
  readonly porEliminar = signal<string | null>(null);

  crear(evento: Event, texto: string) {
    evento.preventDefault(); // evita que el navegador recargue la página
    const nombre = texto.trim();
    if (nombre === '') return;
    if (this.categorias().includes(nombre)) {
      this.avisos.mostrar(`"${nombre}" ya existe.`, 'fallo');
    } else {
      this.categorias.update((lista) => [...lista, nombre]);
      this.avisos.mostrar(`Categoría "${nombre}" creada.`);
    }
    this.creando.set(false);
  }

  eliminar(categoria: string) {
    this.categorias.update((lista) => lista.filter((c) => c !== categoria));
    this.avisos.mostrar(`Categoría "${categoria}" eliminada.`);
    this.porEliminar.set(null);
  }
}
