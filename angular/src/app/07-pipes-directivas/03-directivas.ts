// Directivas de atributo
// ----------------------
// Una DIRECTIVA añade comportamiento a un elemento que ya existe. Es como un
// componente pero sin plantilla propia: se aplica como un atributo.
//     <p appResaltar="gold">Pasa el ratón por aquí</p>
//
// Dentro de @Directive:
//   - selector: '[appResaltar]' → se aplica a los elementos con ese atributo.
//   - host: conecta la directiva con su elemento ("host"):
//       '(mouseenter)': 'metodo()'           escuchar eventos del elemento
//       '[style.backgroundColor]': 'valor'   cambiar sus propiedades
//   - input(): para recibir opciones, igual que en un componente.
//
// Has usado directivas sin saberlo: ngModel, formControlName y routerLink lo son.
// En un proyecto real cada directiva va en su archivo:  ng generate directive resaltar
//
// Reto: crea una directiva que ponga un borde rojo a un input vacío al salir de él.
import {
  afterNextRender,
  Component,
  computed,
  Directive,
  ElementRef,
  inject,
  input,
  signal,
} from '@angular/core';

@Directive({
  selector: '[appResaltar]',
  host: {
    '(mouseenter)': 'activo.set(true)',
    '(mouseleave)': 'activo.set(false)',
    '[style.backgroundColor]': 'activo() ? colorFinal() : ""',
    '[style.transition]': '"background-color 0.2s"',
  },
})
export class Resaltar {
  // El input se llama igual que la directiva: <p appResaltar="gold">
  readonly color = input('', { alias: 'appResaltar' });
  // Si se escribe solo <p appResaltar> el valor llega vacío: usamos un amarillo.
  protected readonly colorFinal = computed(() => this.color() || '#fef08a');
  protected readonly activo = signal(false);
}

@Directive({
  selector: '[appAutoFoco]',
})
export class AutoFoco {
  // ElementRef da acceso al elemento HTML real donde se aplicó la directiva.
  private readonly elemento = inject<ElementRef<HTMLElement>>(ElementRef);

  constructor() {
    // afterNextRender espera a que el elemento ya esté dibujado en la página.
    afterNextRender(() => this.elemento.nativeElement.focus());
  }
}

@Component({
  selector: 'app-directivas',
  imports: [Resaltar, AutoFoco],
  template: `
    <p appResaltar>Pasa el ratón por aquí (color por defecto).</p>
    <p appResaltar="#bbf7d0">Y por aquí (verde).</p>
    <p [appResaltar]="colorElegido()">
      Y por aquí, con el color elegido:
      <input type="color" [value]="colorElegido()" (input)="cambiarColor($event)" />
    </p>

    <label>
      Este input recibe el foco al aparecer gracias a appAutoFoco:
      <input appAutoFoco placeholder="Tengo el foco" />
    </label>
  `,
})
export class Directivas {
  readonly colorElegido = signal('#bfdbfe');

  cambiarColor(evento: Event) {
    this.colorElegido.set((evento.target as HTMLInputElement).value);
  }
}
