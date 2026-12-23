// Diseño de un panel administrativo
// ---------------------------------
// Una pantalla administrativa junta muchas piezas: menú, encabezado, tarjetas con
// totales, filtros, una tabla y formularios. Para no perderse:
//
// 1. Divide la pantalla en componentes, uno por pieza.
// 2. Pon los datos en el componente que contiene a todas (aquí, DisenoPanel) y baja
//    a cada pieza solo lo que necesita. Al registrar una venta, la tabla y los
//    totales se actualizan solos porque salen del mismo signal. Y como DisenoPanel
//    nunca desaparece, las ventas no se pierden al cambiar de pantalla.
// 3. Coloca las piezas con CSS Grid (mira los "styles" de DisenoPanel, al final).
//
//     DisenoPanel
//     ├── menú y encabezado
//     ├── Ventas
//     │   ├── Resumen          (tarjetas)
//     │   ├── FormularioVenta
//     │   ├── filtro por vendedor
//     │   └── TablaVentas
//     └── Ajustes              (otro formulario)
//
// Aquí el menú cambia de pantalla con un signal para tener todo en un archivo. En
// una aplicación real cada opción sería una ruta (sección 08), con su propia URL, y
// cada componente estaría en su archivo.
//
// Reto: agrega una tarjeta con la venta más alta y una opción nueva en el menú.
import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject, input, model, output, signal } from '@angular/core';
import {
  FormsModule,
  NonNullableFormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

interface DatosVenta {
  vendedor: string;
  concepto: string;
  total: number;
}

interface Venta extends DatosVenta {
  id: number;
}

const VENDEDORES = ['Ana', 'Luis', 'Marta'];

const INICIALES: Venta[] = [
  { id: 1, vendedor: 'Ana', concepto: 'Sillas de oficina', total: 7200 },
  { id: 2, vendedor: 'Luis', concepto: 'Escritorio', total: 5400 },
  { id: 3, vendedor: 'Ana', concepto: 'Lámparas', total: 1250 },
  { id: 4, vendedor: 'Marta', concepto: 'Archivero', total: 3100 },
];

@Component({
  selector: 'app-resumen',
  imports: [CurrencyPipe],
  template: `
    <div class="resumen">
      <div class="tarjeta">
        Vendido <strong>{{ total() | currency }}</strong>
      </div>
      <div class="tarjeta">
        Ventas <strong>{{ ventas().length }}</strong>
      </div>
      <div class="tarjeta">
        Promedio <strong>{{ promedio() | currency }}</strong>
      </div>
    </div>
  `,
})
export class Resumen {
  readonly ventas = input.required<Venta[]>();
  readonly total = computed(() => this.ventas().reduce((suma, venta) => suma + venta.total, 0));
  // Sin ventas, 0 / 0 daría NaN ("no es un número"): lo evitamos.
  readonly promedio = computed(() =>
    this.ventas().length > 0 ? this.total() / this.ventas().length : 0,
  );
}

@Component({
  selector: 'app-formulario-venta',
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="formulario" (ngSubmit)="enviar()" class="tarjeta" style="margin-top: 1rem">
      <div class="campos">
        <label>Concepto <input formControlName="concepto" /></label>
        <label>Total <input type="number" formControlName="total" /></label>
        <label>
          Vendedor
          <select formControlName="vendedor">
            @for (nombre of vendedores; track nombre) {
              <option [value]="nombre">{{ nombre }}</option>
            }
          </select>
        </label>
      </div>
      <!-- Otra forma de validar: el botón no se activa hasta que todo es correcto. -->
      <button type="submit" [disabled]="formulario.invalid">Registrar venta</button>
    </form>
  `,
})
export class FormularioVenta {
  readonly registrar = output<DatosVenta>();
  protected readonly vendedores = VENDEDORES;

  protected readonly formulario = inject(NonNullableFormBuilder).group({
    concepto: ['', Validators.required],
    total: [0, [Validators.required, Validators.min(1)]],
    vendedor: [VENDEDORES[0]],
  });

  protected enviar() {
    if (this.formulario.invalid) return;
    this.registrar.emit(this.formulario.getRawValue());
    this.formulario.reset();
  }
}

@Component({
  selector: 'app-tabla-ventas',
  imports: [CurrencyPipe],
  template: `
    <div class="tabla-contenedor">
      <table class="tabla">
        <caption>
          Ventas
        </caption>
        <thead>
          <tr>
            <th scope="col">Concepto</th>
            <th scope="col">Vendedor</th>
            <th scope="col" class="numero">Total</th>
          </tr>
        </thead>
        <tbody>
          @for (venta of ventas(); track venta.id) {
            <tr>
              <td>{{ venta.concepto }}</td>
              <td>{{ venta.vendedor }}</td>
              <td class="numero">{{ venta.total | currency }}</td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  `,
})
export class TablaVentas {
  readonly ventas = input.required<Venta[]>();
}

@Component({
  selector: 'app-ventas',
  imports: [FormsModule, Resumen, FormularioVenta, TablaVentas],
  template: `
    <!-- El resumen y la tabla reciben la MISMA lista filtrada: siempre coinciden. -->
    <app-resumen [ventas]="visibles()" />
    <app-formulario-venta (registrar)="registrar.emit($event)" />
    <label>
      Mostrar ventas de
      <select [(ngModel)]="vendedor">
        <option value="">todos</option>
        @for (nombre of vendedores; track nombre) {
          <option [value]="nombre">{{ nombre }}</option>
        }
      </select>
    </label>
    <app-tabla-ventas [ventas]="visibles()" />
  `,
})
export class Ventas {
  readonly ventas = input.required<Venta[]>();
  readonly registrar = output<DatosVenta>();

  protected readonly vendedores = VENDEDORES;
  readonly vendedor = signal('');
  readonly visibles = computed(() =>
    this.ventas().filter((v) => this.vendedor() === '' || v.vendedor === this.vendedor()),
  );
}

@Component({
  selector: 'app-ajustes',
  template: `
    <form (submit)="guardar($event, campo.value)">
      <label>
        Nombre de la empresa <input #campo name="empresa" required [value]="empresa()" />
      </label>
      <button type="submit">Guardar ajustes</button>
    </form>
  `,
})
export class Ajustes {
  readonly empresa = model.required<string>(); // el padre lo enlaza con [(empresa)]

  guardar(evento: Event, nombre: string) {
    evento.preventDefault();
    this.empresa.set(nombre);
  }
}

@Component({
  selector: 'app-diseno-panel',
  imports: [Ventas, Ajustes],
  template: `
    <div class="panel">
      <nav class="menu" aria-label="Menú del panel">
        @for (opcion of opciones; track opcion) {
          <button
            type="button"
            [attr.aria-current]="opcion === pantalla() ? 'page' : null"
            (click)="pantalla.set(opcion)"
          >
            {{ opcion }}
          </button>
        }
      </nav>

      <div class="encabezado">
        <h3>{{ pantalla() }}</h3>
        <span class="concepto">{{ empresa() }}</span>
      </div>

      <div class="contenido">
        @if (pantalla() === 'Ventas') {
          <app-ventas [ventas]="ventas()" (registrar)="registrar($event)" />
        } @else {
          <app-ajustes [(empresa)]="empresa" />
        }
      </div>
    </div>
  `,
  // Cada zona tiene un nombre (grid-area) y grid-template-areas dibuja el plano de
  // la página con esos nombres.
  styles: `
    .panel {
      display: grid;
      grid-template-columns: 140px 1fr;
      grid-template-areas:
        'menu encabezado'
        'menu contenido';
      border: 1px solid #e5e7eb;
      border-radius: 8px;
      overflow: hidden;
    }

    .menu {
      grid-area: menu;
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
      padding: 0.75rem 0.5rem;
      background: #0f172a;
    }

    .menu button {
      background: none;
      color: #cbd5e1;
      text-align: left;
    }

    .menu button[aria-current='page'] {
      background: #1e40af;
      color: #fff;
    }

    .encabezado {
      grid-area: encabezado;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0.6rem 1rem;
      border-bottom: 1px solid #e5e7eb;
    }

    .encabezado h3 {
      margin: 0;
    }

    .contenido {
      grid-area: contenido;
      padding: 1rem;
      /* Sin esto, una tabla ancha estiraría la columna en lugar de desplazarse. */
      min-width: 0;
    }

    /* En pantallas pequeñas solo cambia el plano: el menú pasa arriba. */
    @media (max-width: 600px) {
      .panel {
        grid-template-columns: 1fr;
        grid-template-areas:
          'encabezado'
          'menu'
          'contenido';
      }

      .menu {
        flex-direction: row;
      }
    }
  `,
})
export class DisenoPanel {
  readonly opciones = ['Ventas', 'Ajustes'];
  readonly pantalla = signal('Ventas');
  readonly empresa = signal('Muebles MX');
  readonly ventas = signal(INICIALES);

  registrar(datos: DatosVenta) {
    this.ventas.update((lista) => [{ ...datos, id: Date.now() }, ...lista]);
  }
}
