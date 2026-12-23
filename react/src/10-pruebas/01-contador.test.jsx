// Pruebas del componente Contador (src/10-pruebas/01-contador.jsx).
// Ejecuta:  npm test
//
// Estructura de una prueba:
//   describe('qué pruebo', () => {
//     it('qué debería pasar', () => {
//       1. Preparar: dibujar el componente      → render(<Contador />)
//       2. Actuar: hacer lo que haría el usuario → await usuario.click(boton)
//       3. Comprobar: el resultado esperado      → expect(...).toHaveTextContent('1')
//     });
//   });
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import Contador from './01-contador.jsx';

describe('Contador', () => {
  it('empieza en 0', () => {
    render(<Contador />);
    expect(screen.getByLabelText('valor')).toHaveTextContent('0');
  });

  it('acepta un valor inicial', () => {
    render(<Contador inicial={5} />);
    expect(screen.getByLabelText('valor')).toHaveTextContent('5');
  });

  it('suma 1 al pulsar "Sumar"', async () => {
    const usuario = userEvent.setup();
    render(<Contador />);

    await usuario.click(screen.getByRole('button', { name: 'Sumar' }));

    expect(screen.getByLabelText('valor')).toHaveTextContent('1');
  });

  it('no deja bajar de 0', async () => {
    const usuario = userEvent.setup();
    render(<Contador inicial={1} />);
    const restar = screen.getByRole('button', { name: 'Restar' });

    await usuario.click(restar);

    expect(screen.getByLabelText('valor')).toHaveTextContent('0');
    expect(restar).toBeDisabled();
  });
});
