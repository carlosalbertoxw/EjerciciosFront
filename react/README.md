# Ejercicios de React

Temario práctico para aprender **React desde cero**: desde el primer componente hasta rutas, peticiones a una API y pruebas automáticas. Está pensado para principiantes que ya conocen lo básico de HTML, CSS y JavaScript.

Cada lección es **un archivo** dentro de `src/`, con el código comentado paso a paso. Al ejecutar el proyecto, una página de inicio enlaza todas las lecciones en orden y muestra cada ejemplo funcionando.

## Antes de empezar

Conviene manejar lo básico de JavaScript: variables, funciones, arrays (`map`, `filter`), objetos, desestructuración, *spread* (`...`), `import`/`export` y promesas. Si necesitas repasarlo, mira el repositorio [EjerciciosJavaScript](https://github.com/carlosalbertoxw/EjerciciosJavaScript).

Necesitas tener instalado:

- [Node.js](https://nodejs.org) 22.22, 24.15 o superior (se recomienda la versión LTS). Trae `npm`, el gestor de paquetes.
- Un editor de código, por ejemplo [Visual Studio Code](https://code.visualstudio.com).

Comprueba la instalación en una terminal:

```bash
node --version
npm --version
```

## Cómo usar este repositorio

```bash
git clone https://github.com/carlosalbertoxw/EjerciciosFront.git
cd EjerciciosFront/react
npm install      # descarga las dependencias (solo la primera vez)
npm run dev      # arranca el servidor de desarrollo
```

Abre la dirección que aparece en la terminal (normalmente <http://localhost:5173>). Sigue las lecciones en orden: abre el archivo de cada una en el editor, lee los comentarios, cambia algo, guarda y mira cómo se actualiza la página al instante.

Casi todas las lecciones terminan su explicación con un **reto** corto: intenta resolverlo antes de pasar a la siguiente.

Para ver los mensajes de `console.log`, abre las herramientas de desarrollo del navegador con **F12** → pestaña *Console*.

## Crear un proyecto de React desde cero

Así se creó este proyecto. Puedes repetir los pasos para tus propios proyectos.

**1. Generar el proyecto con Vite.** [Vite](https://vite.dev) es la herramienta que prepara el proyecto, levanta el servidor de desarrollo y compila para producción.

```bash
npm create vite@latest mi-app -- --template react
cd mi-app
npm install
npm run dev
```

> Usa `--template react-ts` si prefieres TypeScript.

**2. Conocer los archivos que se crean.**

| Archivo / carpeta | Para qué sirve |
|---|---|
| `index.html` | La única página HTML. Tiene un `<div id="root">` vacío donde React dibuja todo. |
| `src/main.jsx` | Punto de entrada: monta el componente `<App />` dentro de `#root`. |
| `src/App.jsx` | El componente principal. De aquí cuelgan todos los demás. |
| `src/*.css` | Estilos. |
| `public/` | Archivos que se sirven tal cual (iconos, imágenes). |
| `package.json` | Nombre del proyecto, dependencias y scripts (`npm run dev`, `npm run build`...). |
| `vite.config.js` | Configuración de Vite. |
| `node_modules/` | Las dependencias descargadas. No se sube a git (está en `.gitignore`). |

**3. Agregar librerías según lo que necesites.** En este repositorio:

```bash
# Rutas (varias páginas)
npm install react-router

# Pruebas automáticas
npm install -D vitest jsdom @testing-library/react @testing-library/dom @testing-library/user-event @testing-library/jest-dom
```

**4. Compilar para producción.** `npm run build` genera la carpeta `dist/` con archivos HTML, CSS y JS optimizados, listos para subir a cualquier hosting estático (GitHub Pages, Netlify, Vercel...). Con `npm run preview` puedes probar esa versión en local.

## Estructura del repositorio

```text
src/
├── main.jsx                 # punto de entrada
├── App.jsx                  # cabecera y rutas de la app
├── lecciones.js             # el temario: lista de secciones y lecciones
├── index.css                # estilos globales
├── comun/                   # página de inicio y marco de cada lección
├── 01-fundamentos/          # una carpeta por sección...
│   ├── 01-hola-mundo.jsx    # ...y un archivo por lección
│   └── ...
└── 10-pruebas/
scripts/verificar.mjs        # comprueba que el temario esté completo
```

## Temario

### 01 · Fundamentos
Qué es un componente y cómo se escribe la interfaz con JSX.

| Lección | Concepto |
|---|---|
| [01 · Hola Mundo](src/01-fundamentos/01-hola-mundo.jsx) | Tu primer componente |
| [02 · JSX](src/01-fundamentos/02-jsx.jsx) | Expresiones con `{ }`, `className`, `style` y fragmentos |
| [03 · Componer componentes](src/01-fundamentos/03-componentes.jsx) | Dividir la interfaz en piezas reutilizables |
| [04 · Props](src/01-fundamentos/04-props.jsx) | Pasar datos de padre a hijo y la prop `children` |

### 02 · Estado y eventos
Responder al usuario y guardar datos que cambian.

| Lección | Concepto |
|---|---|
| [01 · Eventos](src/02-estado-eventos/01-eventos.jsx) | `onClick`, `onChange`, `onSubmit` y el objeto del evento |
| [02 · useState](src/02-estado-eventos/02-use-state.jsx) | Estado que redibuja el componente al cambiar |
| [03 · Estado con objetos y arrays](src/02-estado-eventos/03-estado-objetos-arrays.jsx) | Actualizar sin mutar: *spread*, `map` y `filter` |
| [04 · Comunicación entre componentes](src/02-estado-eventos/04-comunicacion-componentes.jsx) | Levantar el estado y pasar funciones como props |

### 03 · Renderizado
Decidir qué se dibuja, repetir elementos y darles estilo.

| Lección | Concepto |
|---|---|
| [01 · Renderizado condicional](src/03-renderizado/01-condicional.jsx) | `if`, ternario, `&&` y `null` |
| [02 · Listas y keys](src/03-renderizado/02-listas-keys.jsx) | `map`, `filter`, `sort` y la prop `key` |
| [03 · Estilos](src/03-renderizado/03-estilos.jsx) | CSS global, CSS Modules, estilos en línea y clases dinámicas |

### 04 · Formularios
Leer, validar y enviar lo que escribe el usuario.

| Lección | Concepto |
|---|---|
| [01 · Inputs controlados](src/04-formularios/01-inputs-controlados.jsx) | text, textarea, select, radio y checkbox con estado |
| [02 · Validación](src/04-formularios/02-validacion.jsx) | Errores por campo, campos tocados y envío |
| [03 · Acciones de formulario](src/04-formularios/03-acciones-formulario.jsx) | `<form action>`, `FormData` y `useActionState` (React 19) |

### 05 · Efectos
Conectar los componentes con lo que está fuera de React.

| Lección | Concepto |
|---|---|
| [01 · useEffect](src/05-efectos/01-use-effect.jsx) | Efectos, dependencias y limpieza |
| [02 · useRef](src/05-efectos/02-use-ref.jsx) | Referencias al DOM y valores que no redibujan |
| [03 · Pedir datos a una API](src/05-efectos/03-fetch-datos.jsx) | `fetch` con estados de carga, error y cancelación (necesita internet) |
| [04 · localStorage](src/05-efectos/04-local-storage.jsx) | Guardar datos en el navegador |

### 06 · Lógica compartida
Reutilizar lógica, compartir datos y organizar estados complejos.

| Lección | Concepto |
|---|---|
| [01 · Hooks personalizados](src/06-logica-compartida/01-hooks-personalizados.jsx) | Extraer lógica reutilizable a funciones `use...` |
| [02 · Context](src/06-logica-compartida/02-context.jsx) | Compartir datos sin pasar props por cada nivel |
| [03 · useReducer](src/06-logica-compartida/03-use-reducer.jsx) | Un carrito con acciones y un *reducer* |
| [04 · useMemo, memo y useCallback](src/06-logica-compartida/04-memo.jsx) | Evitar cálculos y renders innecesarios |

### 07 · Rutas
Varias páginas en una sola aplicación con React Router.

| Lección | Concepto |
|---|---|
| [01 · Rutas básicas](src/07-rutas/01-rutas-basicas.jsx) | `Routes`, `Route`, `Link`, `NavLink` y página 404 |
| [02 · Parámetros y navegación](src/07-rutas/02-parametros.jsx) | `useParams`, `useNavigate` y `useSearchParams` |
| [03 · Rutas protegidas y carga diferida](src/07-rutas/03-rutas-protegidas.jsx) | `Navigate`, `lazy` y `Suspense` (el componente diferido está en [`panel-privado.jsx`](src/07-rutas/panel-privado.jsx)) |

### 08 · Sistemas administrativos
Las pantallas de un sistema de gestión: tablas, formularios, ventanas y paneles.

| Lección | Concepto |
|---|---|
| [01 · Tabla de registros](src/08-sistemas-administrativos/01-tabla-registros.jsx) | `<table>`, formato de fechas y dinero con `Intl`, totales y tabla vacía |
| [02 · Editar y eliminar en una tabla](src/08-sistemas-administrativos/02-acciones-fila.jsx) | Botones por fila, confirmación y edición en la propia fila |
| [03 · Formulario para crear y editar](src/08-sistemas-administrativos/03-formulario-crear-editar.jsx) | Cargar un registro en el formulario con `useState` y `key` |
| [04 · Enviar datos a una API](src/08-sistemas-administrativos/04-enviar-api.jsx) | `POST`, `PUT` y `DELETE` con estados de envío y error (necesita internet) |
| [05 · Buscar, ordenar y paginar](src/08-sistemas-administrativos/05-buscar-ordenar-paginar.jsx) | Filtrar, ordenar por columna y dividir en páginas |
| [06 · Ventanas modales y avisos](src/08-sistemas-administrativos/06-modales-avisos.jsx) | `<dialog>`, confirmaciones y mensajes que desaparecen (el hook está en [`use-avisos.js`](src/08-sistemas-administrativos/use-avisos.js)) |
| [07 · Diseño de un panel](src/08-sistemas-administrativos/07-diseno-panel.jsx) | Menú, tarjetas, filtros, formulario y tabla con CSS Grid |

### 09 · Proyectos
Aplicaciones pequeñas que combinan todo lo anterior.

| Lección | Concepto |
|---|---|
| [01 · Lista de tareas](src/09-proyectos/01-lista-tareas.jsx) | To-do con filtros y guardado en `localStorage` |
| [02 · Buscador con API](src/09-proyectos/02-buscador-api.jsx) | Lista + detalle con datos de un servidor (necesita internet) |
| [03 · CRUD de productos](src/09-proyectos/03-crud-productos.jsx) | La sección anterior en una sola pantalla: crear, listar, editar y eliminar, guardado en `localStorage` |

### 10 · Pruebas
Comprobar automáticamente que los componentes funcionan.

| Lección | Concepto |
|---|---|
| [01 · Probar un componente](src/10-pruebas/01-contador.jsx) | Vitest y Testing Library (las pruebas están en [`01-contador.test.jsx`](src/10-pruebas/01-contador.test.jsx)) |

## Scripts disponibles

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo con recarga instantánea |
| `npm run build` | Compila la app para producción en `dist/` |
| `npm run preview` | Sirve la versión compilada para probarla |
| `npm test` | Ejecuta las pruebas (se quedan vigilando cambios; `q` para salir) |
| `npm run lint` | Revisa el código en busca de errores comunes ([oxlint](https://oxc.rs)) |
| `npm run formato` | Da formato al código con [Prettier](https://prettier.io) (`formato:comprobar` solo revisa, sin cambiar nada) |
| `npm run verificar` | Comprueba que todas las lecciones estén en el README y en `src/lecciones.js` |

Además de las pruebas de la sección 10, [`sistemas-administrativos.test.jsx`](src/08-sistemas-administrativos/sistemas-administrativos.test.jsx) usa las pantallas de la sección 08 y el CRUD de productos como lo haría una persona, y [`src/lecciones.test.jsx`](src/lecciones.test.jsx) abre cada lección y comprueba que se dibuja sin errores. La integración continua (GitHub Actions) ejecuta todo esto en cada *push*.

## Equivalencias con Angular

Si después aprendes Angular (carpeta [`angular`](../angular/README.md) de este mismo repositorio), estos conceptos son equivalentes:

| React | Angular |
|---|---|
| Componente función + JSX | Clase con `@Component` + plantilla HTML |
| Props | `input()` |
| Función pasada como prop | `output()` |
| `useState` | `signal()` |
| Valor calculado en el render / `useMemo` | `computed()` |
| `useEffect` | `effect()`, `ngOnInit` / `ngOnDestroy` |
| `{cond && ...}`, ternario | `@if` |
| `lista.map(...)` + `key` | `@for` + `track` |
| Context / hooks personalizados | Servicios + inyección de dependencias |
| React Router | Angular Router |

## Licencia

[MIT](../LICENSE)
