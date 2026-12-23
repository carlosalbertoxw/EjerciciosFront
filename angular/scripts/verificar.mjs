// Revisa que el temario esté completo, sin dependencias ni navegador:
// - cada lección (src/app/NN-seccion/NN-*.ts) aparece en el README y en src/app/lecciones.ts,
// - los enlaces del README y las rutas de src/app/lecciones.ts apuntan a archivos que existen.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const raiz = join(import.meta.dirname, '..');
const app = join(raiz, 'src', 'app');
const errores = [];

// Lecciones: archivos .ts que empiezan por dos dígitos (sin las pruebas .spec.ts)
// dentro de carpetas que también empiezan por dos dígitos.
const lecciones = readdirSync(app, { withFileTypes: true })
  .filter((entrada) => entrada.isDirectory() && /^\d{2}-/.test(entrada.name))
  .flatMap((carpeta) =>
    readdirSync(join(app, carpeta.name))
      .filter((archivo) => /^\d{2}-.*\.ts$/.test(archivo) && !archivo.endsWith('.spec.ts'))
      .map((archivo) => `${carpeta.name}/${archivo.replace(/\.ts$/, '')}`),
  );

const readme = readFileSync(join(raiz, 'README.md'), 'utf8');
const enlacesReadme = [...readme.matchAll(/\]\((src\/[^)]+)\)/g)].map((m) => m[1]);
const registro = readFileSync(join(app, 'lecciones.ts'), 'utf8');
const rutasRegistro = [...registro.matchAll(/ruta: '([^']+)'/g)].map((m) => m[1]);
const importsRegistro = [...registro.matchAll(/cargar: \(\) =>\s+import\('\.\/(\d{2}-[^']+)'\)/g)].map((m) => m[1]);

for (const enlace of enlacesReadme) {
  if (!existsSync(join(raiz, enlace))) errores.push(`README.md: enlace roto a ${enlace}`);
}
for (const ruta of rutasRegistro) {
  if (!existsSync(join(app, `${ruta}.ts`)))
    errores.push(`src/app/lecciones.ts: no existe src/app/${ruta}.ts`);
}

for (const leccion of lecciones) {
  if (!enlacesReadme.includes(`src/app/${leccion}.ts`))
    errores.push(`README.md: falta src/app/${leccion}.ts`);
  if (!rutasRegistro.includes(leccion))
    errores.push(`src/app/lecciones.ts: falta la ruta ${leccion}`);
  if (!importsRegistro.includes(leccion))
    errores.push(`src/app/lecciones.ts: falta importar ${leccion}`);
}

if (errores.length > 0) {
  console.error(errores.join('\n'));
  process.exit(1);
}
console.log(`Correcto: ${lecciones.length} lecciones revisadas.`);
