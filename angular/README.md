# Ejercicios de Angular

Temario práctico para aprender **Angular desde cero** (versión 22): desde el primer componente hasta signals, formularios, servicios, peticiones HTTP, rutas y pruebas automáticas. Está pensado para principiantes que ya conocen lo básico de HTML, CSS y JavaScript.

Cada lección es **un archivo** dentro de `src/app/`, con el código comentado paso a paso. Al ejecutar el proyecto, una página de inicio enlaza todas las lecciones en orden y muestra cada ejemplo funcionando.

> **Angular no es AngularJS.** AngularJS (versión 1.x) es el framework antiguo, sin soporte desde 2022. Este repositorio usa el Angular actual, con componentes *standalone*, signals y el nuevo control de flujo (`@if`, `@for`).

## Antes de empezar

Conviene manejar lo básico de JavaScript: variables, funciones, arrays (`map`, `filter`), objetos, clases, *spread* (`...`), `import`/`export` y promesas. Si necesitas repasarlo, mira el repositorio [EjerciciosJavaScript](https://github.com/carlosalbertoxw/EjerciciosJavaScript).

Angular usa **TypeScript**: JavaScript con tipos. No hace falta saberlo de antemano; en las lecciones verás lo necesario:

```ts
let edad: number = 30;                       // la variable solo acepta números
interface Usuario { id: number; nombre: string }  // la "forma" de un objeto
const usuarios: Usuario[] = [];              // un array de usuarios
function saludar(nombre: string): string { return `Hola, ${nombre}`; }
```

Necesitas tener instalado:

- [Node.js](https://nodejs.org) 22.22, 24.15 o superior (se recomienda la versión LTS). Trae `npm`, el gestor de paquetes.
- Un editor de código, por ejemplo [Visual Studio Code](https://code.visualstudio.com) con la extensión *Angular Language Service*.

Comprueba la instalación en una terminal:

```bash
node --version
npm --version
```

## Cómo usar este repositorio

```bash
git clone https://github.com/carlosalbertoxw/EjerciciosFront.git
cd EjerciciosFront/angular
npm install      # descarga las dependencias (solo la primera vez)
npm start        # arranca el servidor de desarrollo (ng serve)
```

Abre <http://localhost:4200>. Sigue las lecciones en orden: abre el archivo de cada una en el editor, lee los comentarios, cambia algo, guarda y mira cómo se actualiza la página al instante.

Casi todas las lecciones terminan su explicación con un **reto** corto: intenta resolverlo antes de pasar a la siguiente.

Para ver los mensajes de `console.log`, abre las herramientas de desarrollo del navegador con **F12** → pestaña *Console*.

## Crear un proyecto de Angular desde cero

Así se creó este proyecto. Puedes repetir los pasos para tus propios proyectos.

**1. Instalar el CLI de Angular.** El CLI (*Command Line Interface*) crea proyectos, genera componentes, arranca el servidor y compila. Se instala una vez:

```bash
npm install -g @angular/cli
ng version
```

> Si no quieres instalarlo globalmente, antepón `npx` a cada comando: `npx @angular/cli new mi-app`.

**2. Crear el proyecto.**

```bash
ng new mi-app --style=css --routing --ssr=false
cd mi-app
ng serve --open
```

El CLI pregunta algunas opciones (estilos, SSR...). Con las de arriba obtienes lo mismo que este repositorio.

**3. Conocer los archivos que se crean.**

| Archivo / carpeta | Para qué sirve |
|---|---|
| `src/index.html` | La única página HTML. Tiene la etiqueta `<app-root>` donde Angular dibuja todo. |
| `src/main.ts` | Punto de entrada: arranca la aplicación con el componente `App`. |
| `src/app/app.ts` | El componente raíz (clase), con su plantilla `app.html` y sus estilos `app.css`. |
| `src/app/app.config.ts` | Configuración global: router, HttpClient, idioma... |
| `src/app/app.routes.ts` | La tabla de rutas (qué componente va en cada URL). |
| `src/styles.css` | Estilos globales. |
| `public/` | Archivos que se sirven tal cual (icono, imágenes). |
| `angular.json` | Configuración del CLI (cómo compilar, servir y probar). |
| `package.json` | Dependencias y scripts (`npm start`, `npm test`...). |
| `tsconfig*.json` | Configuración de TypeScript. |
| `node_modules/` | Las dependencias descargadas. No se sube a git (está en `.gitignore`). |

**4. Generar piezas con el CLI.** En lugar de crear los archivos a mano:

```bash
ng generate component producto    # o abreviado: ng g c producto
ng generate service carrito       # ng g s carrito
ng generate pipe truncar          # ng g p truncar
ng generate directive resaltar    # ng g d resaltar
ng generate guard auth            # ng g g auth
```

**5. Compilar para producción.** `ng build` (o `npm run build`) genera `dist/ejercicios-angular/browser/` con archivos HTML, CSS y JS optimizados, listos para subir a cualquier hosting estático (GitHub Pages, Netlify, Firebase Hosting...). Para mantener el proyecto al día, usa `ng update`.

## Estructura del repositorio

```text
src/
├── main.ts                    # punto de entrada
├── styles.css                 # estilos globales
└── app/
    ├── app.ts / app.html      # componente raíz: cabecera y <router-outlet>
    ├── app.config.ts          # router, HttpClient e idioma (es-MX)
    ├── app.routes.ts          # una ruta por lección
    ├── lecciones.ts           # el temario: lista de secciones y lecciones
    ├── comun/                 # página de inicio y marco de cada lección
    ├── 01-fundamentos/        # una carpeta por sección...
    │   ├── 01-hola-mundo.ts   # ...y un archivo por lección
    │   └── ...
    └── 11-pruebas/
scripts/verificar.mjs          # comprueba que el temario esté completo
```

## Temario

### 01 · Fundamentos
Qué es un componente y cómo se conecta su clase con la plantilla.

| Lección | Concepto |
|---|---|
| [01 · Hola Mundo](src/app/01-fundamentos/01-hola-mundo.ts) | Tu primer componente: `@Component`, `selector` y `template` |
| [02 · Plantillas y binding](src/app/01-fundamentos/02-plantillas.ts) | Interpolación `{{ }}`, `[propiedad]`, `[class]` y `[style]` |
| [03 · Componer componentes](src/app/01-fundamentos/03-componentes.ts) | Dividir la interfaz en piezas reutilizables |
| [04 · Inputs](src/app/01-fundamentos/04-inputs.ts) | Pasar datos de padre a hijo con `input()` y `<ng-content>` |

### 02 · Estado y eventos
Responder al usuario y guardar datos que cambian con signals.

| Lección | Concepto |
|---|---|
| [01 · Eventos](src/app/02-estado-eventos/01-eventos.ts) | `(click)`, `(input)`, `$event` y atajos como `(keyup.enter)` |
| [02 · Signals](src/app/02-estado-eventos/02-signals.ts) | `signal()`, `set()` y `update()` |
| [03 · Signals con objetos y arrays](src/app/02-estado-eventos/03-signals-objetos-arrays.ts) | Actualizar sin mutar: *spread*, `map` y `filter` |
| [04 · computed y effect](src/app/02-estado-eventos/04-computed-effect.ts) | Valores derivados y efectos secundarios |
| [05 · Comunicación entre componentes](src/app/02-estado-eventos/05-comunicacion-componentes.ts) | `input()`, `output()` y `model()` |

### 03 · Plantillas: control de flujo y estilos
Decidir qué se dibuja, repetir elementos y darles estilo.

| Lección | Concepto |
|---|---|
| [01 · @if](src/app/03-plantillas/01-if.ts) | Mostrar u ocultar según una condición |
| [02 · @for](src/app/03-plantillas/02-for.ts) | Listas con `track`, `@empty` y variables como `$index` |
| [03 · @switch](src/app/03-plantillas/03-switch.ts) | Elegir entre varios casos |
| [04 · Estilos](src/app/03-plantillas/04-estilos.ts) | Estilos encapsulados, `:host`, `[class]` y `[style]` |

### 04 · Formularios
Las tres formas de hacer formularios en Angular.

| Lección | Concepto |
|---|---|
| [01 · Formularios con ngModel](src/app/04-formularios/01-ngmodel.ts) | Enlace de dos direcciones `[(ngModel)]` |
| [02 · Formularios reactivos](src/app/04-formularios/02-reactivos.ts) | `FormGroup`, `FormControl` y `Validators` |
| [03 · Signal Forms](src/app/04-formularios/03-signal-forms.ts) | `form()`, `[formField]` y validaciones con signals (Angular 22) |

### 05 · Ciclo de vida y HTTP
Qué pasa cuando un componente nace y muere, y cómo pedir datos a un servidor.

| Lección | Concepto |
|---|---|
| [01 · Ciclo de vida](src/app/05-ciclo-vida-http/01-ciclo-vida.ts) | `ngOnInit`, `ngOnDestroy`, `DestroyRef` y `afterNextRender` |
| [02 · Referencias a elementos](src/app/05-ciclo-vida-http/02-view-child.ts) | Variables de plantilla `#ref` y `viewChild()` |
| [03 · HttpClient](src/app/05-ciclo-vida-http/03-http-client.ts) | Peticiones con estados de carga, error y cancelación (necesita internet) |
| [04 · httpResource](src/app/05-ciclo-vida-http/04-http-resource.ts) | Peticiones reactivas que se repiten cuando cambia un signal (necesita internet) |

### 06 · Servicios
Compartir datos y lógica entre componentes con inyección de dependencias.

| Lección | Concepto |
|---|---|
| [01 · Servicios e inyección](src/app/06-servicios/01-servicios.ts) | `@Injectable`, `inject()` y estado compartido |
| [02 · Alcance de un servicio](src/app/06-servicios/02-alcance-servicios.ts) | Una instancia global o una por componente (`providers`) |
| [03 · localStorage](src/app/06-servicios/03-local-storage.ts) | Un servicio que guarda datos en el navegador |
| [04 · RxJS y Observables](src/app/06-servicios/04-rxjs.ts) | `pipe`, `map`, `filter`, `debounceTime` y `toSignal` |

### 07 · Pipes y directivas
Dar formato a los datos y añadir comportamiento a los elementos.

| Lección | Concepto |
|---|---|
| [01 · Pipes](src/app/07-pipes-directivas/01-pipes.ts) | `date`, `currency`, `uppercase`, `json` y otros pipes de Angular |
| [02 · Pipe personalizado](src/app/07-pipes-directivas/02-pipe-personalizado.ts) | Crear tus propios pipes con `@Pipe` |
| [03 · Directivas](src/app/07-pipes-directivas/03-directivas.ts) | Crear directivas de atributo con `@Directive` |

### 08 · Rutas
Varias páginas en una sola aplicación con el Router de Angular.

| Lección | Concepto |
|---|---|
| [01 · Rutas básicas](src/app/08-rutas/01-rutas-basicas.ts) | `Routes`, `<router-outlet>`, `routerLink` y página 404 |
| [02 · Parámetros y navegación](src/app/08-rutas/02-parametros.ts) | `:id`, *query params*, `Router` y `Location` |
| [03 · Guards y carga diferida](src/app/08-rutas/03-guards-lazy.ts) | `canActivate` y `loadComponent` (el componente diferido está en [`panel-privado.ts`](src/app/08-rutas/panel-privado.ts)) |

### 09 · Sistemas administrativos
Las pantallas de un sistema de gestión: tablas, formularios, ventanas y paneles.

| Lección | Concepto |
|---|---|
| [01 · Tabla de registros](src/app/09-sistemas-administrativos/01-tabla-registros.ts) | `<table>`, `@for`, los pipes `date` y `currency`, totales y tabla vacía |
| [02 · Editar y eliminar en una tabla](src/app/09-sistemas-administrativos/02-acciones-fila.ts) | Botones por fila, confirmación y edición en la propia fila |
| [03 · Formulario para crear y editar](src/app/09-sistemas-administrativos/03-formulario-crear-editar.ts) | Cargar un registro en el formulario con `reset()` y `effect()` |
| [04 · Enviar datos a una API](src/app/09-sistemas-administrativos/04-enviar-api.ts) | `post`, `put` y `delete` con estados de envío y error (necesita internet) |
| [05 · Buscar, ordenar y paginar](src/app/09-sistemas-administrativos/05-buscar-ordenar-paginar.ts) | `computed()` para la lista visible y `linkedSignal()` para la página |
| [06 · Ventanas modales y avisos](src/app/09-sistemas-administrativos/06-modales-avisos.ts) | `<dialog>`, confirmaciones y un servicio de mensajes que desaparecen |
| [07 · Diseño de un panel](src/app/09-sistemas-administrativos/07-diseno-panel.ts) | Menú, tarjetas, filtros, formulario y tabla con CSS Grid |

### 10 · Proyectos
Aplicaciones pequeñas que combinan todo lo anterior.

| Lección | Concepto |
|---|---|
| [01 · Lista de tareas](src/app/10-proyectos/01-lista-tareas.ts) | To-do con un servicio, filtros y `localStorage` |
| [02 · Buscador con API](src/app/10-proyectos/02-buscador-api.ts) | Lista + detalle con `httpResource` (necesita internet) |
| [03 · CRUD de productos](src/app/10-proyectos/03-crud-productos.ts) | La sección anterior en una sola pantalla: crear, listar, editar y eliminar, guardado en `localStorage` |

### 11 · Pruebas
Comprobar automáticamente que los componentes funcionan.

| Lección | Concepto |
|---|---|
| [01 · Probar un componente](src/app/11-pruebas/01-contador.ts) | Vitest y `TestBed` (las pruebas están en [`01-contador.spec.ts`](src/app/11-pruebas/01-contador.spec.ts)) |

## Scripts disponibles

| Comando | Qué hace |
|---|---|
| `npm start` | Servidor de desarrollo con recarga instantánea (`ng serve`) |
| `npm run build` | Compila la app para producción en `dist/` |
| `npm test` | Ejecuta las pruebas con Vitest (se quedan vigilando cambios; añade `-- --watch=false` para una sola pasada) |
| `npm run formato` | Da formato al código con [Prettier](https://prettier.io) (`formato:comprobar` solo revisa, sin cambiar nada) |
| `npm run verificar` | Comprueba que todas las lecciones estén en el README y en `src/app/lecciones.ts` |

Además de las pruebas de la sección 11, [`sistemas-administrativos.spec.ts`](src/app/09-sistemas-administrativos/sistemas-administrativos.spec.ts) usa las pantallas de la sección 09 y el CRUD de productos como lo haría una persona, y [`src/app/lecciones.spec.ts`](src/app/lecciones.spec.ts) abre cada lección y comprueba que se dibuja sin errores. La integración continua (GitHub Actions) ejecuta todo esto en cada *push*.

## Equivalencias con React

Si después aprendes React (carpeta [`react`](../react/README.md) de este mismo repositorio), estos conceptos son equivalentes:

| Angular | React |
|---|---|
| Clase con `@Component` + plantilla HTML | Componente función + JSX |
| `input()` | Props |
| `output()` | Función pasada como prop |
| `signal()` | `useState` |
| `computed()` | Valor calculado en el render / `useMemo` |
| `effect()`, `ngOnInit` / `ngOnDestroy` | `useEffect` |
| `@if` | `{cond && ...}`, ternario |
| `@for` + `track` | `lista.map(...)` + `key` |
| Servicios + inyección de dependencias | Context / hooks personalizados |
| Angular Router | React Router |

## Licencia

[MIT](../LICENSE)
