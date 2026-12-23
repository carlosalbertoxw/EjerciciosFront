// Prueba de humo: abre cada lección por su URL y comprueba que se dibuja sin errores.
// Las peticiones a la API se sustituyen por una respuesta falsa para no
// depender de internet.
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter, MemoryRouter } from 'react-router';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import App from './App.jsx';
import { secciones, todasLasLecciones } from './lecciones.js';

function abrir(url) {
  return render(
    <MemoryRouter initialEntries={[url]}>
      <App />
    </MemoryRouter>,
  );
}

beforeEach(() => {
  vi.stubGlobal(
    'fetch',
    vi.fn(async () => ({ ok: true, status: 200, json: async () => [] })),
  );
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('Página de inicio', () => {
  it('enlaza todas las secciones y lecciones', () => {
    abrir('/');
    for (const seccion of secciones) {
      expect(screen.getByRole('heading', { level: 2, name: seccion.titulo })).toBeInTheDocument();
    }
    expect(screen.getAllByRole('link')).toHaveLength(todasLasLecciones.length + 1); // +1: cabecera
  });

  it('muestra una página 404 para direcciones desconocidas', () => {
    abrir('/no-existe');
    expect(screen.getByRole('heading', { name: 'Página no encontrada' })).toBeInTheDocument();
  });
});

describe.each(todasLasLecciones)('Lección $ruta', (leccion) => {
  it('se dibuja con su título', () => {
    abrir(`/${leccion.ruta}`);
    expect(screen.getByRole('heading', { level: 1, name: leccion.titulo })).toBeInTheDocument();
    expect(screen.getByText(`src/${leccion.ruta}.jsx`)).toBeInTheDocument();
  });
});

describe('Rutas (sección 07)', () => {
  it('sin sesión, el panel redirige al login; al entrar, se descarga y se muestra', async () => {
    abrir('/07-rutas/03-rutas-protegidas/panel');
    expect(screen.getByText(/Necesitas iniciar sesión/)).toBeInTheDocument();

    await userEvent.setup().click(screen.getByRole('button', { name: 'Iniciar sesión como Ana' }));
    expect(await screen.findByRole('heading', { name: /Panel privado/ })).toBeInTheDocument();

    await userEvent.setup().click(screen.getByRole('button', { name: 'Salir' }));
    expect(screen.getByText(/Necesitas iniciar sesión/)).toBeInTheDocument();
  });

  it('filtrar cambia la URL sin llenar el historial', async () => {
    window.history.replaceState({}, '', '/07-rutas/02-parametros');
    const entradas = window.history.length;
    render(
      <BrowserRouter>
        <App />
      </BrowserRouter>,
    );
    await userEvent.setup().type(screen.getByLabelText(/Filtrar/), 'mon');
    expect(window.location.search).toBe('?q=mon');
    expect(window.history.length).toBe(entradas);
  });
});
