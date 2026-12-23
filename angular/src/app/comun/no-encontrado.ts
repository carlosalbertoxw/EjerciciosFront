import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-no-encontrado',
  imports: [RouterLink],
  template: `
    <h1>Página no encontrada</h1>
    <p>Esa dirección no existe. <a routerLink="/">Volver al inicio</a></p>
  `,
})
export class NoEncontrado {}
