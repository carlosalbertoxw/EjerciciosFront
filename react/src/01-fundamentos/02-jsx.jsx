// JSX
// ---
// JSX parece HTML, pero en realidad es JavaScript. Diferencias importantes:
// - Las llaves { } permiten meter cualquier EXPRESIÓN de JavaScript:
//   variables, operaciones, llamadas a funciones...
// - Se usa className en lugar de class, y htmlFor en lugar de for
//   (porque class y for son palabras reservadas de JavaScript).
// - style recibe un OBJETO, con las propiedades en camelCase (backgroundColor).
// - Toda etiqueta se cierra, incluso las vacías: <br />, <img />, <input />.
// - Un componente devuelve UN solo elemento raíz. Si no quieres un <div>
//   extra, usa un fragmento: <> ... </>.
//
// Reto: agrega una ciudad al usuario y muéstrala. Después muestra cuántas aficiones tiene.

export default function Jsx() {
  const usuario = { nombre: 'Ana', edad: 28, aficiones: ['leer', 'correr', 'programar'] };
  const estiloCaja = {
    backgroundColor: '#eef2ff',
    padding: '0.5rem 1rem',
    borderRadius: 6, // los números se interpretan como píxeles
  };

  return (
    <>
      {/* Así se escribe un comentario dentro de JSX */}
      <p>Nombre: {usuario.nombre}</p>
      <p>Dentro de 5 años tendrá {usuario.edad + 5} años.</p>
      <p>En mayúsculas: {usuario.nombre.toUpperCase()}</p>
      <p>Le gusta {usuario.aficiones.join(', ')}.</p>

      <p className="concepto">Este párrafo usa className para tomar una clase de CSS.</p>
      <div style={estiloCaja}>Este div tiene estilos escritos como objeto.</div>

      <label htmlFor="campo-jsx">Campo con su etiqueta:</label>
      <input id="campo-jsx" placeholder="Escribe algo..." />
    </>
  );
}
