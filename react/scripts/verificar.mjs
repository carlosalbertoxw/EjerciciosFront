// Revisa que el temario esté completo, sin dependencias ni navegador:
// - cada lección (src/NN-seccion/NN-*.jsx) aparece en el README y en src/lecciones.js,
// - los enlaces del README y las rutas de src/lecciones.js apuntan a archivos que existen.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const raiz = join(import.meta.dirname, '..');
const src = join(raiz, 'src');
const errores = [];

// Lecciones: archivos .jsx que empiezan por dos dígitos (sin las pruebas .test.jsx)
// dentro de carpetas que también empiezan por dos dígitos.
const lecciones = readdirSync(src, { withFileTypes: true })
  .filter((entrada) => entrada.isDirectory() && /^\d{2}-/.test(entrada.name))
  .flatMap((carpeta) =>
    readdirSync(join(src, carpeta.name))
      .filter((archivo) => /^\d{2}-.*\.jsx$/.test(archivo) && !archivo.endsWith('.test.jsx'))
      .map((archivo) => `${carpeta.name}/${archivo.replace(/\.jsx$/, '')}`),
  );

const readme = readFileSync(join(raiz, 'README.md'), 'utf8');
const enlacesReadme = [...readme.matchAll(/\]\((src\/[^)]+)\)/g)].map((m) => m[1]);
const registro = readFileSync(join(src, 'lecciones.js'), 'utf8');
const rutasRegistro = [...registro.matchAll(/ruta: '([^']+)'/g)].map((m) => m[1]);
const importsRegistro = [...registro.matchAll(/from '\.\/([^']+)\.jsx'/g)].map((m) => m[1]);

for (const enlace of enlacesReadme) {
  if (!existsSync(join(raiz, enlace))) errores.push(`README.md: enlace roto a ${enlace}`);
}
for (const ruta of rutasRegistro) {
  if (!existsSync(join(src, `${ruta}.jsx`))) errores.push(`src/lecciones.js: no existe src/${ruta}.jsx`);
}

for (const leccion of lecciones) {
  if (!enlacesReadme.includes(`src/${leccion}.jsx`)) errores.push(`README.md: falta src/${leccion}.jsx`);
  if (!rutasRegistro.includes(leccion)) errores.push(`src/lecciones.js: falta la ruta ${leccion}`);
  if (!importsRegistro.includes(leccion)) errores.push(`src/lecciones.js: falta importar ${leccion}.jsx`);
}

if (errores.length > 0) {
  console.error(errores.join('\n'));
  process.exit(1);
}
console.log(`Correcto: ${lecciones.length} lecciones revisadas.`);
