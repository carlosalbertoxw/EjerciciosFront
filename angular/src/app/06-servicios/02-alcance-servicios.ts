// Alcance de un servicio: compartido o uno por componente
// -------------------------------------------------------
// ¿Dónde se registra (se "provee") un servicio? Eso decide cuántas copias hay:
//
// - @Injectable({ providedIn: 'root' }) → UNA instancia para toda la app.
//   Todos los que hacen inject() reciben la misma (lección anterior).
//
// - @Component({ providers: [ContadorServicio] }) → cada instancia de ese
//   componente recibe SU PROPIA copia del servicio, compartida solo con sus
//   hijos. Al destruirse el componente, también se destruye su servicio.
//
// En el ejemplo, cada Panel provee su propio ContadorServicio. Los botones de
// dentro de un panel comparten contador; los de otro panel, no.
//
// Reto: cambia a @Injectable({ providedIn: 'root' }) y quita "providers" de Panel.
// ¿Qué pasa con los dos contadores?
import { Component, inject, Injectable, input, signal } from '@angular/core';

// Sin providedIn: solo existe donde un componente lo ponga en "providers".
@Injectable()
export class ContadorServicio {
  readonly valor = signal(0);
  sumar() {
    this.valor.update((v) => v + 1);
  }
}

@Component({
  selector: 'app-boton-sumar',
  template: `<button type="button" (click)="contador.sumar()">{{ texto() }}: sumar</button>`,
})
export class BotonSumar {
  readonly texto = input('');
  // Angular busca el servicio subiendo por los componentes padre hasta encontrarlo.
  protected readonly contador = inject(ContadorServicio);
}

@Component({
  selector: 'app-panel',
  imports: [BotonSumar],
  providers: [ContadorServicio], // ← una copia nueva para cada <app-panel>
  template: `
    <div class="tarjeta">
      <h3>{{ titulo() }}: {{ contador.valor() }}</h3>
      <div class="fila">
        <app-boton-sumar texto="Botón A" />
        <app-boton-sumar texto="Botón B" />
      </div>
    </div>
  `,
})
export class Panel {
  readonly titulo = input('');
  protected readonly contador = inject(ContadorServicio);
}

@Component({
  selector: 'app-alcance-servicios',
  imports: [Panel],
  template: `
    <app-panel titulo="Panel 1" />
    <app-panel titulo="Panel 2" />
  `,
})
export class AlcanceServicios {}
