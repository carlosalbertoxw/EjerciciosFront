// Signal Forms (Angular 22)
// -------------------------
// La forma más nueva de hacer formularios, construida sobre signals:
//
// 1. Los datos viven en un signal normal:
//        modelo = signal({ nombre: '', correo: '' });
// 2. form() crea el formulario a partir de ese signal, con sus reglas:
//        registro = form(this.modelo, (campo) => {
//          required(campo.nombre, { message: 'El nombre es obligatorio' });
//          email(campo.correo, { message: 'Correo no válido' });
//        });
// 3. En la plantilla cada input se conecta a su campo con [formField]:
//        <input [formField]="registro.nombre" />
// 4. Cada campo es una función que da su estado, todo en signals:
//        registro.nombre().value()   .valid()   .touched()   .errors()
//
// <form [formRoot]="registro"> evita la recarga de la página y, al enviar,
// ejecuta "action" solo si todo es válido (si no, marca los campos como tocados).
//
// Lo que escribes va directo al signal "modelo": no hay que copiar datos.
//
// Reto: agrega un campo "usuario" obligatorio, de 4 letras o más, con sus errores.
import { JsonPipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { email, form, FormField, FormRoot, minLength, required } from '@angular/forms/signals';

interface Registro {
  nombre: string;
  correo: string;
  clave: string;
}

// Simula una petición a un servidor que tarda un segundo.
function esperar(ms: number) {
  return new Promise((resolver) => setTimeout(resolver, ms));
}

@Component({
  selector: 'app-signal-forms',
  imports: [FormField, FormRoot, JsonPipe],
  template: `
    <form [formRoot]="registro">
      <label>
        Nombre
        <input [formField]="registro.nombre" style="display: block" />
      </label>
      @if (registro.nombre().touched()) {
        @for (error of registro.nombre().errors(); track error.kind) {
          <span class="error">{{ error.message }}</span>
        }
      }

      <label>
        Correo
        <input type="email" [formField]="registro.correo" style="display: block" />
      </label>
      @if (registro.correo().touched()) {
        @for (error of registro.correo().errors(); track error.kind) {
          <span class="error">{{ error.message }}</span>
        }
      }

      <label>
        Contraseña
        <input type="password" [formField]="registro.clave" style="display: block" />
      </label>
      @if (registro.clave().touched()) {
        @for (error of registro.clave().errors(); track error.kind) {
          <span class="error">{{ error.message }}</span>
        }
      }

      <p>
        <button type="submit" [disabled]="registro().submitting()">
          {{ registro().submitting() ? 'Enviando...' : 'Registrarme' }}
        </button>
      </p>
      @if (mensaje()) {
        <p class="exito">{{ mensaje() }}</p>
      }
    </form>

    <p>
      El signal "modelo" en este momento (¿el formulario es válido?
      {{ registro().valid() ? 'sí' : 'no' }}):
    </p>
    <pre>{{ modelo() | json }}</pre>
  `,
})
export class SignalForms {
  readonly modelo = signal<Registro>({ nombre: '', correo: '', clave: '' });
  readonly mensaje = signal('');

  readonly registro = form(
    this.modelo,
    (campo) => {
      required(campo.nombre, { message: 'El nombre es obligatorio.' });
      required(campo.correo, { message: 'El correo es obligatorio.' });
      email(campo.correo, { message: 'El correo no es válido.' });
      required(campo.clave, { message: 'La contraseña es obligatoria.' });
      minLength(campo.clave, 8, { message: 'Mínimo 8 caracteres.' });
    },
    {
      submission: {
        // Solo se ejecuta si el formulario es válido.
        action: async () => {
          await esperar(1000);
          this.mensaje.set(`¡Bienvenido, ${this.modelo().nombre}!`);
          this.registro().reset({ nombre: '', correo: '', clave: '' });
        },
      },
    },
  );
}
