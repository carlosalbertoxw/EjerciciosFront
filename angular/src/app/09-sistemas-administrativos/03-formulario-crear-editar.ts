// Un formulario para crear y editar
// ---------------------------------
// Crear y editar piden los mismos campos, así que se usa UN solo formulario:
//   - crear:  empieza vacío
//   - editar: empieza con los datos del registro elegido
//
// El formulario recibe el registro en el input "cliente" (null si es nuevo). Para
// cargar datos en un formulario reactivo hay tres métodos:
//
//     formulario.setValue({ ... })    // todos los campos, sin faltar ninguno
//     formulario.patchValue({ ... })  // solo los campos que le pases
//     formulario.reset({ ... })       // como patchValue, pero además olvida que
//                                     // el usuario tocó los campos
//
// Usamos reset dentro de un effect: cada vez que cambia el cliente elegido, se
// cargan sus datos y desaparecen los errores del anterior.
//
// Reto: agrega un campo "teléfono" al formulario, a los datos y a la tabla.
import { Component, effect, inject, input, output, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

interface DatosCliente {
  nombre: string;
  correo: string;
  tipo: string;
  alta: string;
  credito: number;
  activo: boolean;
}

// Un cliente guardado tiene los mismos datos y, además, su id.
interface Cliente extends DatosCliente {
  id: number;
}

const VACIO: DatosCliente = {
  nombre: '',
  correo: '',
  tipo: 'persona',
  alta: '',
  credito: 0,
  activo: true,
};

const INICIALES: Cliente[] = [
  {
    id: 1,
    nombre: 'Ana Torres',
    correo: 'ana@ejemplo.com',
    tipo: 'persona',
    alta: '2026-01-15',
    credito: 5000,
    activo: true,
  },
  {
    id: 2,
    nombre: 'Papelería Sol',
    correo: 'ventas@sol.example',
    tipo: 'empresa',
    alta: '2025-11-03',
    credito: 40000,
    activo: false,
  },
];

@Component({
  selector: 'app-formulario-cliente',
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="formulario" (ngSubmit)="enviar()" class="tarjeta">
      <h3>{{ cliente() ? 'Editar a ' + cliente()?.nombre : 'Nuevo cliente' }}</h3>

      <div class="campos">
        <label>
          Nombre
          <input formControlName="nombre" />
          @if (conError('nombre')) {
            <span class="error">El nombre es obligatorio.</span>
          }
        </label>
        <label>
          Correo
          <input type="email" formControlName="correo" />
          @if (conError('correo')) {
            <span class="error">Escribe un correo válido.</span>
          }
        </label>
        <label>
          Tipo
          <select formControlName="tipo">
            <option value="persona">Persona</option>
            <option value="empresa">Empresa</option>
          </select>
        </label>
        <!-- type="date" trabaja con texto en formato año-mes-día: '2026-01-15'. -->
        <label>
          Fecha de alta
          <input type="date" formControlName="alta" />
          @if (conError('alta')) {
            <span class="error">Elige una fecha.</span>
          }
        </label>
        <label>
          Límite de crédito
          <input type="number" formControlName="credito" />
          @if (conError('credito')) {
            <span class="error">Escribe 0 o más.</span>
          }
        </label>
      </div>
      <label><input type="checkbox" formControlName="activo" /> Activo</label>

      <div class="fila">
        <button type="submit">{{ cliente() ? 'Guardar cambios' : 'Crear cliente' }}</button>
        @if (cliente()) {
          <button type="button" class="secundario" (click)="cancelar.emit()">Cancelar</button>
        }
      </div>
    </form>
  `,
})
export class FormularioCliente {
  readonly cliente = input<Cliente | null>(null);
  readonly guardar = output<DatosCliente>();
  readonly cancelar = output();

  // FormBuilder es una forma corta de escribir new FormGroup({ new FormControl... }).
  // Cada campo es [valor inicial, validadores].
  protected readonly formulario = inject(NonNullableFormBuilder).group({
    nombre: [VACIO.nombre, Validators.required],
    correo: [VACIO.correo, [Validators.required, Validators.email]],
    tipo: [VACIO.tipo],
    alta: [VACIO.alta, Validators.required],
    credito: [VACIO.credito, [Validators.required, Validators.min(0)]],
    activo: [VACIO.activo],
  });

  constructor() {
    effect(() => this.formulario.reset(this.cliente() ?? VACIO));
  }

  protected conError(campo: keyof DatosCliente) {
    const control = this.formulario.controls[campo];
    return control.touched && control.invalid;
  }

  protected enviar() {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }
    this.guardar.emit(this.formulario.getRawValue());
    this.formulario.reset(VACIO);
  }
}

@Component({
  selector: 'app-formulario-crear-editar',
  imports: [FormularioCliente],
  template: `
    <app-formulario-cliente
      [cliente]="editando()"
      (guardar)="guardar($event)"
      (cancelar)="editando.set(null)"
    />

    <div class="tabla-contenedor">
      <table class="tabla">
        <caption>
          Clientes
        </caption>
        <thead>
          <tr>
            <th scope="col">Nombre</th>
            <th scope="col">Correo</th>
            <th scope="col">Tipo</th>
            <th scope="col">Estado</th>
            <th scope="col">Acciones</th>
          </tr>
        </thead>
        <tbody>
          @for (cliente of clientes(); track cliente.id) {
            <tr>
              <td>{{ cliente.nombre }}</td>
              <td>{{ cliente.correo }}</td>
              <td>{{ cliente.tipo }}</td>
              <td>
                <span class="insignia" [class.activo]="cliente.activo">
                  {{ cliente.activo ? 'Activo' : 'Inactivo' }}
                </span>
              </td>
              <td class="acciones">
                <button
                  type="button"
                  class="secundario"
                  [attr.aria-label]="'Editar ' + cliente.nombre"
                  (click)="editando.set(cliente)"
                >
                  Editar
                </button>
              </td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  `,
})
export class FormularioCrearEditar {
  readonly clientes = signal(INICIALES);
  readonly editando = signal<Cliente | null>(null);

  guardar(datos: DatosCliente) {
    const actual = this.editando();
    if (actual) {
      this.clientes.update((lista) =>
        lista.map((c) => (c.id === actual.id ? { ...datos, id: actual.id } : c)),
      );
    } else {
      // En un sistema real el id lo asigna el servidor.
      this.clientes.update((lista) => [...lista, { ...datos, id: Date.now() }]);
    }
    this.editando.set(null);
  }
}
