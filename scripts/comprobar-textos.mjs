// Comprueba los idiomas de la web antes de construirla (se ejecuta solo con `npm run build`; a mano: `npm run comprobar`).
//  1. Todo texto de src/textos.js tiene su español (es) y su inglés (en) (vacíos en los dos vale: es un texto que no sale).
//  2. Cada guía de public/ tiene sus dos versiones: guia.es.md y guia.en.md (y no más de lo que haya en IDIOMAS).
// Si algo falla, el build se para y dice dónde. Para añadir un idioma, ponlo en IDIOMAS y rellénalo en todas partes.
import { readdirSync, statSync } from 'node:fs';
import { join, dirname, relative } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const IDIOMAS = ['es', 'en'];
const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..');
const errores = [];

// 1 · textos.js
const { TX } = await import(pathToFileURL(join(RAIZ, 'src', 'textos.js')).href);
const esTexto = n => n && typeof n === 'object' && !Array.isArray(n) && IDIOMAS.some(i => i in n) && Object.values(n).every(v => typeof v === 'string');
let textos = 0;
(function recorrer(nodo, ruta) {
  if (esTexto(nodo)) {
    textos++;
    // vacío en todos los idiomas es válido (textos que «no salen» a propósito); lo que no vale es tener unos y otros no
    const llenos = IDIOMAS.filter(i => typeof nodo[i] === 'string' && nodo[i].trim());
    if (llenos.length && llenos.length < IDIOMAS.length) for (const i of IDIOMAS) if (!llenos.includes(i)) errores.push(`TX.${ruta}: falta «${i}»`);
  } else if (Array.isArray(nodo)) nodo.forEach((x, k) => recorrer(x, `${ruta}[${k}]`));
  else if (nodo && typeof nodo === 'object') for (const [c, v] of Object.entries(nodo)) recorrer(v, ruta ? `${ruta}.${c}` : c);
})(TX, '');

// 2 · guías: cada guia.<idioma>.md necesita las de todos los idiomas, en su misma carpeta
let guias = 0;
(function buscar(dir) {
  const nombres = readdirSync(dir);
  const hay = nombres.filter(n => /^guia\.[a-z]{2}\.md$/.test(n));
  if (hay.length) {
    guias++;
    for (const i of IDIOMAS) if (!hay.includes(`guia.${i}.md`)) errores.push(`${relative(RAIZ, dir)}: falta guia.${i}.md`);
    for (const n of hay) if (!IDIOMAS.includes(n.split('.')[1])) errores.push(`${relative(RAIZ, join(dir, n))}: idioma que no está en IDIOMAS`);
  }
  for (const n of nombres) { const r = join(dir, n); if (statSync(r).isDirectory()) buscar(r); }
})(join(RAIZ, 'public'));

if (errores.length) {
  console.error('\nIdiomas: hay cosas por completar\n' + errores.map(e => '  · ' + e).join('\n') + '\n');
  process.exit(1);
}
console.log(`Idiomas OK: ${textos} textos con ${IDIOMAS.join(' + ')}, ${guias} guía(s) completa(s).`);
