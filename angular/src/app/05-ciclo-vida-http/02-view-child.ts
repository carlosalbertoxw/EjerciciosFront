// Referencias a elementos: variables de plantilla y viewChild
// -----------------------------------------------------------
// A veces necesitas el elemento HTML real, por ejemplo para darle el foco.
//
// 1. Variable de plantilla: #nombre marca un elemento y lo puedes usar en la
//    misma plantilla:
//        <input #campo />  <button (click)="campo.focus()">Foco</button>
//
// 2. viewChild(): para usar ese elemento desde la CLASE.
//        campo = viewChild.required<ElementRef<HTMLInputElement>>('campo');
//        this.campo().nativeElement.focus();
//
// Además, una propiedad normal de la clase (sin signal) sirve para guardar
// datos que no se muestran, como el id de un setInterval.
//
// Reto: agrega un botón "Vuelta" que guarde los segundos actuales en una lista.
import { Component, ElementRef, OnDestroy, signal, viewChild } from '@angular/core';

@Component({
  selector: 'app-view-child',
  template: `
    <h3>Variable de plantilla</h3>
    <div class="fila">
      <input #directo placeholder="Foco desde la plantilla" aria-label="Primer campo" />
      <button type="button" (click)="directo.focus()">Dar foco</button>
    </div>

    <h3>viewChild desde la clase</h3>
    <div class="fila">
      <input #campo placeholder="Foco desde la clase" aria-label="Segundo campo" />
      <button type="button" (click)="enfocarYSeleccionar()">Dar foco y seleccionar</button>
    </div>

    <h3>Cronómetro</h3>
    <p style="font-size: 1.5rem">{{ segundos() }} s</p>
    <div class="fila">
      <button type="button" (click)="iniciar()">Iniciar</button>
      <button type="button" class="secundario" (click)="detener()">Pausar</button>
      <button type="button" class="secundario" (click)="reiniciar()">Reiniciar</button>
    </div>
  `,
})
export class ReferenciasElementos implements OnDestroy {
  private readonly campo = viewChild.required<ElementRef<HTMLInputElement>>('campo');

  readonly segundos = signal(0);
  private intervalo: ReturnType<typeof setInterval> | null = null;

  enfocarYSeleccionar() {
    const input = this.campo().nativeElement;
    input.value = 'Texto seleccionado';
    input.focus();
    input.select();
  }

  iniciar() {
    if (this.intervalo) return; // ya está en marcha
    this.intervalo = setInterval(() => this.segundos.update((s) => s + 1), 1000);
  }

  detener() {
    if (this.intervalo) clearInterval(this.intervalo);
    this.intervalo = null;
  }

  reiniciar() {
    this.detener();
    this.segundos.set(0);
  }

  ngOnDestroy() {
    this.detener();
  }
}
