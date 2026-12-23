// Prueba de humo: abre cada lección por su URL y comprueba que se dibuja sin errores.
// Las peticiones HTTP se responden con datos falsos para no depender de internet.
import { Location, registerLocaleData } from '@angular/common';
import { HttpResponse, provideHttpClient, withInterceptors } from '@angular/common/http';
import localeEsMx from '@angular/common/locales/es-MX';
import { DEFAULT_CURRENCY_CODE, LOCALE_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { of } from 'rxjs';
import { routes } from './app.routes';
import { todasLasLecciones } from './lecciones';

const usuarioFalso = {
  id: 1,
  name: 'Usuaria de prueba',
  email: 'prueba@ejemplo.com',
  phone: '000',
  website: 'ejemplo.com',
  company: { name: 'Ejemplo' },
};

// Interceptor que responde al instante sin salir a internet.
const servidorFalso = withInterceptors([
  (peticion) =>
    of(
      new HttpResponse({
        status: 200,
        body: /\/users\/\d+$/.test(peticion.url) ? usuarioFalso : [usuarioFalso],
      }),
    ),
]);

async function abrir(url: string) {
  const harness = await RouterTestingHarness.create(url);
  return harness.routeNativeElement as HTMLElement;
}

describe('Aplicación de lecciones', () => {
  beforeEach(() => {
    registerLocaleData(localeEsMx);
    TestBed.configureTestingModule({
      providers: [
        provideRouter(routes, withComponentInputBinding()),
        provideHttpClient(servidorFalso),
        { provide: LOCALE_ID, useValue: 'es-MX' },
        { provide: DEFAULT_CURRENCY_CODE, useValue: 'MXN' },
      ],
    });
  });

  afterEach(() => localStorage.clear());

  it('la página de inicio enlaza todas las lecciones', async () => {
    const pagina = await abrir('/');
    expect(pagina.querySelectorAll('li a').length).toBe(todasLasLecciones.length);
  });

  it('muestra una página 404 para direcciones desconocidas', async () => {
    const pagina = await abrir('/no-existe');
    expect(pagina.querySelector('h1')?.textContent).toBe('Página no encontrada');
  });

  for (const leccion of todasLasLecciones) {
    it(`dibuja la lección ${leccion.ruta}`, async () => {
      const pagina = await abrir(`/${leccion.ruta}`);
      expect(pagina.querySelector('h1')?.textContent).toBe(leccion.titulo);
      expect(pagina.querySelector('.demo')?.children.length).toBeGreaterThan(1);
    });
  }

  describe('rutas de la sección 08', () => {
    it('lee el parámetro :id y enlaza de vuelta al listado', async () => {
      const pagina = await abrir('/08-rutas/02-parametros/producto/2');
      expect(pagina.querySelector('.demo h3')?.textContent).toBe('Ratón');
      const listado = [...pagina.querySelectorAll('.demo a')].find(
        (a) => a.textContent === 'Ir al listado',
      );
      expect(listado?.getAttribute('href')).toBe('/08-rutas/02-parametros');
    });

    it('filtra con el query param ?q=', async () => {
      const pagina = await abrir('/08-rutas/02-parametros?q=mon');
      const productos = [...pagina.querySelectorAll('.demo li')].map((li) =>
        li.textContent?.trim(),
      );
      expect(productos).toEqual(['Monitor']);
    });

    it('la página 404 del mini sitio enlaza a su inicio', async () => {
      const pagina = await abrir('/08-rutas/01-rutas-basicas/no-existe');
      expect(pagina.querySelector('.demo .error a')?.getAttribute('href')).toBe(
        '/08-rutas/01-rutas-basicas',
      );
    });

    it('el guard redirige al login si no hay sesión', async () => {
      const pagina = await abrir('/08-rutas/03-guards-lazy/panel');
      expect(TestBed.inject(Location).path()).toBe('/08-rutas/03-guards-lazy/entrar');
      expect(pagina.textContent).toContain('Necesitas iniciar sesión');
    });
  });
});
