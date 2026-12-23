// Temario: la lista de secciones y lecciones que se muestra en la página de inicio.
// Para agregar una lección: crea el archivo en su carpeta, impórtalo aquí y
// añádelo a su sección. La ruta debe coincidir con la ubicación del archivo.
// (scripts/verificar.mjs comprueba que no falte ninguna).

import HolaMundo from './01-fundamentos/01-hola-mundo.jsx';
import Jsx from './01-fundamentos/02-jsx.jsx';
import Componentes from './01-fundamentos/03-componentes.jsx';
import Props from './01-fundamentos/04-props.jsx';
import Eventos from './02-estado-eventos/01-eventos.jsx';
import UseState from './02-estado-eventos/02-use-state.jsx';
import EstadoObjetosArrays from './02-estado-eventos/03-estado-objetos-arrays.jsx';
import ComunicacionComponentes from './02-estado-eventos/04-comunicacion-componentes.jsx';
import Condicional from './03-renderizado/01-condicional.jsx';
import ListasKeys from './03-renderizado/02-listas-keys.jsx';
import Estilos from './03-renderizado/03-estilos.jsx';
import InputsControlados from './04-formularios/01-inputs-controlados.jsx';
import Validacion from './04-formularios/02-validacion.jsx';
import AccionesFormulario from './04-formularios/03-acciones-formulario.jsx';
import UseEffect from './05-efectos/01-use-effect.jsx';
import UseRef from './05-efectos/02-use-ref.jsx';
import FetchDatos from './05-efectos/03-fetch-datos.jsx';
import LocalStorage from './05-efectos/04-local-storage.jsx';
import HooksPersonalizados from './06-logica-compartida/01-hooks-personalizados.jsx';
import Context from './06-logica-compartida/02-context.jsx';
import UseReducer from './06-logica-compartida/03-use-reducer.jsx';
import Memo from './06-logica-compartida/04-memo.jsx';
import RutasBasicas from './07-rutas/01-rutas-basicas.jsx';
import Parametros from './07-rutas/02-parametros.jsx';
import RutasProtegidas from './07-rutas/03-rutas-protegidas.jsx';
import TablaRegistros from './08-sistemas-administrativos/01-tabla-registros.jsx';
import AccionesFila from './08-sistemas-administrativos/02-acciones-fila.jsx';
import FormularioCrearEditar from './08-sistemas-administrativos/03-formulario-crear-editar.jsx';
import EnviarApi from './08-sistemas-administrativos/04-enviar-api.jsx';
import BuscarOrdenarPaginar from './08-sistemas-administrativos/05-buscar-ordenar-paginar.jsx';
import ModalesAvisos from './08-sistemas-administrativos/06-modales-avisos.jsx';
import DisenoPanel from './08-sistemas-administrativos/07-diseno-panel.jsx';
import ListaTareas from './09-proyectos/01-lista-tareas.jsx';
import BuscadorApi from './09-proyectos/02-buscador-api.jsx';
import CrudProductos from './09-proyectos/03-crud-productos.jsx';
import Contador from './10-pruebas/01-contador.jsx';

export const secciones = [
  {
    titulo: '01 · Fundamentos',
    descripcion: 'Qué es un componente y cómo se escribe la interfaz con JSX.',
    lecciones: [
      {
        ruta: '01-fundamentos/01-hola-mundo',
        titulo: 'Hola Mundo',
        concepto: 'Tu primer componente',
        componente: HolaMundo,
      },
      {
        ruta: '01-fundamentos/02-jsx',
        titulo: 'JSX',
        concepto: 'Expresiones con { }, className, style y fragmentos',
        componente: Jsx,
      },
      {
        ruta: '01-fundamentos/03-componentes',
        titulo: 'Componer componentes',
        concepto: 'Dividir la interfaz en piezas reutilizables',
        componente: Componentes,
      },
      {
        ruta: '01-fundamentos/04-props',
        titulo: 'Props',
        concepto: 'Pasar datos de padre a hijo y la prop children',
        componente: Props,
      },
    ],
  },
  {
    titulo: '02 · Estado y eventos',
    descripcion: 'Responder al usuario y guardar datos que cambian.',
    lecciones: [
      {
        ruta: '02-estado-eventos/01-eventos',
        titulo: 'Eventos',
        concepto: 'onClick, onChange, onSubmit y el objeto del evento',
        componente: Eventos,
      },
      {
        ruta: '02-estado-eventos/02-use-state',
        titulo: 'useState',
        concepto: 'Estado que redibuja el componente al cambiar',
        componente: UseState,
      },
      {
        ruta: '02-estado-eventos/03-estado-objetos-arrays',
        titulo: 'Estado con objetos y arrays',
        concepto: 'Actualizar sin mutar: spread, map y filter',
        componente: EstadoObjetosArrays,
      },
      {
        ruta: '02-estado-eventos/04-comunicacion-componentes',
        titulo: 'Comunicación entre componentes',
        concepto: 'Levantar el estado y pasar funciones como props',
        componente: ComunicacionComponentes,
      },
    ],
  },
  {
    titulo: '03 · Renderizado',
    descripcion: 'Decidir qué se dibuja, repetir elementos y darles estilo.',
    lecciones: [
      {
        ruta: '03-renderizado/01-condicional',
        titulo: 'Renderizado condicional',
        concepto: 'if, ternario, && y null',
        componente: Condicional,
      },
      {
        ruta: '03-renderizado/02-listas-keys',
        titulo: 'Listas y keys',
        concepto: 'map, filter, sort y la prop key',
        componente: ListasKeys,
      },
      {
        ruta: '03-renderizado/03-estilos',
        titulo: 'Estilos',
        concepto: 'CSS global, CSS Modules, estilos en línea y clases dinámicas',
        componente: Estilos,
      },
    ],
  },
  {
    titulo: '04 · Formularios',
    descripcion: 'Leer, validar y enviar lo que escribe el usuario.',
    lecciones: [
      {
        ruta: '04-formularios/01-inputs-controlados',
        titulo: 'Inputs controlados',
        concepto: 'text, textarea, select, radio y checkbox con estado',
        componente: InputsControlados,
      },
      {
        ruta: '04-formularios/02-validacion',
        titulo: 'Validación',
        concepto: 'Errores por campo, campos tocados y envío',
        componente: Validacion,
      },
      {
        ruta: '04-formularios/03-acciones-formulario',
        titulo: 'Acciones de formulario',
        concepto: 'form action, FormData y useActionState (React 19)',
        componente: AccionesFormulario,
      },
    ],
  },
  {
    titulo: '05 · Efectos',
    descripcion: 'Conectar los componentes con lo que está fuera de React.',
    lecciones: [
      {
        ruta: '05-efectos/01-use-effect',
        titulo: 'useEffect',
        concepto: 'Efectos, dependencias y limpieza',
        componente: UseEffect,
      },
      {
        ruta: '05-efectos/02-use-ref',
        titulo: 'useRef',
        concepto: 'Referencias al DOM y valores que no redibujan',
        componente: UseRef,
      },
      {
        ruta: '05-efectos/03-fetch-datos',
        titulo: 'Pedir datos a una API',
        concepto: 'fetch con estados de carga, error y cancelación',
        componente: FetchDatos,
      },
      {
        ruta: '05-efectos/04-local-storage',
        titulo: 'localStorage',
        concepto: 'Guardar datos en el navegador',
        componente: LocalStorage,
      },
    ],
  },
  {
    titulo: '06 · Lógica compartida',
    descripcion: 'Reutilizar lógica, compartir datos y organizar estados complejos.',
    lecciones: [
      {
        ruta: '06-logica-compartida/01-hooks-personalizados',
        titulo: 'Hooks personalizados',
        concepto: 'Extraer lógica reutilizable a funciones use...',
        componente: HooksPersonalizados,
      },
      {
        ruta: '06-logica-compartida/02-context',
        titulo: 'Context',
        concepto: 'Compartir datos sin pasar props por cada nivel',
        componente: Context,
      },
      {
        ruta: '06-logica-compartida/03-use-reducer',
        titulo: 'useReducer',
        concepto: 'Un carrito con acciones y un reducer',
        componente: UseReducer,
      },
      {
        ruta: '06-logica-compartida/04-memo',
        titulo: 'useMemo, memo y useCallback',
        concepto: 'Evitar cálculos y renders innecesarios',
        componente: Memo,
      },
    ],
  },
  {
    titulo: '07 · Rutas',
    descripcion: 'Varias páginas en una sola aplicación con React Router.',
    lecciones: [
      {
        ruta: '07-rutas/01-rutas-basicas',
        titulo: 'Rutas básicas',
        concepto: 'Routes, Route, Link, NavLink y página 404',
        componente: RutasBasicas,
      },
      {
        ruta: '07-rutas/02-parametros',
        titulo: 'Parámetros y navegación',
        concepto: 'useParams, useNavigate y useSearchParams',
        componente: Parametros,
      },
      {
        ruta: '07-rutas/03-rutas-protegidas',
        titulo: 'Rutas protegidas y carga diferida',
        concepto: 'Navigate, lazy y Suspense',
        componente: RutasProtegidas,
      },
    ],
  },
  {
    titulo: '08 · Sistemas administrativos',
    descripcion: 'Las pantallas de un sistema de gestión: tablas, formularios, ventanas y paneles.',
    lecciones: [
      {
        ruta: '08-sistemas-administrativos/01-tabla-registros',
        titulo: 'Tabla de registros',
        concepto: 'Cabecera, formato de fechas y dinero, totales y tabla vacía',
        componente: TablaRegistros,
      },
      {
        ruta: '08-sistemas-administrativos/02-acciones-fila',
        titulo: 'Editar y eliminar en una tabla',
        concepto: 'Botones por fila, confirmación y edición en la propia fila',
        componente: AccionesFila,
      },
      {
        ruta: '08-sistemas-administrativos/03-formulario-crear-editar',
        titulo: 'Formulario para crear y editar',
        concepto: 'Cargar un registro en el formulario con useState y key',
        componente: FormularioCrearEditar,
      },
      {
        ruta: '08-sistemas-administrativos/04-enviar-api',
        titulo: 'Enviar datos a una API',
        concepto: 'POST, PUT y DELETE con estados de envío y error',
        componente: EnviarApi,
      },
      {
        ruta: '08-sistemas-administrativos/05-buscar-ordenar-paginar',
        titulo: 'Buscar, ordenar y paginar',
        concepto: 'Filtrar, ordenar por columna y dividir en páginas',
        componente: BuscarOrdenarPaginar,
      },
      {
        ruta: '08-sistemas-administrativos/06-modales-avisos',
        titulo: 'Ventanas modales y avisos',
        concepto: 'La etiqueta dialog, confirmaciones y mensajes que desaparecen',
        componente: ModalesAvisos,
      },
      {
        ruta: '08-sistemas-administrativos/07-diseno-panel',
        titulo: 'Diseño de un panel',
        concepto: 'Menú, tarjetas, filtros, formulario y tabla con CSS Grid',
        componente: DisenoPanel,
      },
    ],
  },
  {
    titulo: '09 · Proyectos',
    descripcion: 'Aplicaciones pequeñas que combinan todo lo anterior.',
    lecciones: [
      {
        ruta: '09-proyectos/01-lista-tareas',
        titulo: 'Lista de tareas',
        concepto: 'To-do con filtros y guardado en localStorage',
        componente: ListaTareas,
      },
      {
        ruta: '09-proyectos/02-buscador-api',
        titulo: 'Buscador con API',
        concepto: 'Lista + detalle con datos de un servidor',
        componente: BuscadorApi,
      },
      {
        ruta: '09-proyectos/03-crud-productos',
        titulo: 'CRUD de productos',
        concepto: 'Todo junto: crear, listar, editar y eliminar',
        componente: CrudProductos,
      },
    ],
  },
  {
    titulo: '10 · Pruebas',
    descripcion: 'Comprobar automáticamente que los componentes funcionan.',
    lecciones: [
      {
        ruta: '10-pruebas/01-contador',
        titulo: 'Probar un componente',
        concepto: 'Vitest y Testing Library',
        componente: Contador,
      },
    ],
  },
];

// Todas las lecciones en una sola lista (con el nombre de su sección),
// útil para crear las rutas y los enlaces de "anterior" y "siguiente".
export const todasLasLecciones = secciones.flatMap((seccion) =>
  seccion.lecciones.map((leccion) => ({ ...leccion, seccion: seccion.titulo })),
);
