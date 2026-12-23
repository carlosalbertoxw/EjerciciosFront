// Eventos
// -------
// Para responder al usuario se escribe el nombre del evento entre PARÉNTESIS
// y el código a ejecutar:
//     <button (click)="saludar('Ana')">Saludar</button>
//
// - $event es el objeto del evento: $event.target, $event.key...
// - Angular tiene atajos de teclado: (keyup.enter), (keydown.escape)...
// - Cualquier evento del DOM sirve: (input), (mouseenter), (submit), (blur)...
//
// Abre la consola (F12) para ver los mensajes. En la siguiente lección
// usaremos signals para mostrar los cambios en la propia página.
//
// Reto: escribe otro mensaje en la consola cuando se pulse la tecla Escape.
import { Component } from '@angular/core';

@Component({
  selector: 'app-eventos',
  template: `
    <div class="fila">
      <button type="button" (click)="saludar('Ana')">Saludar a Ana</button>
      <button type="button" (click)="saludar('Luis')">Saludar a Luis</button>
    </div>

    <label>
      Escribe y mira la consola:
      <input (input)="alEscribir($event)" (keyup.enter)="alPulsarEnter()" />
    </label>

    <p
      class="tarjeta"
      (mouseenter)="registrar('El ratón entró')"
      (mouseleave)="registrar('El ratón salió')"
    >
      Pasa el ratón por encima de esta caja.
    </p>

    <form class="fila" (submit)="alEnviar($event)">
      <input aria-label="Texto para enviar" placeholder="Pulsa Enter o el botón" />
      <button type="submit">Enviar</button>
    </form>
  `,
})
export class Eventos {
  saludar(nombre: string) {
    alert(`¡Hola, ${nombre}!`);
  }

  alEscribir(evento: Event) {
    // TypeScript no sabe qué elemento lanzó el evento: le decimos que es un input.
    const input = evento.target as HTMLInputElement;
    console.log('Texto actual:', input.value);
  }

  alPulsarEnter() {
    console.log('Pulsaste Enter');
  }

  registrar(mensaje: string) {
    console.log(mensaje);
  }

  alEnviar(evento: Event) {
    evento.preventDefault(); // evita que el navegador recargue la página
    console.log('Formulario enviado sin recargar');
  }
}
