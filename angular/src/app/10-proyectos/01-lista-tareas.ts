// Proyecto: lista de tareas
// -------------------------
// Une casi todo lo visto hasta ahora:
//   - Un servicio con el estado en signals y los métodos para cambiarlo
//   - computed() para los datos derivados (pendientes, tareas visibles)
//   - effect() para guardar en localStorage
//   - Componentes con input() y output() (ItemTarea)
//   - @for con track, @if y @empty
//   - Un formulario con ngModel
//
// Ideas para seguir practicando: editar una tarea con doble clic, añadir fecha
// límite (y mostrarla con el pipe date), o separar cada clase en su archivo.
import {
  Component,
  computed,
  effect,
  inject,
  Injectable,
  input,
  output,
  signal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Tarea {
  id: number;
  texto: string;
  hecha: boolean;
}

type Filtro = 'todas' | 'pendientes' | 'hechas';

const CLAVE = 'angular-ejercicios:tareas';

@Injectable({ providedIn: 'root' })
export class TareasServicio {
  private readonly _tareas = signal<Tarea[]>(this.leer());
  readonly tareas = this._tareas.asReadonly();
  readonly pendientes = computed(() => this._tareas().filter((t) => !t.hecha).length);

  constructor() {
    effect(() => localStorage.setItem(CLAVE, JSON.stringify(this._tareas())));
  }

  agregar(texto: string) {
    this._tareas.update((tareas) => [...tareas, { id: Date.now(), texto, hecha: false }]);
  }

  alternar(id: number) {
    this._tareas.update((tareas) =>
      tareas.map((t) => (t.id === id ? { ...t, hecha: !t.hecha } : t)),
    );
  }

  borrar(id: number) {
    this._tareas.update((tareas) => tareas.filter((t) => t.id !== id));
  }

  borrarHechas() {
    this._tareas.update((tareas) => tareas.filter((t) => !t.hecha));
  }

  private leer(): Tarea[] {
    try {
      return (
        JSON.parse(localStorage.getItem(CLAVE) ?? 'null') ?? [
          { id: 1, texto: 'Aprender componentes', hecha: true },
          { id: 2, texto: 'Aprender signals', hecha: false },
        ]
      );
    } catch {
      return [];
    }
  }
}

@Component({
  selector: 'app-item-tarea',
  template: `
    <li class="fila">
      <label style="flex: 1; margin: 0">
        <input type="checkbox" [checked]="tarea().hecha" (change)="alternar.emit()" />
        <span [style.text-decoration]="tarea().hecha ? 'line-through' : 'none'">{{
          tarea().texto
        }}</span>
      </label>
      <button
        type="button"
        class="peligro"
        [attr.aria-label]="'Borrar ' + tarea().texto"
        (click)="borrar.emit()"
      >
        ✕
      </button>
    </li>
  `,
  styles: `
    li {
      padding: 0.25rem 0;
    }
  `,
})
export class ItemTarea {
  readonly tarea = input.required<Tarea>();
  readonly alternar = output();
  readonly borrar = output();
}

@Component({
  selector: 'app-lista-tareas',
  imports: [FormsModule, ItemTarea],
  template: `
    <form class="fila" (ngSubmit)="agregar()">
      <input
        name="nueva"
        [(ngModel)]="nueva"
        placeholder="¿Qué tienes que hacer?"
        aria-label="Tarea nueva"
        style="flex: 1"
      />
      <button type="submit">Agregar</button>
    </form>

    <div class="fila" style="margin: 0.75rem 0">
      @for (opcion of filtros; track opcion) {
        <button type="button" [class.secundario]="opcion !== filtro()" (click)="filtro.set(opcion)">
          {{ opcion }}
        </button>
      }
    </div>

    <ul style="list-style: none; padding: 0">
      @for (tarea of visibles(); track tarea.id) {
        <app-item-tarea
          [tarea]="tarea"
          (alternar)="servicio.alternar(tarea.id)"
          (borrar)="servicio.borrar(tarea.id)"
        />
      } @empty {
        <li class="concepto">No hay tareas en esta vista.</li>
      }
    </ul>

    <div class="fila">
      <span style="flex: 1">
        {{
          servicio.pendientes() === 1
            ? 'Queda 1 tarea'
            : 'Quedan ' + servicio.pendientes() + ' tareas'
        }}
      </span>
      <button type="button" class="secundario" (click)="servicio.borrarHechas()">
        Borrar hechas
      </button>
    </div>
  `,
})
export class ListaTareas {
  protected readonly servicio = inject(TareasServicio);
  readonly filtros: Filtro[] = ['todas', 'pendientes', 'hechas'];
  readonly filtro = signal<Filtro>('todas');
  readonly nueva = signal('');

  readonly visibles = computed(() => {
    const tareas = this.servicio.tareas();
    switch (this.filtro()) {
      case 'pendientes':
        return tareas.filter((t) => !t.hecha);
      case 'hechas':
        return tareas.filter((t) => t.hecha);
      default:
        return tareas;
    }
  });

  agregar() {
    const texto = this.nueva().trim();
    if (texto === '') return;
    this.servicio.agregar(texto);
    this.nueva.set('');
  }
}
