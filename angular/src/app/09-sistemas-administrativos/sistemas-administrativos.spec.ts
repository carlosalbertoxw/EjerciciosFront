// Pruebas de las lecciones de sistemas administrativos y del proyecto CRUD: cada una hace lo que haría
// una persona (escribir, pulsar botones) y comprueba lo que ve en la tabla.
import { registerLocaleData } from '@angular/common';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import localeEsMx from '@angular/common/locales/es-MX';
import { DEFAULT_CURRENCY_CODE, LOCALE_ID, Type } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TablaRegistros } from './01-tabla-registros';
import { AccionesFila } from './02-acciones-fila';
import { FormularioCrearEditar } from './03-formulario-crear-editar';
import { EnviarApi } from './04-enviar-api';
import { BuscarOrdenarPaginar } from './05-buscar-ordenar-paginar';
import { ModalesAvisos } from './06-modales-avisos';
import { DisenoPanel } from './07-diseno-panel';
import { CrudProductos } from '../10-proyectos/03-crud-productos';

// jsdom todavía no sabe abrir ni cerrar un <dialog>. Si faltan esas funciones,
// ponemos una versión mínima que hace lo que necesitan las pruebas.
HTMLDialogElement.prototype.showModal ??= function (this: HTMLDialogElement) {
  this.open = true;
};
HTMLDialogElement.prototype.close ??= function (this: HTMLDialogElement) {
  this.open = false;
  this.dispatchEvent(new Event('close'));
};

const API = 'https://jsonplaceholder.typicode.com';

describe('Sistemas administrativos', () => {
  let fixture: ComponentFixture<unknown>;
  let pantalla: HTMLElement;

  // Funciones de ayuda para usar la pantalla como lo haría una persona.
  async function abrir(componente: Type<unknown>) {
    fixture = TestBed.createComponent(componente);
    pantalla = fixture.nativeElement;
    document.body.append(pantalla); // form="..." solo funciona dentro del documento
    await fixture.whenStable();
  }
  const texto = () => pantalla.textContent ?? '';
  const boton = (nombre: string) => {
    const encontrado = [...pantalla.querySelectorAll('button')].find(
      (b) => (b.getAttribute('aria-label') ?? b.textContent?.trim()) === nombre,
    );
    if (!encontrado) throw new Error(`No hay ningún botón "${nombre}"`);
    return encontrado;
  };
  async function pulsar(nombre: string) {
    boton(nombre).click();
    await fixture.whenStable();
  }
  const campo = (selector: string) => pantalla.querySelector<HTMLInputElement>(selector)!;
  async function escribir(selector: string, valor: string) {
    campo(selector).value = valor;
    campo(selector).dispatchEvent(new Event('input'));
    await fixture.whenStable();
  }
  const primeraColumna = () =>
    [...pantalla.querySelectorAll('tbody tr')].map((fila) =>
      (fila as HTMLTableRowElement).cells[0].textContent?.trim(),
    );
  // Repite la comprobación hasta que se cumple (el servidor simulado tarda un poco).
  const esperarTexto = (buscado: string) => vi.waitFor(() => expect(texto()).toContain(buscado));

  beforeEach(() => {
    registerLocaleData(localeEsMx);
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: LOCALE_ID, useValue: 'es-MX' },
        { provide: DEFAULT_CURRENCY_CODE, useValue: 'MXN' },
      ],
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
    localStorage.clear();
  });

  it('01: muestra la fecha guardada, no la del día anterior, y el total', async () => {
    await abrir(TablaRegistros);
    expect(texto()).toContain('5 mar 2026');
    expect(texto()).toContain('$23,770.50');

    campo('input[type=checkbox]').click();
    await fixture.whenStable();
    expect(texto()).toContain('Todavía no hay pedidos.');
  });

  it('02: edita en la fila, descarta con Cancelar y valida antes de guardar', async () => {
    await abrir(AccionesFila);
    await pulsar('Editar Ratón');
    expect(document.activeElement).toBe(campo('input[name=nombre]'));
    await escribir('input[name=nombre]', '');
    await pulsar('Guardar'); // el nombre es obligatorio: la fila sigue abierta
    await escribir('input[name=nombre]', 'Ratón inalámbrico');
    await escribir('input[name=precio]', '400');
    await pulsar('Guardar');
    expect(primeraColumna()).toEqual(['Teclado', 'Ratón inalámbrico', 'Monitor']);
    expect(texto()).toContain('$400.00');

    await pulsar('Editar Teclado');
    await escribir('input[name=nombre]', 'Otro');
    await pulsar('Cancelar');
    expect(primeraColumna()[0]).toBe('Teclado');
  });

  it('02: solo elimina si se confirma', async () => {
    const confirmar = vi.spyOn(window, 'confirm').mockReturnValue(false);
    await abrir(AccionesFila);
    await pulsar('Eliminar Monitor');
    expect(primeraColumna().length).toBe(3);

    confirmar.mockReturnValue(true);
    await pulsar('Eliminar Monitor');
    expect(primeraColumna()).toEqual(['Teclado', 'Ratón']);
  });

  it('03: carga los datos del cliente elegido, aunque ya se editara otro', async () => {
    await abrir(FormularioCrearEditar);
    await pulsar('Editar Ana Torres');
    expect(campo('[formControlName=correo]').value).toBe('ana@ejemplo.com');
    await pulsar('Editar Papelería Sol');
    expect(campo('[formControlName=correo]').value).toBe('ventas@sol.example');
    expect(campo('[formControlName=alta]').value).toBe('2025-11-03');

    await escribir('[formControlName=nombre]', 'Papelería Luna');
    await pulsar('Guardar cambios');
    expect(primeraColumna()).toEqual(['Ana Torres', 'Papelería Luna']);
    expect(campo('[formControlName=nombre]').value).toBe('');
  });

  it('03: muestra los errores, crea un cliente y vacía el formulario', async () => {
    await abrir(FormularioCrearEditar);
    await pulsar('Crear cliente');
    expect(texto()).toContain('El nombre es obligatorio.');

    await escribir('[formControlName=nombre]', 'Luis Vega');
    await escribir('[formControlName=correo]', 'luis@ejemplo.com');
    await escribir('[formControlName=alta]', '2026-02-01');
    await pulsar('Crear cliente');
    expect(primeraColumna()).toEqual(['Ana Torres', 'Papelería Sol', 'Luis Vega']);
    expect(campo('[formControlName=nombre]').value).toBe('');
    expect(texto()).not.toContain('El nombre es obligatorio.');
  });

  describe('04: enviar datos a una API', () => {
    let servidor: HttpTestingController;

    beforeEach(async () => {
      vi.spyOn(window, 'confirm').mockReturnValue(true);
      servidor = TestBed.inject(HttpTestingController);
      await abrir(EnviarApi);
      servidor.expectOne(`${API}/posts?_limit=4`).flush([
        { id: 1, title: 'Primera', body: 'a' },
        { id: 2, title: 'Segunda', body: 'b' },
      ]);
      await fixture.whenStable();
    });

    it('usa POST, PUT y DELETE y actualiza la tabla', async () => {
      await pulsar('Editar Primera');
      await escribir('[formControlName=title]', 'Cambiada');
      await pulsar('Guardar');
      expect(boton('Enviando...').disabled).toBe(true);
      const cambio = servidor.expectOne({ method: 'PUT', url: `${API}/posts/1` });
      cambio.flush(cambio.request.body);
      await fixture.whenStable();
      expect(texto()).toContain('Cambios guardados.');

      await escribir('[formControlName=title]', 'Nueva');
      await escribir('[formControlName=body]', 'c');
      await pulsar('Guardar');
      const alta = servidor.expectOne({ method: 'POST', url: `${API}/posts` });
      alta.flush({ ...alta.request.body, id: 101 });
      await fixture.whenStable();

      await pulsar('Eliminar Segunda');
      servidor.expectOne({ method: 'DELETE', url: `${API}/posts/2` }).flush({});
      await fixture.whenStable();
      expect(primeraColumna()).toEqual(['Nueva', 'Cambiada']);
    });

    it('si el servidor falla, avisa y no toca la tabla', async () => {
      await pulsar('Eliminar Primera');
      servidor
        .expectOne({ method: 'DELETE', url: `${API}/posts/1` })
        .flush({}, { status: 500, statusText: 'Error' });
      await fixture.whenStable();
      expect(texto()).toContain('el servidor respondió 500');
      expect(primeraColumna()).toEqual(['Primera', 'Segunda']);
      expect(boton('Eliminar Primera').disabled).toBe(false);
    });
  });

  it('05: busca sin acentos y vuelve a la página 1', async () => {
    await abrir(BuscarOrdenarPaginar);
    await pulsar('Siguiente');
    await pulsar('Siguiente');
    expect(primeraColumna()).toEqual(['Karen Ortiz', 'Óscar León']);
    expect(boton('Siguiente').disabled).toBe(true);

    await escribir('input[type=search]', 'nunez');
    expect(primeraColumna()).toEqual(['Carla Núñez']);
    expect(texto()).toContain('Página 1 de 1');
  });

  it('05: ordena por sueldo como número, en los dos sentidos', async () => {
    await abrir(BuscarOrdenarPaginar);
    const sueldo = () => pantalla.querySelector<HTMLElement>('th.numero')!;
    sueldo().querySelector('button')!.click();
    await fixture.whenStable();
    expect(primeraColumna()[0]).toBe('Fabián Cruz');
    sueldo().querySelector('button')!.click();
    await fixture.whenStable();
    expect(primeraColumna()[0]).toBe('Gloria Peña');
    expect(sueldo().getAttribute('aria-sort')).toBe('descending');
  });

  it('06: crea y elimina desde ventanas y muestra avisos', async () => {
    await abrir(ModalesAvisos);
    await pulsar('Nueva categoría');
    expect(pantalla.querySelector('dialog[open]')).not.toBeNull();
    await escribir('input[name=nombre]', 'Muebles');
    await pulsar('Crear');
    expect(texto()).toContain('Categoría "Muebles" creada.');
    expect(pantalla.querySelector('dialog[open]')).toBeNull();

    await pulsar('Eliminar Limpieza');
    await pulsar('Cancelar');
    expect(primeraColumna().length).toBe(4);

    await pulsar('Eliminar Limpieza');
    await pulsar('Sí, eliminar');
    expect(primeraColumna()).toEqual(['Papelería', 'Cómputo', 'Muebles']);
  });

  it('07: la venta registrada llega a la tabla y a los totales, y no se pierde', async () => {
    await abrir(DisenoPanel);
    expect(texto()).toContain('$16,950.00');
    await escribir('[formControlName=concepto]', 'Mesa');
    await escribir('[formControlName=total]', '1000');
    await pulsar('Registrar venta');
    expect(texto()).toContain('$17,950.00');

    await pulsar('Ajustes');
    await escribir('input[name=empresa]', 'Mi tienda');
    await pulsar('Guardar ajustes');
    expect(pantalla.querySelector('.encabezado')?.textContent).toContain('Mi tienda');

    await pulsar('Ventas');
    expect(primeraColumna()[0]).toBe('Mesa');
  });

  describe('Proyecto: CRUD de productos', () => {
    const guardados = () =>
      JSON.parse(localStorage.getItem('angular-ejercicios:productos')!).map(
        (p: { codigo: string }) => p.codigo,
      );

    beforeEach(async () => {
      await abrir(CrudProductos);
      await vi.waitFor(() => expect(primeraColumna().length).toBe(5));
    });

    it('valida, rechaza códigos repetidos y crea el producto', async () => {
      await pulsar('Nuevo producto');
      await pulsar('Guardar');
      expect(texto()).toContain('El nombre es obligatorio.');

      await escribir('[formControlName=codigo]', 'TEC-01');
      await escribir('[formControlName=nombre]', 'Alfombra');
      await escribir('[formControlName=precio]', '99.5');
      await pulsar('Guardar');
      await esperarTexto('Ya existe un producto');
      expect(campo('[formControlName=nombre]').value).toBe('Alfombra');

      await escribir('[formControlName=codigo]', 'ALF-01');
      await pulsar('Guardar');
      await esperarTexto('"Alfombra" creado.');
      expect(primeraColumna()[0]).toBe('ALF-01');
      expect(guardados()).toContain('ALF-01');
      expect(pantalla.querySelector('dialog[open]')).toBeNull();
    });

    it('edita un producto con sus datos cargados', async () => {
      await pulsar('Editar Cuaderno');
      expect(campo('[formControlName=codigo]').value).toBe('CUA-01');
      await escribir('[formControlName=nombre]', 'Cuaderno rayado');
      await pulsar('Guardar');
      expect(boton('Cancelar').disabled).toBe(true); // mientras guarda no se puede cancelar
      // Aunque la ventana se cierre antes (tecla Esc), el aviso tiene que salir.
      pantalla.querySelector<HTMLDialogElement>('dialog[open]')!.close();
      await fixture.whenStable();
      await esperarTexto('"Cuaderno rayado" actualizado.');
      expect(boton('Editar Cuaderno rayado')).toBeTruthy();
      expect(guardados().length).toBe(7);
    });

    it('al vaciar la última página, muestra la anterior', async () => {
      await pulsar('Siguiente');
      for (const nombre of ['Silla', 'Teclado']) {
        await pulsar(`Eliminar ${nombre}`);
        await pulsar('Sí, eliminar');
        await esperarTexto(`"${nombre}" eliminado.`);
      }
      expect(texto()).toContain('Página 1 de 1');
      expect(primeraColumna().length).toBe(5);
      expect(guardados()).not.toContain('SIL-01');
    });
  });
});
