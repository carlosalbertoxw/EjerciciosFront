// Buscar, ordenar y paginar una tabla
// -----------------------------------
// Con muchos registros, el usuario necesita encontrar el suyo. El truco es NO
// guardar la lista filtrada: solo lo que el usuario eligió (texto, columna,
// página). La lista visible se calcula con computed(), siempre en este orden:
//
//     todos → filtrar → ordenar → cortar la página
//
// Si cortaras la página antes de filtrar, solo buscarías dentro de esa página.
//
// Novedad: linkedSignal() es un signal que se puede cambiar con set(), pero que
// vuelve a calcularse cuando cambia otro. Es justo lo que necesita la página: la
// eliges tú, pero al buscar u ordenar tiene que volver a la 1.
//
// Aquí todos los datos están en el navegador, que va bien hasta unos cientos de
// registros. Con miles, estos mismos valores se mandan al servidor
// (?buscar=ana&orden=sueldo&pagina=2) y es él quien filtra, ordena y corta.
//
// Reto: agrega botones para ir a la primera y a la última página.
import { CurrencyPipe } from '@angular/common';
import { Component, computed, linkedSignal, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Empleado {
  id: number;
  nombre: string;
  area: string;
  sueldo: number;
}

type Campo = 'nombre' | 'area' | 'sueldo';

const EMPLEADOS: Empleado[] = [
  { id: 1, nombre: 'Ana Torres', area: 'Ventas', sueldo: 18000 },
  { id: 2, nombre: 'Bruno Díaz', area: 'Sistemas', sueldo: 27000 },
  { id: 3, nombre: 'Carla Núñez', area: 'Ventas', sueldo: 19500 },
  { id: 4, nombre: 'Diego Ríos', area: 'Almacén', sueldo: 12500 },
  { id: 5, nombre: 'Elena Mora', area: 'Finanzas', sueldo: 24000 },
  { id: 6, nombre: 'Fabián Cruz', area: 'Almacén', sueldo: 11800 },
  { id: 7, nombre: 'Gloria Peña', area: 'Sistemas', sueldo: 31000 },
  { id: 8, nombre: 'Hugo Salas', area: 'Ventas', sueldo: 17200 },
  { id: 9, nombre: 'Inés Vidal', area: 'Finanzas', sueldo: 22500 },
  { id: 10, nombre: 'Jorge Luna', area: 'Almacén', sueldo: 13100 },
  { id: 11, nombre: 'Karen Ortiz', area: 'Sistemas', sueldo: 28500 },
  { id: 12, nombre: 'Óscar León', area: 'Ventas', sueldo: 20100 },
];

// Quita mayúsculas y acentos para que "nunez" encuentre a "Núñez".
// normalize('NFD') separa la letra de su acento y replace borra los acentos.
function simplificar(texto: string) {
  return texto
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase();
}

// Compara dos empleados por un campo: los números restando y los textos con
// localeCompare, que ordena bien en español (con < y >, "Óscar" quedaría al final).
function comparar(a: Empleado, b: Empleado, campo: Campo) {
  return campo === 'sueldo' ? a.sueldo - b.sueldo : a[campo].localeCompare(b[campo], 'es');
}

@Component({
  selector: 'app-buscar-ordenar-paginar',
  imports: [FormsModule, CurrencyPipe],
  template: `
    <div class="fila">
      <input
        type="search"
        aria-label="Buscar empleado"
        placeholder="Buscar por nombre o área..."
        style="flex: 1"
        [(ngModel)]="busqueda"
      />
      <label>
        Por página
        <select [(ngModel)]="porPagina">
          <!-- [ngValue] conserva el número; con value="5" recibirías el texto '5'. -->
          <option [ngValue]="5">5</option>
          <option [ngValue]="10">10</option>
        </select>
      </label>
    </div>

    <div class="tabla-contenedor">
      <table class="tabla">
        <caption>
          Empleados
        </caption>
        <thead>
          <tr>
            @for (columna of columnas; track columna.campo) {
              <!-- aria-sort anuncia por qué columna está ordenada la tabla. -->
              <th
                scope="col"
                [class.numero]="columna.campo === 'sueldo'"
                [attr.aria-sort]="direccion(columna.campo)"
              >
                <button type="button" class="ordenar" (click)="ordenarPor(columna.campo)">
                  {{ columna.titulo }}
                  <span aria-hidden="true">
                    @switch (direccion(columna.campo)) {
                      @case ('ascending') {
                        ▲
                      }
                      @case ('descending') {
                        ▼
                      }
                      @default {
                        ↕
                      }
                    }
                  </span>
                </button>
              </th>
            }
          </tr>
        </thead>
        <tbody>
          @for (empleado of visibles(); track empleado.id) {
            <tr>
              <td>{{ empleado.nombre }}</td>
              <td>{{ empleado.area }}</td>
              <td class="numero">{{ empleado.sueldo | currency }}</td>
            </tr>
          } @empty {
            <tr>
              <td [attr.colspan]="columnas.length" class="vacio">
                Nadie coincide con "{{ busqueda() }}".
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
        (click)="pagina.set(pagina() - 1)"
      >
        Anterior
      </button>
      <span role="status">
        Página {{ pagina() }} de {{ totalPaginas() }} · {{ ordenados().length }} empleados
      </span>
      <button
        type="button"
        class="secundario"
        [disabled]="pagina() === totalPaginas()"
        (click)="pagina.set(pagina() + 1)"
      >
        Siguiente
      </button>
    </div>
  `,
})
export class BuscarOrdenarPaginar {
  readonly columnas: { campo: Campo; titulo: string }[] = [
    { campo: 'nombre', titulo: 'Nombre' },
    { campo: 'area', titulo: 'Área' },
    { campo: 'sueldo', titulo: 'Sueldo' },
  ];

  // Lo que elige el usuario:
  readonly busqueda = signal('');
  readonly orden = signal<{ campo: Campo; ascendente: boolean }>({
    campo: 'nombre',
    ascendente: true,
  });
  readonly porPagina = signal(5);
  readonly pagina = linkedSignal({
    source: () => [this.busqueda(), this.orden(), this.porPagina()], // si algo de esto cambia...
    computation: () => 1, // ...vuelve a la página 1
  });

  // Lo que se calcula a partir de ello:
  private readonly filtrados = computed(() => {
    const texto = simplificar(this.busqueda().trim());
    return EMPLEADOS.filter((e) => simplificar(`${e.nombre} ${e.area}`).includes(texto));
  });

  readonly ordenados = computed(() => {
    const { campo, ascendente } = this.orden();
    // sort modifica el array: ordenamos una copia.
    return [...this.filtrados()].sort((a, b) =>
      ascendente ? comparar(a, b, campo) : comparar(b, a, campo),
    );
  });

  readonly totalPaginas = computed(() =>
    Math.max(1, Math.ceil(this.ordenados().length / this.porPagina())),
  );

  readonly visibles = computed(() => {
    const inicio = (this.pagina() - 1) * this.porPagina();
    return this.ordenados().slice(inicio, inicio + this.porPagina());
  });

  ordenarPor(campo: Campo) {
    // Pulsar la misma columna invierte el orden; otra columna empieza ascendente.
    this.orden.update((actual) => ({
      campo,
      ascendente: actual.campo === campo ? !actual.ascendente : true,
    }));
  }

  direccion(campo: Campo) {
    if (this.orden().campo !== campo) return null;
    return this.orden().ascendente ? 'ascending' : 'descending';
  }
}
