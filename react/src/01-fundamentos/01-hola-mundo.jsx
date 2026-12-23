// Hola Mundo: tu primer componente
// --------------------------------
// En React la interfaz se construye con COMPONENTES. Un componente es una
// función de JavaScript que devuelve lo que se tiene que ver en pantalla.
//
// Reglas básicas:
// 1. El nombre empieza con Mayúscula (HolaMundo). Así React lo distingue de
//    las etiquetas normales de HTML como <p> o <div>.
// 2. Devuelve JSX: una sintaxis parecida a HTML escrita dentro de JavaScript.
// 3. Se exporta con "export default" para poder usarlo en otro archivo
//    (en este proyecto lo importa src/lecciones.js).
//
// Prueba: cambia el texto, guarda el archivo y mira cómo la página se
// actualiza sola (eso lo hace Vite, el servidor de desarrollo).

export default function HolaMundo() {
  return (
    <div>
      <h2>¡Hola, mundo!</h2>
      <p>Este texto lo dibuja un componente de React.</p>
    </div>
  );
}
