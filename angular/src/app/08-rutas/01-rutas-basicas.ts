// Rutas con Angular Router
// ------------------------
// Una SPA (Single Page Application) carga una sola página HTML y cambia el
// contenido según la URL sin recargar. El Router de Angular se encarga de eso.
//
// Piezas principales:
// - Una lista de rutas (Routes): qué componente va en cada dirección.
//       { path: 'acerca', component: Acerca }
//       { path: '**', component: NoEncontrada }   // cualquier otra: 404
// - provideRouter(rutas) en app.config.ts activa el router.
// - <router-outlet />: el hueco donde se dibuja el componente de la ruta actual.
// - routerLink="acerca": un enlace que cambia la URL SIN recargar la página.
//   (Con un href normal el navegador recargaría todo y perderías el estado.)
// - routerLinkActive="clase": añade esa clase al enlace de la ruta activa.
//
// Toda esta app usa el router: mira app.routes.ts. Aquí tienes un mini sitio
// con sus propias rutas (rutasBasicas, más abajo), que app.routes.ts coloca
// como rutas hijas de esta lección. Fíjate en la barra de direcciones.
//
// Reto: agrega una página "Productos" con su enlace en el menú.
import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet, Routes } from '@angular/router';

@Component({
  selector: 'app-demo-inicio',
  template: `<p>Bienvenido al mini sitio. Usa el menú para navegar.</p>`,
})
export class DemoInicio {}

@Component({
  selector: 'app-demo-acerca',
  template: `<p>Somos una tienda ficticia creada para aprender Angular Router.</p>`,
})
export class DemoAcerca {}

@Component({
  selector: 'app-demo-contacto',
  template: `<p>Escríbenos a hola&#64;ejemplo.com</p>`,
})
export class DemoContacto {}

@Component({
  selector: 'app-demo-no-encontrada',
  imports: [RouterLink],
  template: `
    <p class="error">
      Esta página del mini sitio no existe. <a routerLink="..">Volver al inicio</a>
    </p>
  `,
})
export class DemoNoEncontrada {}

// Las rutas del mini sitio. Son relativas a la dirección de la lección.
export const rutasBasicas: Routes = [
  { path: '', component: DemoInicio },
  { path: 'acerca', component: DemoAcerca },
  { path: 'contacto', component: DemoContacto },
  { path: '**', component: DemoNoEncontrada },
];

@Component({
  selector: 'app-rutas-basicas',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  template: `
    <nav class="fila tarjeta">
      <a routerLink="." routerLinkActive="activo" [routerLinkActiveOptions]="exacta">Inicio</a>
      <a routerLink="acerca" routerLinkActive="activo">Acerca de</a>
      <a routerLink="contacto" routerLinkActive="activo">Contacto</a>
      <a routerLink="no-existe">Enlace roto</a>
    </nav>

    <router-outlet />
  `,
  styles: `
    a {
      text-decoration: none;
    }
    .activo {
      font-weight: bold;
      text-decoration: underline;
    }
  `,
})
export class RutasBasicas {
  // exact: el enlace solo se marca activo en esa ruta exacta, no en sus hijas.
  readonly exacta = { exact: true };
}
