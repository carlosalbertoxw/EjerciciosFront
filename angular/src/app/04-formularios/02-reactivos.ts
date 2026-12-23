// Formularios reactivos
// ---------------------
// El formulario se define en la CLASE (no en la plantilla), con sus valores
// iniciales y sus validaciones. Es la forma más usada en proyectos Angular
// existentes, así que la verás mucho.
//
//     imports: [ReactiveFormsModule]
//     formulario = new FormGroup({
//       correo: new FormControl('', [Validators.required, Validators.email]),
//     });
//
//     <form [formGroup]="formulario" (ngSubmit)="enviar()">
//       <input formControlName="correo" />
//
// Cada control sabe si es válido (valid/invalid), si el usuario lo tocó
// (touched) y qué errores tiene (errors). Solo mostramos los errores de los
// campos que ya se tocaron para no regañar antes de tiempo.
//
// Importante: validar en el navegador mejora la experiencia, pero el servidor
// SIEMPRE debe volver a validar: cualquiera puede saltarse el JavaScript.
//
// Reto: agrega un campo "nombre" obligatorio, de 3 letras o más, con sus errores.
import { Component, signal } from '@angular/core';
import {
  AbstractControl,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';

// Validador propio: comprueba que las dos contraseñas coincidan.
function clavesIguales(grupo: AbstractControl): ValidationErrors | null {
  const clave = grupo.get('clave')?.value;
  const repetir = grupo.get('repetir')?.value;
  return clave === repetir ? null : { noCoinciden: true };
}

@Component({
  selector: 'app-reactivos',
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="formulario" (ngSubmit)="enviar()" novalidate>
      <label>
        Correo
        <input type="email" formControlName="correo" style="display: block" />
      </label>
      @if (formulario.controls.correo.touched && formulario.controls.correo.errors; as errores) {
        @if (errores['required']) {
          <span class="error">El correo es obligatorio.</span>
        } @else if (errores['email']) {
          <span class="error">El correo no es válido.</span>
        }
      }

      <label>
        Contraseña
        <input type="password" formControlName="clave" style="display: block" />
      </label>
      @if (formulario.controls.clave.touched && formulario.controls.clave.errors; as errores) {
        @if (errores['required']) {
          <span class="error">La contraseña es obligatoria.</span>
        } @else if (errores['minlength']) {
          <span class="error">Mínimo {{ errores['minlength'].requiredLength }} caracteres.</span>
        } @else if (errores['pattern']) {
          <span class="error">Debe incluir al menos un número.</span>
        }
      }

      <label>
        Repite la contraseña
        <input type="password" formControlName="repetir" style="display: block" />
      </label>
      @if (formulario.controls.repetir.touched && formulario.errors?.['noCoinciden']) {
        <span class="error">Las contraseñas no coinciden.</span>
      }

      <p><button type="submit">Crear cuenta</button></p>
      @if (mensaje()) {
        <p class="exito">{{ mensaje() }}</p>
      }
    </form>
  `,
})
export class Reactivos {
  readonly formulario = new FormGroup(
    {
      // nonNullable: al reiniciar vuelve a '' en lugar de null.
      correo: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required, Validators.email],
      }),
      clave: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required, Validators.minLength(8), Validators.pattern(/\d/)],
      }),
      repetir: new FormControl('', { nonNullable: true }),
    },
    { validators: clavesIguales }, // validador de todo el grupo
  );

  readonly mensaje = signal('');

  enviar() {
    if (this.formulario.invalid) {
      // Marca todos como tocados para que se vean todos los errores.
      this.formulario.markAllAsTouched();
      return;
    }
    const { correo } = this.formulario.getRawValue();
    this.mensaje.set(`¡Cuenta creada para ${correo}!`);
    this.formulario.reset();
  }
}
