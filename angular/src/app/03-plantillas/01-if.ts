// @if: mostrar u ocultar según una condición
// -------------------------------------------
//     @if (condicion) {
//       ...se dibuja si es verdadera
//     } @else if (otraCondicion) {
//       ...
//     } @else {
//       ...en cualquier otro caso
//     }
//
// Con "as" puedes guardar el resultado de la condición en una variable:
//     @if (usuario(); as u) { Hola, {{ u.nombre }} }
//
// Lo que no cumple la condición NO existe en la página (no solo se oculta).
// Si en código antiguo ves *ngIf, es la forma anterior de hacer lo mismo.
//
// Reto: agrega el rol "editor", con su botón para entrar y su propio mensaje.
import { Component, signal } from '@angular/core';

interface Usuario {
  nombre: string;
  rol: 'admin' | 'lector';
}

@Component({
  selector: 'app-if',
  template: `
    @if (usuario(); as u) {
      <p>Bienvenido de nuevo, {{ u.nombre }} ({{ u.rol }}).</p>
      @if (u.rol === 'admin') {
        <p class="exito">Tienes permisos de administrador.</p>
      }
      <button type="button" class="secundario" (click)="usuario.set(null)">Cerrar sesión</button>
    } @else {
      <p>No has iniciado sesión.</p>
      <div class="fila">
        <button type="button" (click)="entrar('Ana', 'admin')">Entrar como Ana (admin)</button>
        <button type="button" (click)="entrar('Luis', 'lector')">Entrar como Luis (lector)</button>
      </div>
    }

    <p>
      Puntos: {{ puntos() }} →
      @if (puntos() >= 10) {
        <strong>Experto</strong>
      } @else if (puntos() >= 5) {
        <strong>Intermedio</strong>
      } @else {
        <strong>Principiante</strong>
      }
      <button type="button" (click)="puntos.set(puntos() + 1)">+1 punto</button>
    </p>
  `,
})
export class ControlIf {
  readonly usuario = signal<Usuario | null>(null);
  readonly puntos = signal(0);

  entrar(nombre: string, rol: Usuario['rol']) {
    this.usuario.set({ nombre, rol });
  }
}
