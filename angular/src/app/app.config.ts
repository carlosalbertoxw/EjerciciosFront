// Configuración global de la aplicación: aquí se registran los "proveedores"
// que estarán disponibles en todos los componentes.
import { registerLocaleData } from '@angular/common';
import { provideHttpClient } from '@angular/common/http';
import localeEsMx from '@angular/common/locales/es-MX';
import {
  ApplicationConfig,
  DEFAULT_CURRENCY_CODE,
  LOCALE_ID,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { routes } from './app.routes';

// Datos del idioma español de México: los pipes de fecha, número y moneda
// (lección 07) los usan para mostrar "6 de diciembre de 2026" o "$1,234.50".
registerLocaleData(localeEsMx);

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    // Rutas de la aplicación. withComponentInputBinding() permite recibir los
    // parámetros de la URL como input() del componente (lección 08).
    provideRouter(routes, withComponentInputBinding()),
    // HttpClient para pedir datos a un servidor (secciones 05, 09 y 10).
    provideHttpClient(),
    { provide: LOCALE_ID, useValue: 'es-MX' },
    { provide: DEFAULT_CURRENCY_CODE, useValue: 'MXN' },
  ],
};
