// Tabla de rutas: qué componente se muestra en cada dirección (URL).
// Cada lección de lecciones.ts tiene su propia ruta, por ejemplo
// /01-fundamentos/01-hola-mundo
import { Routes } from '@angular/router';
import { Inicio } from './comun/inicio';
import { NoEncontrado } from './comun/no-encontrado';
import { PaginaLeccion } from './comun/pagina-leccion';
import { todasLasLecciones } from './lecciones';

export const routes: Routes = [
  { path: '', component: Inicio, title: 'Ejercicios de Angular' },

  ...todasLasLecciones.map((leccion) => ({
    path: leccion.ruta,
    title: `${leccion.titulo} · Ejercicios de Angular`,
    // PaginaLeccion dibuja el marco (título, explicación, enlaces) y, dentro
    // de su <router-outlet>, el componente de la lección.
    component: PaginaLeccion,
    data: { leccion },
    children: [
      // rutasHijas solo la usan las lecciones de la sección 08 (rutas).
      { path: '', loadComponent: leccion.cargar, loadChildren: leccion.rutasHijas },
    ],
  })),

  // "**" coincide con cualquier dirección que no esté arriba: página 404.
  { path: '**', component: NoEncontrado, title: 'Página no encontrada' },
];
