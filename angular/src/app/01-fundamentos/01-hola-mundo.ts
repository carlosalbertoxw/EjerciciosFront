// Hola Mundo: tu primer componente
// --------------------------------
// En Angular la interfaz se construye con COMPONENTES. Un componente es una
// CLASE de TypeScript con el decorador @Component, que le dice a Angular:
//   - selector: la etiqueta HTML con la que se usa (<app-hola-mundo />).
//   - template: el HTML que dibuja. Con {{ }} se muestra una propiedad de la clase.
//   - imports:  otros componentes, directivas o pipes que usa la plantilla.
//
// La plantilla puede ir en un archivo aparte (templateUrl: './hola-mundo.html'),
// que es lo que genera el CLI con:  ng generate component hola-mundo
// En estas lecciones va dentro del mismo archivo para tenerlo todo junto.
//
// Prueba: cambia el texto, guarda el archivo y mira cómo la página se
// actualiza sola (eso lo hace "ng serve", el servidor de desarrollo).
import { Component } from '@angular/core';

@Component({
  selector: 'app-hola-mundo',
  template: `
    <h2>¡Hola, {{ nombre }}!</h2>
    <p>Este texto lo dibuja un componente de Angular.</p>
  `,
})
export class HolaMundo {
  // Las propiedades de la clase se pueden usar en la plantilla.
  nombre = 'mundo';
}
