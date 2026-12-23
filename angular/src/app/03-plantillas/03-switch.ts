// @switch: elegir entre varios casos
// ----------------------------------
// Como el switch de JavaScript, pero en la plantilla. Útil cuando una misma
// variable puede tener varios valores y cada uno muestra algo distinto.
//
//     @switch (estado()) {
//       @case ('cargando') { <p>Cargando...</p> }
//       @case ('error')    { <p>Algo falló</p> }
//       @default           { <p>Listo</p> }
//     }
//
// A diferencia de JavaScript, no hace falta "break": solo se dibuja un caso.
//
// Reto: agrega el estado "cancelado" con su botón y su mensaje.
import { Component, signal } from '@angular/core';

type Pedido = 'recibido' | 'preparando' | 'en-camino' | 'entregado';

@Component({
  selector: 'app-switch',
  template: `
    <div class="fila">
      @for (paso of pasos; track paso) {
        <button type="button" [class.secundario]="paso !== pedido()" (click)="pedido.set(paso)">
          {{ paso }}
        </button>
      }
    </div>

    <div class="tarjeta">
      @switch (pedido()) {
        @case ('recibido') {
          <p>📝 Recibimos tu pedido.</p>
        }
        @case ('preparando') {
          <p>👩‍🍳 Estamos preparando tu pedido.</p>
        }
        @case ('en-camino') {
          <p>🛵 Tu pedido va en camino.</p>
        }
        @default {
          <p class="exito">✅ ¡Entregado! Buen provecho.</p>
        }
      }
    </div>
  `,
})
export class ControlSwitch {
  readonly pasos: Pedido[] = ['recibido', 'preparando', 'en-camino', 'entregado'];
  readonly pedido = signal<Pedido>('recibido');
}
