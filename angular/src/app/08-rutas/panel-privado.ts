// Componente que se carga de forma diferida (ver 03-guards-lazy.ts).
// Este archivo no se descarga hasta que alguien entra a la ruta "panel".
import { Component, inject } from '@angular/core';
import { SesionServicio } from './03-guards-lazy';

@Component({
  selector: 'app-panel-privado',
  template: `
    <div class="tarjeta" style="background: #f0fdf4">
      <h3>🔓 Panel privado</h3>
      <p>Bienvenida, {{ sesion.usuario() }}. Solo ves esto porque el guard te dejó pasar.</p>
    </div>
  `,
})
export class PanelPrivado {
  protected readonly sesion = inject(SesionServicio);
}
