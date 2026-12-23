// Pipes: dar formato en la plantilla
// ----------------------------------
// Un pipe transforma un valor SOLO para mostrarlo, sin cambiar el dato:
//     {{ valor | nombreDelPipe }}
//     {{ valor | nombreDelPipe: opcion1 : opcion2 }}    // con opciones
//     {{ valor | pipe1 | pipe2 }}                       // encadenados
//
// Angular trae varios en @angular/common. Hay que añadirlos a "imports":
//   UpperCasePipe, LowerCasePipe, TitleCasePipe   → mayúsculas y minúsculas
//   DatePipe                                      → fechas
//   CurrencyPipe, DecimalPipe, PercentPipe        → números
//   SlicePipe                                     → una parte de un texto o array
//   JsonPipe                                      → ver un objeto (útil para depurar)
//
// Fechas, números y monedas usan el idioma configurado en app.config.ts
// (español de México y pesos mexicanos).
//
// Reto: muestra solo el nombre del día de la fecha ('EEEE') y el precio en euros.
import {
  CurrencyPipe,
  DatePipe,
  DecimalPipe,
  JsonPipe,
  LowerCasePipe,
  PercentPipe,
  SlicePipe,
  TitleCasePipe,
  UpperCasePipe,
} from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-pipes',
  imports: [
    UpperCasePipe,
    LowerCasePipe,
    TitleCasePipe,
    DatePipe,
    CurrencyPipe,
    DecimalPipe,
    PercentPipe,
    SlicePipe,
    JsonPipe,
  ],
  template: `
    <h3>Texto</h3>
    <ul>
      <li>uppercase: {{ frase | uppercase }}</li>
      <li>lowercase: {{ frase | lowercase }}</li>
      <li>titlecase: {{ frase | titlecase }}</li>
      <li>slice:0:12: {{ frase | slice: 0 : 12 }}...</li>
    </ul>

    <h3>Fechas</h3>
    <ul>
      <li>date: {{ fecha | date }}</li>
      <li>date:'fullDate': {{ fecha | date: 'fullDate' }}</li>
      <li>date:'dd/MM/yyyy HH:mm': {{ fecha | date: 'dd/MM/yyyy HH:mm' }}</li>
    </ul>

    <h3>Números</h3>
    <ul>
      <li>currency: {{ precio | currency }}</li>
      <li>currency:'USD': {{ precio | currency: 'USD' }}</li>
      <li>number:'1.2-2': {{ pi | number: '1.2-2' }}</li>
      <li>percent: {{ avance | percent }}</li>
    </ul>

    <h3>Encadenados y JSON</h3>
    <p>{{ frase | slice: 0 : 7 | uppercase }}</p>
    <pre>{{ producto | json }}</pre>
  `,
})
export class Pipes {
  readonly frase = 'aprendiendo angular desde cero';
  readonly fecha = new Date(2026, 11, 6, 15, 30);
  readonly precio = 1234.5;
  readonly pi = 3.14159;
  readonly avance = 0.75;
  readonly producto = { id: 1, nombre: 'Teclado', etiquetas: ['usb', 'mecánico'] };
}
