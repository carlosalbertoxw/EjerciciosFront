// Temario: la lista de secciones y lecciones que se muestra en la página de inicio.
// Para agregar una lección: crea el archivo en su carpeta y añádelo aquí a su
// sección. La ruta debe coincidir con la ubicación del archivo.
// (scripts/verificar.mjs comprueba que no falte ninguna).
import { Type } from '@angular/core';
import { Routes } from '@angular/router';

export interface Leccion {
  ruta: string;
  titulo: string;
  concepto: string;
  // Descarga el archivo de la lección solo cuando alguien la abre (ver lección 08/03).
  cargar: () => Promise<Type<unknown>>;
  // Solo las lecciones de rutas (sección 08) tienen rutas propias.
  rutasHijas?: () => Promise<Routes>;
}

export interface Seccion {
  titulo: string;
  descripcion: string;
  lecciones: Leccion[];
}

export interface LeccionConSeccion extends Leccion {
  seccion: string;
}

export const secciones: Seccion[] = [
  {
    titulo: '01 · Fundamentos',
    descripcion: 'Qué es un componente y cómo se conecta su clase con la plantilla.',
    lecciones: [
      {
        ruta: '01-fundamentos/01-hola-mundo',
        titulo: 'Hola Mundo',
        concepto: 'Tu primer componente',
        cargar: () => import('./01-fundamentos/01-hola-mundo').then((m) => m.HolaMundo),
      },
      {
        ruta: '01-fundamentos/02-plantillas',
        titulo: 'Plantillas y binding',
        concepto: 'Interpolación {{ }}, [propiedad], [class] y [style]',
        cargar: () => import('./01-fundamentos/02-plantillas').then((m) => m.Plantillas),
      },
      {
        ruta: '01-fundamentos/03-componentes',
        titulo: 'Componer componentes',
        concepto: 'Dividir la interfaz en piezas reutilizables',
        cargar: () => import('./01-fundamentos/03-componentes').then((m) => m.Componentes),
      },
      {
        ruta: '01-fundamentos/04-inputs',
        titulo: 'Inputs',
        concepto: 'Pasar datos de padre a hijo con input() y ng-content',
        cargar: () => import('./01-fundamentos/04-inputs').then((m) => m.Inputs),
      },
    ],
  },
  {
    titulo: '02 · Estado y eventos',
    descripcion: 'Responder al usuario y guardar datos que cambian con signals.',
    lecciones: [
      {
        ruta: '02-estado-eventos/01-eventos',
        titulo: 'Eventos',
        concepto: '(click), (input), $event y atajos de teclado',
        cargar: () => import('./02-estado-eventos/01-eventos').then((m) => m.Eventos),
      },
      {
        ruta: '02-estado-eventos/02-signals',
        titulo: 'Signals',
        concepto: 'signal(), set() y update()',
        cargar: () => import('./02-estado-eventos/02-signals').then((m) => m.Signals),
      },
      {
        ruta: '02-estado-eventos/03-signals-objetos-arrays',
        titulo: 'Signals con objetos y arrays',
        concepto: 'Actualizar sin mutar: spread, map y filter',
        cargar: () =>
          import('./02-estado-eventos/03-signals-objetos-arrays').then(
            (m) => m.SignalsObjetosArrays,
          ),
      },
      {
        ruta: '02-estado-eventos/04-computed-effect',
        titulo: 'computed y effect',
        concepto: 'Valores derivados y efectos secundarios',
        cargar: () =>
          import('./02-estado-eventos/04-computed-effect').then((m) => m.ComputedEffect),
      },
      {
        ruta: '02-estado-eventos/05-comunicacion-componentes',
        titulo: 'Comunicación entre componentes',
        concepto: 'input(), output() y model()',
        cargar: () =>
          import('./02-estado-eventos/05-comunicacion-componentes').then(
            (m) => m.ComunicacionComponentes,
          ),
      },
    ],
  },
  {
    titulo: '03 · Plantillas: control de flujo y estilos',
    descripcion: 'Decidir qué se dibuja, repetir elementos y darles estilo.',
    lecciones: [
      {
        ruta: '03-plantillas/01-if',
        titulo: '@if',
        concepto: 'Mostrar u ocultar según una condición',
        cargar: () => import('./03-plantillas/01-if').then((m) => m.ControlIf),
      },
      {
        ruta: '03-plantillas/02-for',
        titulo: '@for',
        concepto: 'Listas con track, @empty y variables como $index',
        cargar: () => import('./03-plantillas/02-for').then((m) => m.ControlFor),
      },
      {
        ruta: '03-plantillas/03-switch',
        titulo: '@switch',
        concepto: 'Elegir entre varios casos',
        cargar: () => import('./03-plantillas/03-switch').then((m) => m.ControlSwitch),
      },
      {
        ruta: '03-plantillas/04-estilos',
        titulo: 'Estilos',
        concepto: 'Estilos encapsulados, :host, [class] y [style]',
        cargar: () => import('./03-plantillas/04-estilos').then((m) => m.Estilos),
      },
    ],
  },
  {
    titulo: '04 · Formularios',
    descripcion: 'Las tres formas de hacer formularios en Angular.',
    lecciones: [
      {
        ruta: '04-formularios/01-ngmodel',
        titulo: 'Formularios con ngModel',
        concepto: 'Enlace de dos direcciones [(ngModel)]',
        cargar: () => import('./04-formularios/01-ngmodel').then((m) => m.FormulariosNgModel),
      },
      {
        ruta: '04-formularios/02-reactivos',
        titulo: 'Formularios reactivos',
        concepto: 'FormGroup, FormControl y Validators',
        cargar: () => import('./04-formularios/02-reactivos').then((m) => m.Reactivos),
      },
      {
        ruta: '04-formularios/03-signal-forms',
        titulo: 'Signal Forms',
        concepto: 'form(), [formField] y validaciones con signals (Angular 22)',
        cargar: () => import('./04-formularios/03-signal-forms').then((m) => m.SignalForms),
      },
    ],
  },
  {
    titulo: '05 · Ciclo de vida y HTTP',
    descripcion: 'Qué pasa cuando un componente nace y muere, y cómo pedir datos a un servidor.',
    lecciones: [
      {
        ruta: '05-ciclo-vida-http/01-ciclo-vida',
        titulo: 'Ciclo de vida',
        concepto: 'ngOnInit, ngOnDestroy, DestroyRef y afterNextRender',
        cargar: () => import('./05-ciclo-vida-http/01-ciclo-vida').then((m) => m.CicloVida),
      },
      {
        ruta: '05-ciclo-vida-http/02-view-child',
        titulo: 'Referencias a elementos',
        concepto: 'Variables de plantilla #ref y viewChild()',
        cargar: () =>
          import('./05-ciclo-vida-http/02-view-child').then((m) => m.ReferenciasElementos),
      },
      {
        ruta: '05-ciclo-vida-http/03-http-client',
        titulo: 'HttpClient',
        concepto: 'Peticiones con estados de carga, error y cancelación',
        cargar: () =>
          import('./05-ciclo-vida-http/03-http-client').then((m) => m.HttpClientLeccion),
      },
      {
        ruta: '05-ciclo-vida-http/04-http-resource',
        titulo: 'httpResource',
        concepto: 'Peticiones reactivas que se repiten cuando cambia un signal',
        cargar: () =>
          import('./05-ciclo-vida-http/04-http-resource').then((m) => m.HttpResourceLeccion),
      },
    ],
  },
  {
    titulo: '06 · Servicios',
    descripcion: 'Compartir datos y lógica entre componentes con inyección de dependencias.',
    lecciones: [
      {
        ruta: '06-servicios/01-servicios',
        titulo: 'Servicios e inyección',
        concepto: '@Injectable, inject() y estado compartido',
        cargar: () => import('./06-servicios/01-servicios').then((m) => m.Servicios),
      },
      {
        ruta: '06-servicios/02-alcance-servicios',
        titulo: 'Alcance de un servicio',
        concepto: 'Una instancia global o una por componente (providers)',
        cargar: () => import('./06-servicios/02-alcance-servicios').then((m) => m.AlcanceServicios),
      },
      {
        ruta: '06-servicios/03-local-storage',
        titulo: 'localStorage',
        concepto: 'Un servicio que guarda datos en el navegador',
        cargar: () => import('./06-servicios/03-local-storage').then((m) => m.LocalStorage),
      },
      {
        ruta: '06-servicios/04-rxjs',
        titulo: 'RxJS y Observables',
        concepto: 'pipe, map, filter, debounceTime y toSignal',
        cargar: () => import('./06-servicios/04-rxjs').then((m) => m.Rxjs),
      },
    ],
  },
  {
    titulo: '07 · Pipes y directivas',
    descripcion: 'Dar formato a los datos y añadir comportamiento a los elementos.',
    lecciones: [
      {
        ruta: '07-pipes-directivas/01-pipes',
        titulo: 'Pipes',
        concepto: 'date, currency, uppercase, json y otros pipes de Angular',
        cargar: () => import('./07-pipes-directivas/01-pipes').then((m) => m.Pipes),
      },
      {
        ruta: '07-pipes-directivas/02-pipe-personalizado',
        titulo: 'Pipe personalizado',
        concepto: 'Crear tus propios pipes con @Pipe',
        cargar: () =>
          import('./07-pipes-directivas/02-pipe-personalizado').then((m) => m.PipePersonalizado),
      },
      {
        ruta: '07-pipes-directivas/03-directivas',
        titulo: 'Directivas',
        concepto: 'Crear directivas de atributo con @Directive',
        cargar: () => import('./07-pipes-directivas/03-directivas').then((m) => m.Directivas),
      },
    ],
  },
  {
    titulo: '08 · Rutas',
    descripcion: 'Varias páginas en una sola aplicación con el Router de Angular.',
    lecciones: [
      {
        ruta: '08-rutas/01-rutas-basicas',
        titulo: 'Rutas básicas',
        concepto: 'Routes, router-outlet, routerLink y página 404',
        cargar: () => import('./08-rutas/01-rutas-basicas').then((m) => m.RutasBasicas),
        rutasHijas: () => import('./08-rutas/01-rutas-basicas').then((m) => m.rutasBasicas),
      },
      {
        ruta: '08-rutas/02-parametros',
        titulo: 'Parámetros y navegación',
        concepto: ':id, query params, Router y Location',
        cargar: () => import('./08-rutas/02-parametros').then((m) => m.Parametros),
        rutasHijas: () => import('./08-rutas/02-parametros').then((m) => m.rutasParametros),
      },
      {
        ruta: '08-rutas/03-guards-lazy',
        titulo: 'Guards y carga diferida',
        concepto: 'canActivate y loadComponent',
        cargar: () => import('./08-rutas/03-guards-lazy').then((m) => m.GuardsLazy),
        rutasHijas: () => import('./08-rutas/03-guards-lazy').then((m) => m.rutasGuardsLazy),
      },
    ],
  },
  {
    titulo: '09 · Sistemas administrativos',
    descripcion: 'Las pantallas de un sistema de gestión: tablas, formularios, ventanas y paneles.',
    lecciones: [
      {
        ruta: '09-sistemas-administrativos/01-tabla-registros',
        titulo: 'Tabla de registros',
        concepto: 'Cabecera, formato de fechas y dinero, totales y tabla vacía',
        cargar: () =>
          import('./09-sistemas-administrativos/01-tabla-registros').then((m) => m.TablaRegistros),
      },
      {
        ruta: '09-sistemas-administrativos/02-acciones-fila',
        titulo: 'Editar y eliminar en una tabla',
        concepto: 'Botones por fila, confirmación y edición en la propia fila',
        cargar: () =>
          import('./09-sistemas-administrativos/02-acciones-fila').then((m) => m.AccionesFila),
      },
      {
        ruta: '09-sistemas-administrativos/03-formulario-crear-editar',
        titulo: 'Formulario para crear y editar',
        concepto: 'Cargar un registro en el formulario con reset() y effect()',
        cargar: () =>
          import('./09-sistemas-administrativos/03-formulario-crear-editar').then(
            (m) => m.FormularioCrearEditar,
          ),
      },
      {
        ruta: '09-sistemas-administrativos/04-enviar-api',
        titulo: 'Enviar datos a una API',
        concepto: 'post, put y delete con estados de envío y error',
        cargar: () =>
          import('./09-sistemas-administrativos/04-enviar-api').then((m) => m.EnviarApi),
      },
      {
        ruta: '09-sistemas-administrativos/05-buscar-ordenar-paginar',
        titulo: 'Buscar, ordenar y paginar',
        concepto: 'computed() para la lista visible y linkedSignal() para la página',
        cargar: () =>
          import('./09-sistemas-administrativos/05-buscar-ordenar-paginar').then(
            (m) => m.BuscarOrdenarPaginar,
          ),
      },
      {
        ruta: '09-sistemas-administrativos/06-modales-avisos',
        titulo: 'Ventanas modales y avisos',
        concepto: 'La etiqueta dialog, confirmaciones y mensajes que desaparecen',
        cargar: () =>
          import('./09-sistemas-administrativos/06-modales-avisos').then((m) => m.ModalesAvisos),
      },
      {
        ruta: '09-sistemas-administrativos/07-diseno-panel',
        titulo: 'Diseño de un panel',
        concepto: 'Menú, tarjetas, filtros, formulario y tabla con CSS Grid',
        cargar: () =>
          import('./09-sistemas-administrativos/07-diseno-panel').then((m) => m.DisenoPanel),
      },
    ],
  },
  {
    titulo: '10 · Proyectos',
    descripcion: 'Aplicaciones pequeñas que combinan todo lo anterior.',
    lecciones: [
      {
        ruta: '10-proyectos/01-lista-tareas',
        titulo: 'Lista de tareas',
        concepto: 'To-do con un servicio, filtros y localStorage',
        cargar: () => import('./10-proyectos/01-lista-tareas').then((m) => m.ListaTareas),
      },
      {
        ruta: '10-proyectos/02-buscador-api',
        titulo: 'Buscador con API',
        concepto: 'Lista + detalle con httpResource',
        cargar: () => import('./10-proyectos/02-buscador-api').then((m) => m.BuscadorApi),
      },
      {
        ruta: '10-proyectos/03-crud-productos',
        titulo: 'CRUD de productos',
        concepto: 'Todo junto: crear, listar, editar y eliminar',
        cargar: () => import('./10-proyectos/03-crud-productos').then((m) => m.CrudProductos),
      },
    ],
  },
  {
    titulo: '11 · Pruebas',
    descripcion: 'Comprobar automáticamente que los componentes funcionan.',
    lecciones: [
      {
        ruta: '11-pruebas/01-contador',
        titulo: 'Probar un componente',
        concepto: 'Vitest y TestBed',
        cargar: () => import('./11-pruebas/01-contador').then((m) => m.Contador),
      },
    ],
  },
];

// Todas las lecciones en una sola lista (con el nombre de su sección),
// útil para crear las rutas y los enlaces de "anterior" y "siguiente".
export const todasLasLecciones: LeccionConSeccion[] = secciones.flatMap((seccion) =>
  seccion.lecciones.map((leccion) => ({ ...leccion, seccion: seccion.titulo })),
);
