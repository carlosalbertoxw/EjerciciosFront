// Componente raíz. Así lo genera el CLI: la lógica en app.ts, la plantilla en
// app.html y los estilos en app.css. En las lecciones la plantilla va dentro
// del mismo archivo (template: `...`) para tener todo junto; las dos formas son
// equivalentes.
import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
