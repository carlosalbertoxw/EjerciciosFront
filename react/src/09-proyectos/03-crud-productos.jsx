// Proyecto: CRUD de productos
// ---------------------------
// CRUD son las siglas en inglés de crear, leer, actualizar y eliminar: lo que hace
// casi cualquier pantalla administrativa. Este proyecto une toda la sección 08:
//   - tabla con formato y botones por fila    (lecciones 01 y 02)
//   - un formulario para crear y editar       (lección 03)
//   - peticiones con carga, espera y errores  (lección 04)
//   - búsqueda, orden y paginación            (lección 05)
//   - ventanas modales y avisos               (lección 06)
//   - tarjetas de resumen                     (lección 07)
//
// El objeto "api" imita a un servidor: tarda un poco, revisa los datos y puede
// rechazarlos. Guarda en localStorage, así que los cambios siguen ahí al recargar.
// Para usar un servidor de verdad solo habría que cambiar sus cuatro funciones
// por peticiones fetch: los componentes no se enterarían.
//
// Ideas para seguir practicando: filtrar por categoría, elegir varias filas para
// eliminarlas juntas, o exportar la tabla a un archivo CSV.

import { useEffect, useState } from 'react';
import { Avisos, Modal } from '../08-sistemas-administrativos/06-modales-avisos.jsx';
import { useAvisos } from '../08-sistemas-administrativos/use-avisos.js';

// ---------- Servidor simulado ----------

const CLAVE = 'react-ejercicios:productos';

const INICIALES = [
  {
    id: 1,
    codigo: 'TEC-01',
    nombre: 'Teclado',
    categoria: 'Cómputo',
    precio: 850,
    existencias: 14,
  },
  { id: 2, codigo: 'RAT-01', nombre: 'Ratón', categoria: 'Cómputo', precio: 320, existencias: 3 },
  {
    id: 3,
    codigo: 'MON-01',
    nombre: 'Monitor',
    categoria: 'Cómputo',
    precio: 4200,
    existencias: 6,
  },
  { id: 4, codigo: 'SIL-01', nombre: 'Silla', categoria: 'Muebles', precio: 2600, existencias: 8 },
  {
    id: 5,
    codigo: 'ESC-01',
    nombre: 'Escritorio',
    categoria: 'Muebles',
    precio: 5400,
    existencias: 2,
  },
  {
    id: 6,
    codigo: 'CUA-01',
    nombre: 'Cuaderno',
    categoria: 'Papelería',
    precio: 45,
    existencias: 120,
  },
  {
    id: 7,
    codigo: 'BOL-01',
    nombre: 'Bolígrafo',
    categoria: 'Papelería',
    precio: 12,
    existencias: 300,
  },
];

const esperar = (ms) => new Promise((resolver) => setTimeout(resolver, ms));

function leer() {
  try {
    return JSON.parse(localStorage.getItem(CLAVE)) ?? INICIALES;
  } catch {
    return INICIALES;
  }
}

const escribir = (productos) => localStorage.setItem(CLAVE, JSON.stringify(productos));

// Regla que solo puede comprobar el servidor, porque conoce todos los registros.
function comprobarCodigo(productos, { id, codigo }) {
  if (productos.some((p) => p.codigo === codigo && p.id !== id)) {
    throw new Error(`Ya existe un producto con el código ${codigo}.`);
  }
}

const api = {
  async listar() {
    await esperar(300);
    return leer();
  },
  async crear(datos) {
    await esperar(300);
    const productos = leer();
    comprobarCodigo(productos, datos);
    const nuevo = { ...datos, id: Date.now() };
    escribir([...productos, nuevo]);
    return nuevo;
  },
  async actualizar(producto) {
    await esperar(300);
    const productos = leer();
    comprobarCodigo(productos, producto);
    escribir(productos.map((p) => (p.id === producto.id ? producto : p)));
    return producto;
  },
  async eliminar(id) {
    await esperar(300);
    escribir(leer().filter((p) => p.id !== id));
  },
};

// ---------- Formulario ----------

const CATEGORIAS = ['Cómputo', 'Muebles', 'Papelería'];
const VACIO = { codigo: '', nombre: '', categoria: CATEGORIAS[0], precio: '', existencias: 0 };

function validar({ codigo, nombre, precio, existencias }) {
  const errores = {};
  if (!/^[A-Z]{3}-\d{2}$/.test(codigo)) errores.codigo = 'Usa el formato ABC-01.';
  if (nombre.trim() === '') errores.nombre = 'El nombre es obligatorio.';
  if (!(Number(precio) > 0)) errores.precio = 'El precio debe ser mayor que 0.';
  if (existencias === '' || !Number.isInteger(Number(existencias)) || Number(existencias) < 0) {
    errores.existencias = 'Escribe un número entero, 0 o más.';
  }
  return errores;
}

function Campo({ etiqueta, error, ...propsDelInput }) {
  return (
    <label>
      {etiqueta}
      <input {...propsDelInput} aria-invalid={Boolean(error)} />
      {error && <span className="error">{error}</span>}
    </label>
  );
}

// alGuardar es asíncrona: si el servidor rechaza los datos, el formulario sigue
// abierto con lo que el usuario escribió y muestra el motivo.
function FormularioProducto({ producto, alGuardar, alCancelar }) {
  const [datos, setDatos] = useState(producto ?? VACIO);
  const [errores, setErrores] = useState({});
  const [errorServidor, setErrorServidor] = useState('');
  const [guardando, setGuardando] = useState(false);

  const cambiar = (e) => setDatos({ ...datos, [e.target.name]: e.target.value });

  async function enviar(e) {
    e.preventDefault();
    const encontrados = validar(datos);
    setErrores(encontrados);
    if (Object.keys(encontrados).length > 0) return;

    setGuardando(true);
    setErrorServidor('');
    try {
      await alGuardar({
        ...datos,
        nombre: datos.nombre.trim(),
        precio: Number(datos.precio),
        existencias: Number(datos.existencias),
      });
    } catch (error) {
      setErrorServidor(error.message);
      setGuardando(false);
    }
  }

  // Lo que se repite en cada campo: nombre, valor, función y error.
  const campo = (name) => ({ name, value: datos[name], onChange: cambiar, error: errores[name] });

  return (
    <form onSubmit={enviar} noValidate>
      <div className="campos">
        <Campo etiqueta="Código" placeholder="ABC-01" {...campo('codigo')} />
        <Campo etiqueta="Nombre" {...campo('nombre')} />
        <Campo etiqueta="Precio" type="number" step="0.01" {...campo('precio')} />
        <Campo etiqueta="Existencias" type="number" {...campo('existencias')} />
        <label>
          Categoría
          <select name="categoria" value={datos.categoria} onChange={cambiar}>
            {CATEGORIAS.map((categoria) => (
              <option key={categoria}>{categoria}</option>
            ))}
          </select>
        </label>
      </div>

      {errorServidor && (
        <p className="error" role="alert">
          {errorServidor}
        </p>
      )}

      <div className="fila">
        <button type="submit" disabled={guardando}>
          {guardando ? 'Guardando...' : 'Guardar'}
        </button>
        <button type="button" className="secundario" disabled={guardando} onClick={alCancelar}>
          Cancelar
        </button>
      </div>
    </form>
  );
}

// ---------- Tabla ----------

const moneda = new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' });
const POR_PAGINA = 5;
const POCAS_EXISTENCIAS = 5;

const COLUMNAS = [
  { campo: 'codigo', titulo: 'Código' },
  { campo: 'nombre', titulo: 'Nombre' },
  { campo: 'precio', titulo: 'Precio', numero: true },
  { campo: 'existencias', titulo: 'Existencias', numero: true },
];

const comparar = (a, b) => (typeof a === 'number' ? a - b : a.localeCompare(b, 'es'));

function TablaProductos({ productos, alEditar, alEliminar }) {
  const [busqueda, setBusqueda] = useState('');
  const [orden, setOrden] = useState({ campo: 'nombre', ascendente: true });
  const [paginaElegida, setPaginaElegida] = useState(1);

  const texto = busqueda.trim().toLowerCase();
  const encontrados = productos
    .filter((p) => `${p.codigo} ${p.nombre} ${p.categoria}`.toLowerCase().includes(texto))
    .toSorted((a, b) => {
      const resultado = comparar(a[orden.campo], b[orden.campo]);
      return orden.ascendente ? resultado : -resultado;
    });

  const totalPaginas = Math.max(1, Math.ceil(encontrados.length / POR_PAGINA));
  // Al eliminar el único registro de la última página, esa página deja de existir:
  // Math.min nos lleva a la anterior.
  const pagina = Math.min(paginaElegida, totalPaginas);
  const visibles = encontrados.slice((pagina - 1) * POR_PAGINA, pagina * POR_PAGINA);

  return (
    <>
      <input
        type="search"
        aria-label="Buscar producto"
        placeholder="Buscar por código, nombre o categoría..."
        value={busqueda}
        onChange={(e) => {
          setBusqueda(e.target.value);
          setPaginaElegida(1);
        }}
        style={{ width: '100%' }}
      />

      <div className="tabla-contenedor">
        <table className="tabla">
          <caption>Productos</caption>
          <thead>
            <tr>
              {COLUMNAS.map(({ campo, titulo, numero }) => {
                const activa = orden.campo === campo;
                const direccion = orden.ascendente ? 'ascending' : 'descending';
                return (
                  <th
                    key={campo}
                    scope="col"
                    className={numero ? 'numero' : undefined}
                    aria-sort={activa ? direccion : undefined}
                  >
                    <button
                      type="button"
                      className="ordenar"
                      onClick={() =>
                        setOrden({ campo, ascendente: activa ? !orden.ascendente : true })
                      }
                    >
                      {titulo}{' '}
                      <span aria-hidden="true">
                        {activa ? (orden.ascendente ? '▲' : '▼') : '↕'}
                      </span>
                    </button>
                  </th>
                );
              })}
              <th scope="col">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {visibles.map((producto) => (
              <tr key={producto.id}>
                <td>{producto.codigo}</td>
                <td>
                  {producto.nombre} <span className="insignia">{producto.categoria}</span>
                </td>
                <td className="numero">{moneda.format(producto.precio)}</td>
                <td className="numero">
                  {producto.existencias < POCAS_EXISTENCIAS && (
                    <span className="error">Pocas </span>
                  )}
                  {producto.existencias}
                </td>
                <td className="acciones">
                  <button
                    type="button"
                    className="secundario"
                    aria-label={`Editar ${producto.nombre}`}
                    onClick={() => alEditar(producto)}
                  >
                    Editar
                  </button>
                  <button
                    type="button"
                    className="peligro"
                    aria-label={`Eliminar ${producto.nombre}`}
                    onClick={() => alEliminar(producto)}
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
            {visibles.length === 0 && (
              <tr>
                <td colSpan={COLUMNAS.length + 1} className="vacio">
                  {productos.length === 0
                    ? 'Todavía no hay productos.'
                    : 'Ningún producto coincide con la búsqueda.'}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="fila">
        <button
          type="button"
          className="secundario"
          disabled={pagina === 1}
          onClick={() => setPaginaElegida(pagina - 1)}
        >
          Anterior
        </button>
        <span>
          Página {pagina} de {totalPaginas}
        </span>
        <button
          type="button"
          className="secundario"
          disabled={pagina === totalPaginas}
          onClick={() => setPaginaElegida(pagina + 1)}
        >
          Siguiente
        </button>
      </div>
    </>
  );
}

// ---------- Pantalla ----------

export default function CrudProductos() {
  const [productos, setProductos] = useState(null); // null = todavía cargando
  // Qué ventana está abierta: null, { tipo: 'formulario', producto } o
  // { tipo: 'eliminar', producto }. Con un solo estado nunca hay dos a la vez.
  const [ventana, setVentana] = useState(null);
  const [eliminando, setEliminando] = useState(false);
  const { avisos, avisar, cerrarAviso } = useAvisos();

  useEffect(() => {
    let vigente = true; // evita guardar la respuesta si el componente ya no está
    api.listar().then((lista) => {
      if (vigente) setProductos(lista);
    });
    return () => {
      vigente = false;
    };
  }, []);

  const cerrar = () => setVentana(null);

  // Si la api lanza un error, no lo capturamos aquí: lo muestra el formulario.
  async function guardar(datos) {
    if (datos.id) {
      const guardado = await api.actualizar(datos);
      setProductos((lista) => lista.map((p) => (p.id === guardado.id ? guardado : p)));
      avisar(`"${guardado.nombre}" actualizado.`);
    } else {
      const nuevo = await api.crear(datos);
      setProductos((lista) => [...lista, nuevo]);
      avisar(`"${nuevo.nombre}" creado.`);
    }
    cerrar();
  }

  async function eliminar({ id, nombre }) {
    setEliminando(true);
    try {
      await api.eliminar(id);
      setProductos((lista) => lista.filter((p) => p.id !== id));
      avisar(`"${nombre}" eliminado.`);
    } catch (error) {
      avisar(`No se pudo eliminar: ${error.message}`, 'fallo');
    } finally {
      setEliminando(false);
      cerrar();
    }
  }

  if (productos === null) return <p>Cargando productos...</p>;

  const valor = productos.reduce((suma, p) => suma + p.precio * p.existencias, 0);
  const pocas = productos.filter((p) => p.existencias < POCAS_EXISTENCIAS).length;

  return (
    <>
      <div className="resumen">
        <div className="tarjeta">
          Productos <strong>{productos.length}</strong>
        </div>
        <div className="tarjeta">
          Valor del inventario <strong>{moneda.format(valor)}</strong>
        </div>
        <div className="tarjeta">
          Con pocas existencias <strong>{pocas}</strong>
        </div>
      </div>

      <p>
        <button type="button" onClick={() => setVentana({ tipo: 'formulario', producto: null })}>
          Nuevo producto
        </button>
      </p>

      <TablaProductos
        productos={productos}
        alEditar={(producto) => setVentana({ tipo: 'formulario', producto })}
        alEliminar={(producto) => setVentana({ tipo: 'eliminar', producto })}
      />

      <Modal
        abierto={ventana?.tipo === 'formulario'}
        titulo={ventana?.producto ? 'Editar producto' : 'Nuevo producto'}
        alCerrar={cerrar}
      >
        <FormularioProducto producto={ventana?.producto} alGuardar={guardar} alCancelar={cerrar} />
      </Modal>

      <Modal abierto={ventana?.tipo === 'eliminar'} titulo="Eliminar producto" alCerrar={cerrar}>
        <p>
          ¿Seguro que quieres eliminar <strong>{ventana?.producto?.nombre}</strong>? No se puede
          deshacer.
        </p>
        <div className="fila">
          <button type="button" className="secundario" onClick={cerrar}>
            Cancelar
          </button>
          <button
            type="button"
            className="peligro"
            disabled={eliminando}
            onClick={() => eliminar(ventana.producto)}
          >
            {eliminando ? 'Eliminando...' : 'Sí, eliminar'}
          </button>
        </div>
      </Modal>

      <Avisos avisos={avisos} alCerrar={cerrarAviso} />
    </>
  );
}
