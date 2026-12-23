// Pruebas de las lecciones de sistemas administrativos y del proyecto CRUD: cada una hace lo que haría
// una persona (escribir, pulsar botones) y comprueba lo que ve en la tabla.
import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import TablaRegistros from './01-tabla-registros.jsx';
import AccionesFila from './02-acciones-fila.jsx';
import FormularioCrearEditar from './03-formulario-crear-editar.jsx';
import EnviarApi from './04-enviar-api.jsx';
import BuscarOrdenarPaginar from './05-buscar-ordenar-paginar.jsx';
import ModalesAvisos from './06-modales-avisos.jsx';
import DisenoPanel from './07-diseno-panel.jsx';
import CrudProductos from '../09-proyectos/03-crud-productos.jsx';

const boton = (name) => screen.getByRole('button', { name });
const campo = (name) => screen.getByLabelText(name);
// El texto de la primera celda de cada fila de datos.
const primeraColumna = () =>
  [...document.querySelectorAll('tbody tr')].map((fila) => fila.cells[0].textContent);

async function escribir(usuario, input, texto) {
  await usuario.clear(input);
  await usuario.type(input, texto);
}

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('01 · Tabla de registros', () => {
  it('muestra la fecha guardada, no la del día anterior, y el total', async () => {
    const usuario = userEvent.setup();
    render(<TablaRegistros />);
    expect(screen.getByText(/^5 mar 2026$/)).toBeInTheDocument();
    expect(screen.getByText('$23,770.50')).toBeInTheDocument();

    await usuario.click(screen.getByRole('checkbox'));
    expect(screen.getByText('Todavía no hay pedidos.')).toBeInTheDocument();
  });
});

describe('02 · Editar y eliminar en una tabla', () => {
  it('guarda los cambios y descarta con Cancelar', async () => {
    const usuario = userEvent.setup();
    render(<AccionesFila />);

    await usuario.click(boton('Editar Ratón'));
    await escribir(usuario, campo('Nombre'), 'Ratón inalámbrico');
    await usuario.click(boton('Guardar'));
    expect(primeraColumna()).toEqual(['Teclado', 'Ratón inalámbrico', 'Monitor']);

    await usuario.click(boton('Editar Teclado'));
    await escribir(usuario, campo('Nombre'), 'Otro');
    await usuario.click(boton('Cancelar'));
    expect(primeraColumna()[0]).toBe('Teclado');
  });

  it('solo elimina si se confirma', async () => {
    const usuario = userEvent.setup();
    const confirmar = vi.spyOn(window, 'confirm').mockReturnValue(false);
    render(<AccionesFila />);

    await usuario.click(boton('Eliminar Monitor'));
    expect(primeraColumna()).toHaveLength(3);

    confirmar.mockReturnValue(true);
    await usuario.click(boton('Eliminar Monitor'));
    expect(primeraColumna()).toEqual(['Teclado', 'Ratón']);
  });
});

describe('03 · Formulario para crear y editar', () => {
  it('carga los datos del cliente elegido, aunque ya se estuviera editando otro', async () => {
    const usuario = userEvent.setup();
    render(<FormularioCrearEditar />);

    await usuario.click(boton('Editar Ana Torres'));
    expect(campo('Correo')).toHaveValue('ana@ejemplo.com');
    await usuario.click(boton('Editar Papelería Sol'));
    expect(campo('Correo')).toHaveValue('ventas@sol.example');
    expect(campo('Fecha de alta')).toHaveValue('2025-11-03');

    await escribir(usuario, campo('Nombre'), 'Papelería Luna');
    await usuario.click(boton('Guardar cambios'));
    expect(primeraColumna()).toEqual(['Ana Torres', 'Papelería Luna']);
    expect(campo('Nombre')).toHaveValue('');
  });

  it('crea un cliente y vacía el formulario', async () => {
    const usuario = userEvent.setup();
    render(<FormularioCrearEditar />);

    await usuario.type(campo('Nombre'), 'Luis Vega');
    await usuario.type(campo('Correo'), 'luis@ejemplo.com');
    await usuario.type(campo('Fecha de alta'), '2026-02-01');
    await usuario.click(boton('Crear cliente'));

    expect(primeraColumna()).toEqual(['Ana Torres', 'Papelería Sol', 'Luis Vega']);
    expect(campo('Nombre')).toHaveValue('');
  });
});

describe('04 · Enviar datos a una API', () => {
  // Servidor falso: responde lo mismo que la API de pruebas y anota cada petición.
  function servidorFalso() {
    const peticiones = [];
    vi.stubGlobal('fetch', async (url, { method, body }) => {
      const ruta = url.replace('https://jsonplaceholder.typicode.com', '');
      if (method !== 'GET') peticiones.push(`${method} ${ruta}`);
      const datos = {
        GET: () => [
          { id: 1, title: 'Primera', body: 'a' },
          { id: 2, title: 'Segunda', body: 'b' },
        ],
        POST: () => ({ ...JSON.parse(body), id: 101 }),
        PUT: () => JSON.parse(body),
        DELETE: () => ({}),
      }[method]();
      const ok = !ruta.startsWith('/no-existe');
      return { ok, status: ok ? 200 : 404, json: async () => datos };
    });
    return peticiones;
  }

  it('usa POST, PUT y DELETE y actualiza la tabla', async () => {
    const usuario = userEvent.setup();
    const peticiones = servidorFalso();
    vi.spyOn(window, 'confirm').mockReturnValue(true);
    render(<EnviarApi />);

    await usuario.click(await screen.findByRole('button', { name: 'Editar Primera' }));
    await escribir(usuario, campo('Título'), 'Cambiada');
    await usuario.click(boton('Guardar'));
    await screen.findByText('Cambios guardados.');

    await usuario.type(campo('Título'), 'Nueva');
    await usuario.type(campo('Texto'), 'c');
    await usuario.click(boton('Guardar'));
    await screen.findByText('Publicación creada.');

    await usuario.click(boton('Eliminar Segunda'));
    await screen.findByText('Publicación eliminada.');

    expect(primeraColumna()).toEqual(['Nueva', 'Cambiada']);
    expect(peticiones).toEqual(['PUT /posts/1', 'POST /posts', 'DELETE /posts/2']);
  });

  it('si el servidor falla, avisa y no toca la tabla', async () => {
    const usuario = userEvent.setup();
    servidorFalso();
    vi.spyOn(window, 'confirm').mockReturnValue(true);
    render(<EnviarApi />);

    await screen.findByText('Primera');
    await usuario.click(campo('Simular un error'));
    await usuario.click(boton('Eliminar Primera'));

    expect(await screen.findByText(/respondió 404/)).toBeInTheDocument();
    expect(primeraColumna()).toEqual(['Primera', 'Segunda']);
    expect(boton('Eliminar Primera')).toBeEnabled();
  });
});

describe('05 · Buscar, ordenar y paginar', () => {
  it('busca sin acentos y vuelve a la página 1', async () => {
    const usuario = userEvent.setup();
    render(<BuscarOrdenarPaginar />);
    await usuario.click(boton('Siguiente'));
    await usuario.click(boton('Siguiente'));
    expect(primeraColumna()).toEqual(['Karen Ortiz', 'Óscar León']);
    expect(boton('Siguiente')).toBeDisabled();

    await usuario.type(campo('Buscar empleado'), 'nunez');
    expect(primeraColumna()).toEqual(['Carla Núñez']);
    expect(screen.getByRole('status')).toHaveTextContent('Página 1 de 1');
  });

  it('ordena por sueldo como número, en los dos sentidos', async () => {
    const usuario = userEvent.setup();
    render(<BuscarOrdenarPaginar />);
    await usuario.click(boton('Sueldo'));
    expect(primeraColumna()[0]).toBe('Fabián Cruz');
    await usuario.click(boton('Sueldo'));
    expect(primeraColumna()[0]).toBe('Gloria Peña');
    expect(screen.getByRole('columnheader', { name: 'Sueldo' })).toHaveAttribute(
      'aria-sort',
      'descending',
    );
  });
});

describe('06 · Ventanas modales y avisos', () => {
  it('crea y elimina desde ventanas y muestra avisos', async () => {
    const usuario = userEvent.setup();
    render(<ModalesAvisos />);

    await usuario.click(boton('Nueva categoría'));
    await usuario.type(campo('Nombre'), 'Muebles{Enter}');
    expect(screen.getByText('Categoría "Muebles" creada.')).toBeInTheDocument();
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    await usuario.click(boton('Eliminar Limpieza'));
    await usuario.click(boton('Cancelar'));
    expect(primeraColumna()).toHaveLength(4);

    await usuario.click(boton('Eliminar Limpieza'));
    await usuario.click(boton('Sí, eliminar'));
    expect(primeraColumna()).toEqual(['Papelería', 'Cómputo', 'Muebles']);
  });
});

describe('07 · Diseño de un panel', () => {
  it('la venta registrada llega a la tabla y a los totales, y no se pierde', async () => {
    const usuario = userEvent.setup();
    render(<DisenoPanel />);
    expect(screen.getByText('$16,950.00')).toBeInTheDocument();

    await usuario.type(campo('Concepto'), 'Mesa');
    await usuario.type(campo('Total'), '1000');
    await usuario.click(boton('Registrar venta'));
    expect(screen.getByText('$17,950.00')).toBeInTheDocument();

    await usuario.click(boton('Ajustes'));
    await escribir(usuario, campo('Nombre de la empresa'), 'Mi tienda');
    await usuario.click(boton('Guardar ajustes'));
    expect(screen.getByText('Mi tienda')).toBeInTheDocument();

    await usuario.click(boton('Ventas'));
    expect(primeraColumna()[0]).toBe('Mesa');
  });
});

describe('Proyecto · CRUD de productos', () => {
  async function abrir() {
    const usuario = userEvent.setup();
    const { unmount } = render(<CrudProductos />);
    await screen.findByRole('table');
    return { usuario, unmount };
  }
  const guardados = () =>
    JSON.parse(localStorage.getItem('react-ejercicios:productos')).map((p) => p.codigo);

  it('valida, rechaza códigos repetidos y crea el producto', async () => {
    const { usuario, unmount } = await abrir();
    await usuario.click(boton('Nuevo producto'));
    await usuario.click(boton('Guardar'));
    expect(screen.getByText('El nombre es obligatorio.')).toBeInTheDocument();

    const ventana = within(screen.getByRole('dialog'));
    await usuario.type(ventana.getByLabelText(/^Código/), 'TEC-01');
    await usuario.type(ventana.getByLabelText(/^Nombre/), 'Alfombra');
    await usuario.type(ventana.getByLabelText(/^Precio/), '99.5');
    await usuario.click(boton('Guardar'));
    expect(await screen.findByRole('alert')).toHaveTextContent('Ya existe');
    expect(ventana.getByLabelText(/^Nombre/)).toHaveValue('Alfombra');

    await escribir(usuario, ventana.getByLabelText(/^Código/), 'ALF-01');
    await usuario.click(boton('Guardar'));
    expect(await screen.findByText('"Alfombra" creado.')).toBeInTheDocument();
    expect(primeraColumna()[0]).toBe('ALF-01');

    // Al volver a abrir la pantalla (como al recargar), el producto sigue ahí.
    unmount();
    await abrir();
    expect(primeraColumna()[0]).toBe('ALF-01');
  });

  it('edita un producto con sus datos cargados', async () => {
    const { usuario } = await abrir();
    await usuario.click(boton('Editar Cuaderno'));
    const ventana = within(screen.getByRole('dialog'));
    expect(ventana.getByLabelText(/^Código/)).toHaveValue('CUA-01');

    await escribir(usuario, ventana.getByLabelText(/^Nombre/), 'Cuaderno rayado');
    await usuario.click(boton('Guardar'));
    expect(boton('Cancelar')).toBeDisabled(); // mientras guarda no se puede cancelar
    await screen.findByText('"Cuaderno rayado" actualizado.');
    expect(boton('Editar Cuaderno rayado')).toBeInTheDocument();
    expect(guardados()).toHaveLength(7);
  });

  it('al vaciar la última página, muestra la anterior', async () => {
    const { usuario } = await abrir();
    await usuario.click(boton('Siguiente'));
    for (const nombre of ['Silla', 'Teclado']) {
      await usuario.click(boton(`Eliminar ${nombre}`));
      await usuario.click(boton('Sí, eliminar'));
      await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    }
    expect(screen.getByText('Página 1 de 1')).toBeInTheDocument();
    expect(primeraColumna()).toHaveLength(5);
    expect(guardados()).not.toContain('SIL-01');
  });
});
