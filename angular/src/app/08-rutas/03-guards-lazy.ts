// Guards y carga diferida (lazy loading)
// --------------------------------------
// GUARD: una función que decide si se puede entrar a una ruta. Devuelve:
//   - true                 → se entra,
//   - false                → no se entra,
//   - una UrlTree          → se redirige a otra ruta (por ejemplo, al login).
//
//     { path: 'panel', canActivate: [soloConSesion], ... }
//
// Ojo: un guard solo mejora la experiencia. La seguridad de verdad está en el
// servidor, que debe rechazar los datos si el usuario no tiene permiso.
//
// CARGA DIFERIDA: con loadComponent el código del componente se descarga
// solo cuando alguien entra a esa ruta, así la app inicial pesa menos:
//
//     { path: 'panel', loadComponent: () => import('./panel-privado').then((m) => m.PanelPrivado) }
//
// Toda esta app lo usa: mira lecciones.ts y app.routes.ts.
//
// Abre las herramientas de desarrollo (F12) → pestaña Red (Network) y entra al
// panel: verás que se descarga un archivo .js nuevo en ese momento.
//
// Reto: agrega otra página privada, "perfil", protegida por el mismo guard.
import { Component, inject, Injectable, signal } from '@angular/core';
import {
  CanActivateFn,
  Router,
  RouterLink,
  RouterLinkActive,
  RouterOutlet,
  Routes,
} from '@angular/router';

const BASE = '/08-rutas/03-guards-lazy';

@Injectable({ providedIn: 'root' })
export class SesionServicio {
  readonly usuario = signal<string | null>(null);

  entrar(nombre: string) {
    this.usuario.set(nombre);
  }

  salir() {
    this.usuario.set(null);
  }
}

// Guard funcional: puede usar inject() para pedir servicios.
export const soloConSesion: CanActivateFn = () => {
  const sesion = inject(SesionServicio);
  const router = inject(Router);
  return sesion.usuario() ? true : router.createUrlTree([BASE, 'entrar']);
};

@Component({
  selector: 'app-demo-portada',
  template: `<p>Página pública: cualquiera puede verla. Prueba a entrar al panel privado.</p>`,
})
export class DemoPortada {}

@Component({
  selector: 'app-demo-entrar',
  template: `
    <p>Necesitas iniciar sesión para ver el panel.</p>
    <button type="button" (click)="entrar()">Iniciar sesión como Ana</button>
  `,
})
export class DemoEntrar {
  private readonly sesion = inject(SesionServicio);
  private readonly router = inject(Router);

  entrar() {
    this.sesion.entrar('Ana');
    this.router.navigate([BASE, 'panel']);
  }
}

export const rutasGuardsLazy: Routes = [
  { path: '', component: DemoPortada },
  { path: 'entrar', component: DemoEntrar },
  {
    path: 'panel',
    canActivate: [soloConSesion],
    loadComponent: () => import('./panel-privado').then((m) => m.PanelPrivado),
  },
];

@Component({
  selector: 'app-guards-lazy',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  template: `
    <nav class="fila tarjeta">
      <a routerLink="." routerLinkActive="activo" [routerLinkActiveOptions]="exacta">Portada</a>
      <a routerLink="panel" routerLinkActive="activo">Panel privado 🔒</a>
      <span style="flex: 1"></span>
      @if (sesion.usuario(); as usuario) {
        <span>Hola, {{ usuario }}</span>
        <button type="button" class="secundario" (click)="salir()">Salir</button>
      } @else {
        <span class="concepto">Sin sesión</span>
      }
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
export class GuardsLazy {
  readonly exacta = { exact: true };
  protected readonly sesion = inject(SesionServicio);
  private readonly router = inject(Router);

  salir() {
    this.sesion.salir();
    this.router.navigate([BASE]);
  }
}
