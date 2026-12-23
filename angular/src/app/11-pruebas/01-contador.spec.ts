// Pruebas del componente Contador (src/app/11-pruebas/01-contador.ts).
// Ejecuta:  npm test
//
// Estructura de una prueba:
//   describe('qué pruebo', () => {
//     it('qué debería pasar', async () => {
//       1. Preparar: crear el componente   → TestBed.createComponent(Contador)
//       2. Actuar: lo que haría el usuario → boton.click()
//       3. Comprobar: el resultado         → expect(texto).toBe('1')
//     });
//   });
//
// fixture.whenStable() espera a que Angular termine de actualizar la
// pantalla después de cada cambio.
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Contador } from './01-contador';

describe('Contador', () => {
  let fixture: ComponentFixture<Contador>;
  let pantalla: HTMLElement;

  // Funciones de ayuda para buscar elementos como lo haría un usuario.
  const valor = () => pantalla.querySelector('output')?.textContent?.trim();
  const boton = (texto: string) =>
    [...pantalla.querySelectorAll('button')].find((b) => b.textContent?.trim() === texto)!;

  beforeEach(async () => {
    fixture = TestBed.createComponent(Contador);
    pantalla = fixture.nativeElement;
    await fixture.whenStable();
  });

  it('empieza en 0', () => {
    expect(valor()).toBe('0');
  });

  it('acepta un valor inicial', async () => {
    fixture.componentRef.setInput('inicial', 5);
    await fixture.whenStable();
    expect(valor()).toBe('5');
  });

  it('suma 1 al pulsar "Sumar"', async () => {
    boton('Sumar').click();
    await fixture.whenStable();
    expect(valor()).toBe('1');
  });

  it('no deja bajar de 0', async () => {
    fixture.componentRef.setInput('inicial', 1);
    await fixture.whenStable();

    boton('Restar').click();
    await fixture.whenStable();

    expect(valor()).toBe('0');
    expect(boton('Restar').disabled).toBe(true);
  });
});
