// Proyecto: CRUD de productos
// ---------------------------
// CRUD son las siglas en inglés de crear, leer, actualizar y eliminar: lo que hace
// casi cualquier pantalla administrativa. Este proyecto une toda la sección 09:
//   - tabla con formato y botones por fila    (lecciones 01 y 02)
//   - un formulario para crear y editar       (lección 03)
//   - peticiones con carga, espera y errores  (lección 04)
//   - búsqueda, orden y paginación            (lección 05)
//   - ventanas modales y avisos               (lección 06)
//   - tarjetas de resumen                     (lección 07)
//
// ProductosServicio imita a un servidor: tarda un poco, revisa los datos y puede
// rechazarlos. Guarda en localStorage, así que los cambios siguen ahí al recargar.
// Para usar un servidor de verdad solo habría que cambiar ese servicio por
// peticiones de HttpClient: los componentes no se enterarían.
//
// Ideas para seguir practicando: filtrar por categoría, elegir varias filas para
// eliminarlas juntas, o exportar la tabla a un archivo CSV.
import { CurrencyPipe } from '@angular/common';
import {
  Component,
  computed,
  inject,
  Injectable,
  input,
  linkedSignal,
  OnInit,
  output,
  signal,
} from '@angular/core';
import {
  FormsModule,
  NonNullableFormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import {
  AvisosServicio,
  ListaAvisos,
  Modal,
} from '../09-sistemas-administrativos/06-modales-avisos';

interface DatosProducto {
  codigo: string;
  nombre: string;
  categoria: string;
  precio: number;
  existencias: number;
}

interface Producto extends DatosProducto {
  id: number;
}

const CATEGORIAS = ['Cómputo', 'Muebles', 'Papelería'];

// ---------- Servidor simulado ----------

const CLAVE = 'angular-ejercicios:productos';

const INICIALES: Producto[] = [
  {
    id: 1,
    codigo: 'TEC-01',
    nombre: 'Teclado',
    categoria: 'Cómputo',
    precio: 850,
    existencias: 14,
  },
  { id: 2, codigo: 'RAT-01', nombre: 'Ratón', categoria: 'Cómputo', precio: 320, existencias: 3 },
  {
    id: 3,
    codigo: 'MON-01',
    nombre: 'Monitor',
    categoria: 'Cómputo',
    precio: 4200,
    existencias: 6,
  },
  { id: 4, codigo: 'SIL-01', nombre: 'Silla', categoria: 'Muebles', precio: 2600, existencias: 8 },
  {
    id: 5,
    codigo: 'ESC-01',
    nombre: 'Escritorio',
    categoria: 'Muebles',
    precio: 5400,
    existencias: 2,
  },
  {
    id: 6,
    codigo: 'CUA-01',
    nombre: 'Cuaderno',
    categoria: 'Papelería',
    precio: 45,
    existencias: 120,
  },
  {
    id: 7,
    codigo: 'BOL-01',
    nombre: 'Bolígrafo',
    categoria: 'Papelería',
    precio: 12,
    existencias: 300,
  },
];

function esperar(ms: number) {
  return new Promise((resolver) => setTimeout(resolver, ms));
}

@Injectable({ providedIn: 'root' })
export class ProductosServicio {
  private readonly _productos = signal<Producto[] | null>(null);
  readonly productos = this._productos.asReadonly(); // null = todavía cargando

  async cargar() {
    await esperar(300);
    this._productos.set(this.leer());
  }

  async crear(datos: DatosProducto) {
    await esperar(300);
    const productos = this.leer();
    this.comprobarCodigo(productos, datos.codigo);
    this.escribir([...productos, { ...datos, id: Date.now() }]);
  }

  async actualizar(id: number, datos: DatosProducto) {
    await esperar(300);
    const productos = this.leer();
    this.comprobarCodigo(productos, datos.codigo, id);
    this.escribir(productos.map((p) => (p.id === id ? { ...datos, id } : p)));
  }

  async eliminar(id: number) {
    await esperar(300);
    this.escribir(this.leer().filter((p) => p.id !== id));
  }

  // Regla que solo puede comprobar el servidor, porque conoce todos los registros.
  private comprobarCodigo(productos: Producto[], codigo: string, idPropio?: number) {
    if (productos.some((p) => p.codigo === codigo && p.id !== idPropio)) {
      throw new Error(`Ya existe un producto con el código ${codigo}.`);
    }
  }

  private leer(): Producto[] {
    try {
      return JSON.parse(localStorage.getItem(CLAVE) ?? 'null') ?? INICIALES;
    } catch {
      return INICIALES;
    }
  }

  private escribir(productos: Producto[]) {
    localStorage.setItem(CLAVE, JSON.stringify(productos));
    this._productos.set(productos);
  }
}

// ---------- Formulario ----------

const MENSAJES = {
  codigo: 'Usa el formato ABC-01.',
  nombre: 'El nombre es obligatorio.',
  precio: 'El precio debe ser mayor que 0.',
  existencias: 'Escribe un número entero, 0 o más.',
};

@Component({
  selector: 'app-formulario-producto',
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="formulario" (ngSubmit)="enviar()">
      <div class="campos">
        <label>
          Código
          <input formControlName="codigo" placeholder="ABC-01" />
          <span class="error">{{ error('codigo') }}</span>
        </label>
        <label>
          Nombre
          <input formControlName="nombre" />
          <span class="error">{{ error('nombre') }}</span>
        </label>
        <label>
          Precio
          <input type="number" step="0.01" formControlName="precio" />
          <span class="error">{{ error('precio') }}</span>
        </label>
        <label>
          Existencias
          <input type="number" formControlName="existencias" />
          <span class="error">{{ error('existencias') }}</span>
        </label>
        <label>
          Categoría
          <select formControlName="categoria">
            @for (categoria of categorias; track categoria) {
              <option [value]="categoria">{{ categoria }}</option>
            }
          </select>
        </label>
      </div>

      @if (errorServidor()) {
        <p class="error" role="alert">{{ errorServidor() }}</p>
      }

      <div class="fila">
        <button type="submit" [disabled]="guardando()">
          {{ guardando() ? 'Guardando...' : 'Guardar' }}
        </button>
        <button type="button" class="secundario" [disabled]="guardando()" (click)="cancelar.emit()">
          Cancelar
        </button>
      </div>
    </form>
  `,
})
export class FormularioProducto implements OnInit {
  readonly producto = input<Producto | null>(null);
  readonly guardando = input(false);
  readonly errorServidor = input('');
  readonly guardar = output<DatosProducto>();
  readonly cancelar = output();

  protected readonly categorias = CATEGORIAS;

  protected readonly formulario = inject(NonNullableFormBuilder).group({
    codigo: ['', [Validators.required, Validators.pattern(/^[A-Z]{3}-\d{2}$/)]],
    nombre: ['', [Validators.required, Validators.pattern(/\S/)]], // \S: algo que no sea espacio
    categoria: [CATEGORIAS[0]],
    precio: [0, [Validators.required, Validators.min(0.01)]],
    existencias: [0, [Validators.required, Validators.pattern(/^\d+$/)]],
  });

  // Este componente se crea de nuevo cada vez que se abre la ventana, así que basta
  // con cargar los datos una vez. En el constructor los input() aún no tienen valor.
  ngOnInit() {
    const producto = this.producto();
    if (producto) this.formulario.patchValue(producto);
  }

  protected error(campo: keyof typeof MENSAJES) {
    const control = this.formulario.controls[campo];
    return control.touched && control.invalid ? MENSAJES[campo] : '';
  }

  // El formulario solo revisa los datos y los entrega: quien guarda es el padre.
  protected enviar() {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }
    const valores = this.formulario.getRawValue();
    this.guardar.emit({ ...valores, nombre: valores.nombre.trim() });
  }
}

// ---------- Tabla ----------

type Campo = 'codigo' | 'nombre' | 'precio' | 'existencias';

const POR_PAGINA = 5;
const POCAS_EXISTENCIAS = 5;

function comparar(a: string | number, b: string | number) {
  return typeof a === 'number' && typeof b === 'number'
    ? a - b
    : String(a).localeCompare(String(b), 'es');
}

@Component({
  selector: 'app-tabla-productos',
  imports: [FormsModule, CurrencyPipe],
  template: `
    <input
      type="search"
      aria-label="Buscar producto"
      placeholder="Buscar por código, nombre o categoría..."
      style="width: 100%"
      [(ngModel)]="busqueda"
    />

    <div class="tabla-contenedor">
      <table class="tabla">
        <caption>
          Productos
        </caption>
        <thead>
          <tr>
            @for (columna of columnas; track columna.campo) {
              <th
                scope="col"
                [class.numero]="columna.numero"
                [attr.aria-sort]="direccion(columna.campo)"
              >
                <button type="button" class="ordenar" (click)="ordenarPor(columna.campo)">
                  {{ columna.titulo }}
                  <span aria-hidden="true">{{ flecha(columna.campo) }}</span>
                </button>
              </th>
            }
            <th scope="col">Acciones</th>
          </tr>
        </thead>
        <tbody>
          @for (producto of visibles(); track producto.id) {
            <tr>
              <td>{{ producto.codigo }}</td>
              <td>
                {{ producto.nombre }} <span class="insignia">{{ producto.categoria }}</span>
              </td>
              <td class="numero">{{ producto.precio | currency }}</td>
              <td class="numero">
                @if (producto.existencias < pocasExistencias) {
                  <span class="error">Pocas </span>
                }
                {{ producto.existencias }}
              </td>
              <td class="acciones">
                <button
                  type="button"
                  class="secundario"
                  [attr.aria-label]="'Editar ' + producto.nombre"
                  (click)="editar.emit(producto)"
                >
                  Editar
                </button>
                <button
                  type="button"
                  class="peligro"
                  [attr.aria-label]="'Eliminar ' + producto.nombre"
                  (click)="eliminar.emit(producto)"
                >
                  Eliminar
                </button>
              </td>
            </tr>
          } @empty {
            <tr>
              <td [attr.colspan]="columnas.length + 1" class="vacio">
                {{
                  productos().length === 0
                    ? 'Todavía no hay productos.'
                    : 'Ningún producto coincide con la búsqueda.'
                }}
              </td>
            </tr>
          }
        </tbody>
      </table>
    </div>

    <div class="fila">
      <button
        type="button"
        class="secundario"
        [disabled]="pagina() === 1"
        (click)="paginaElegida.set(pagina() - 1)"
      >
        Anterior
      </button>
      <span>Página {{ pagina() }} de {{ totalPaginas() }}</span>
      <button
        type="button"
        class="secundario"
        [disabled]="pagina() === totalPaginas()"
        (click)="paginaElegida.set(pagina() + 1)"
      >
        Siguiente
      </button>
    </div>
  `,
})
export class TablaProductos {
  readonly productos = input.required<Producto[]>();
  readonly editar = output<Producto>();
  readonly eliminar = output<Producto>();

  protected readonly pocasExistencias = POCAS_EXISTENCIAS;
  protected readonly columnas: { campo: Campo; titulo: string; numero?: boolean }[] = [
    { campo: 'codigo', titulo: 'Código' },
    { campo: 'nombre', titulo: 'Nombre' },
    { campo: 'precio', titulo: 'Precio', numero: true },
    { campo: 'existencias', titulo: 'Existencias', numero: true },
  ];

  readonly busqueda = signal('');
  readonly orden = signal<{ campo: Campo; ascendente: boolean }>({
    campo: 'nombre',
    ascendente: true,
  });
  readonly paginaElegida = linkedSignal({ source: this.busqueda, computation: () => 1 });

  private readonly encontrados = computed(() => {
    const texto = this.busqueda().trim().toLowerCase();
    const { campo, ascendente } = this.orden();
    return this.productos()
      .filter((p) => `${p.codigo} ${p.nombre} ${p.categoria}`.toLowerCase().includes(texto))
      .sort((a, b) => (ascendente ? comparar(a[campo], b[campo]) : comparar(b[campo], a[campo])));
  });

  readonly totalPaginas = computed(() =>
    Math.max(1, Math.ceil(this.encontrados().length / POR_PAGINA)),
  );
  // Al eliminar el único registro de la última página, esa página deja de existir:
  // Math.min nos lleva a la anterior.
  readonly pagina = computed(() => Math.min(this.paginaElegida(), this.totalPaginas()));
  readonly visibles = computed(() =>
    this.encontrados().slice((this.pagina() - 1) * POR_PAGINA, this.pagina() * POR_PAGINA),
  );

  ordenarPor(campo: Campo) {
    this.orden.update((actual) => ({
      campo,
      ascendente: actual.campo === campo ? !actual.ascendente : true,
    }));
  }

  direccion(campo: Campo) {
    if (this.orden().campo !== campo) return null;
    return this.orden().ascendente ? 'ascending' : 'descending';
  }

  flecha(campo: Campo) {
    if (this.orden().campo !== campo) return '↕';
    return this.orden().ascendente ? '▲' : '▼';
  }
}

// ---------- Pantalla ----------

@Component({
  selector: 'app-crud-productos',
  imports: [CurrencyPipe, Modal, ListaAvisos, FormularioProducto, TablaProductos],
  providers: [AvisosServicio],
  template: `
    @if (productos(); as lista) {
      <div class="resumen">
        <div class="tarjeta">
          Productos <strong>{{ lista.length }}</strong>
        </div>
        <div class="tarjeta">
          Valor del inventario <strong>{{ valor() | currency }}</strong>
        </div>
        <div class="tarjeta">
          Con pocas existencias <strong>{{ pocas() }}</strong>
        </div>
      </div>

      <p><button type="button" (click)="abrirFormulario(null)">Nuevo producto</button></p>

      <app-tabla-productos
        [productos]="lista"
        (editar)="abrirFormulario($event)"
        (eliminar)="porEliminar.set($event)"
      />
    } @else {
      <p>Cargando productos...</p>
    }

    <app-modal
      [abierto]="formularioAbierto()"
      [titulo]="editando() ? 'Editar producto' : 'Nuevo producto'"
      (cerrar)="formularioAbierto.set(false)"
    >
      @if (formularioAbierto()) {
        <app-formulario-producto
          [producto]="editando()"
          [guardando]="guardando()"
          [errorServidor]="errorServidor()"
          (guardar)="guardar($event)"
          (cancelar)="formularioAbierto.set(false)"
        />
      }
    </app-modal>

    <app-modal
      [abierto]="porEliminar() !== null"
      titulo="Eliminar producto"
      (cerrar)="porEliminar.set(null)"
    >
      @if (porEliminar(); as producto) {
        <p>
          ¿Seguro que quieres eliminar <strong>{{ producto.nombre }}</strong>? No se puede deshacer.
        </p>
        <div class="fila">
          <button type="button" class="secundario" (click)="porEliminar.set(null)">Cancelar</button>
          <button
            type="button"
            class="peligro"
            [disabled]="eliminando()"
            (click)="eliminar(producto)"
          >
            {{ eliminando() ? 'Eliminando...' : 'Sí, eliminar' }}
          </button>
        </div>
      }
    </app-modal>

    <app-lista-avisos />
  `,
})
export class CrudProductos implements OnInit {
  private readonly servicio = inject(ProductosServicio);
  private readonly avisos = inject(AvisosServicio);

  readonly productos = this.servicio.productos;
  readonly formularioAbierto = signal(false);
  readonly editando = signal<Producto | null>(null);
  readonly porEliminar = signal<Producto | null>(null);
  readonly eliminando = signal(false);
  readonly guardando = signal(false);
  readonly errorServidor = signal('');

  readonly valor = computed(() =>
    (this.productos() ?? []).reduce((suma, p) => suma + p.precio * p.existencias, 0),
  );
  readonly pocas = computed(
    () => (this.productos() ?? []).filter((p) => p.existencias < POCAS_EXISTENCIAS).length,
  );

  ngOnInit() {
    this.servicio.cargar();
  }

  abrirFormulario(producto: Producto | null) {
    this.editando.set(producto);
    this.errorServidor.set('');
    this.formularioAbierto.set(true);
  }

  // Si el servidor rechaza los datos, la ventana sigue abierta con lo que el usuario
  // escribió y el formulario muestra el motivo.
  async guardar(datos: DatosProducto) {
    const producto = this.editando();
    this.guardando.set(true);
    this.errorServidor.set('');
    try {
      if (producto) {
        await this.servicio.actualizar(producto.id, datos);
        this.avisos.mostrar(`"${datos.nombre}" actualizado.`);
      } else {
        await this.servicio.crear(datos);
        this.avisos.mostrar(`"${datos.nombre}" creado.`);
      }
      this.formularioAbierto.set(false);
    } catch (error) {
      this.errorServidor.set((error as Error).message);
    } finally {
      this.guardando.set(false);
    }
  }

  async eliminar(producto: Producto) {
    this.eliminando.set(true);
    try {
      await this.servicio.eliminar(producto.id);
      this.avisos.mostrar(`"${producto.nombre}" eliminado.`);
    } catch (error) {
      this.avisos.mostrar(`No se pudo eliminar: ${(error as Error).message}`, 'fallo');
    } finally {
      this.eliminando.set(false);
      this.porEliminar.set(null);
    }
  }
}
