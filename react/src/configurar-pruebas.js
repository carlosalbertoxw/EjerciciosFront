// Se ejecuta antes de cada archivo de pruebas (ver "setupFiles" en vite.config.js).
import '@testing-library/jest-dom/vitest'; // agrega comprobaciones como toBeDisabled()
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

// Desmonta lo que se dibujó en cada prueba para que no afecte a la siguiente.
afterEach(() => {
  cleanup();
  localStorage.clear();
});

// jsdom todavía no sabe abrir ni cerrar un <dialog> (sección 08). Si faltan esas
// funciones, ponemos una versión mínima que hace lo que necesitan las pruebas.
HTMLDialogElement.prototype.showModal ??= function () {
  this.open = true;
};
HTMLDialogElement.prototype.close ??= function () {
  this.open = false;
  this.dispatchEvent(new Event('close'));
};
