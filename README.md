# La web de Rubi

Web personal de Rubi: teclados mecánicos personalizados (Hardware), videojuegos y aplicaciones de escritorio. React + Vite, sin más librerías. Modo claro y
oscuro, español e inglés.

## Empezar

    npm install
    npm run dev       # http://localhost:5173
    npm run build     # comprueba los idiomas y construye dist/, lista para subir a GitHub Pages
    npm run comprobar # solo la comprobación de idiomas (textos y guías con es + en)

## Dónde está cada cosa

| Qué | Dónde |
|---|---|
| Las direcciones de fuera (GitHub, Instagram, YouTube, donaciones, correo). Si una está vacía, su botón no sale. El correo va partido (usuario y dominio, sin @) para que no lo encuentren los programas de spam; se monta al pulsar | `src/enlaces.js` |
| Idioma y tema (se recuerdan en el navegador). En los componentes: `const { t } = usePrefs(); t(TX.inicio.lema)` | `src/preferencias.jsx` |
| **Todos los textos de la web**, en español e inglés, por secciones (ver «Idiomas» más abajo) | `src/textos.js` |
| Las guías largas, un `.md` por idioma (`guia.es.md` y `guia.en.md`) | `public/rk-61/guia de uso/` |
| La comprobación de idiomas que se ejecuta en cada `npm run build` | `scripts/comprobar-textos.mjs` |
| Las rutas (`#/`, `#/hardware`, `#/juegos`, `#/juegos/la-forja`, `#/juegos/arcana-noir`, `#/aplicaciones`, `#/aplicaciones/mindforge`, `#/aplicaciones/wallpaper-solar`, `#/sonido`, `#/sonido/rk-61`, `#/sonido/rk-61/guia`, `#/privacidad`) y el título de cada página | `src/App.jsx`, `src/ruta.jsx` |
| Colores (rojo de marca `#880029`, gris del nombre `#e7e7e7`), tipografía y todos los estilos | `src/estilos.css` (las variables, arriba del todo) |
| Las páginas | `src/paginas/` (`Inicio`, `Teclados` (la de Hardware), `Juegos`, `LaForja`, `ArcanaNoir`, `Aplicaciones`, `MindForge`, `WallpaperSolar`, `Sonido`, `Rk61`, `Guia`, `Privacidad`) |
| Piezas comunes: cabecera, pie, botones, tarjetas, secciones, portadas, iconos, el nombre del logo | `src/componentes/` |
| El nombre «RubíKeys» (recortado del logo, sin «CANON»). Es una máscara: toma el color de donde está | `src/assets/rubikeys.png`, `componentes/Marca.jsx` |
| Fuentes (Josefin Sans e Inter, licencia OFL, dentro de la web) | `src/fuentes/` |

## Añadir una página

1. Añadir sus textos en `src/textos.js`: una sección nueva con cada texto como `{ es, en }`, y su título de pestaña en `titulos`.
2. Crear `src/paginas/MiPagina.jsx` (copiar una que se parezca; los textos con `t(TX.miPagina.algo)`).
3. Añadirla en `PAGINAS` de `src/App.jsx` con su ruta y su título (`TX.titulos.miPagina`).
4. Si va en el menú, añadirla en `secciones` de `componentes/Cabecera.jsx` (su nombre, en `TX.cabecera`).

## Idiomas

La web está en **español (es) e inglés (en)**, con traducciones hechas a mano. El idioma empieza en el del navegador (español si empieza por «es»; si no, inglés), se cambia con el botón EN/ES de la cabecera y se recuerda (`rubi.idioma` en el navegador). Hay tres tipos de contenido, cada uno en su sitio:

| Tipo | Dónde vive | Cómo se usa |
|---|---|---|
| **Textos de la web** (títulos, botones, descripciones, textos alternativos de las imágenes, títulos de pestaña) | `src/textos.js`, objeto `TX`, una sección por página | Cada texto es `{ es: '…', en: '…' }`; en el componente: `const { t } = usePrefs(); t(TX.rk61.intro)` |
| **Documentos largos** (la guía del RK-61) | Un `.md` por idioma, en la misma carpeta de `public/`: `guia.es.md` y `guia.en.md` | La página lee el del idioma activo y lo vuelve a cargar al cambiar de idioma. Las imágenes se comparten (`![…](img/NN-nombre.png)`) |
| **Datos largos** (placas, letras del disco) | `src/teclados/placas.js`, `src/disco/canciones.js` | Cada dato lleva sus propios `es` / `en` |

Reglas:

- **Los textos van siempre en `textos.js`**, no escritos dentro de los componentes. `t('Hola', 'Hello')` en línea sigue funcionando, pero solo para algo suelto de una única página; si el texto es importante o se repite, a `TX`.
- **Las claves** (lo de la izquierda, p. ej. `intro`) no se cambian: así las encuentra la página. Se cambia lo que hay entre las comillas. Un apóstrofo recto se escribe `\'` o con el tipográfico (’).
- **Textos que son una lista** (los pasos del RK-61, `taller.cosas`): un array de objetos, cada campo con su `{ es, en }`.
- **Un texto vacío en los dos idiomas** (`''`) es válido y significa «no sale» (p. ej. `hardware.laSiguienteEnEl`).
- **Guías nuevas**: `guia.es.md` y `guia.en.md` siempre juntas. Si el original se escribe en otro proyecto, copiarlo con ese nombre a la carpeta de `public/`.
- **La comprobación** (`scripts/comprobar-textos.mjs`) se ejecuta con cada `npm run build` y lo para si a algún texto le falta un idioma o a alguna guía le falta su pareja, diciendo dónde. Como el despliegue de GitHub Pages hace `npm run build`, una traducción a medias no se publica.
- **Un idioma nuevo**: añadirlo a `IDIOMAS` en el script, a `idiomaInicial` / `t` en `src/preferencias.jsx`, y rellenarlo en `textos.js` y en las guías. (Con más de dos idiomas convendría pasar `textos.js` a un archivo por idioma.)

## Publicada

En **https://firoh86.github.io** desde el 19/11/2026 (repositorio `firoh86/firoh86.github.io`, GitHub Pages).
Se publica sola con cada `git push` a `main` (`.github/workflows/deploy.yml`: construye con `npm run build` y sube `dist/`).
Para actualizarla: `git add .` · `git commit -m "…"` · `git push`, y en uno o dos minutos está en línea (pestaña Actions del repositorio).

## Pendiente

- **Hardware · la línea de placas** (`src/teclados/placas.js`, 19/11): hechas *Mondongo RBK* (prototipo) y *Mondongo RBK · Rev1*. Quedan las siguientes placas. Por cada una: en KiCad, **Exportar → STEP/GLTF** con el archivo terminado en `.glb`, «Exportar pistas, pads y vías» marcado y «Exportar zonas» sin marcar, guardado en `teclados/NN-nombre.glb`; Claude lo aligera, le pone el barniz morado y saca la miniatura. Si faltan modelos 3D en huellas iguales, Claude los copia en el `.kicad_pcb`. *Shoshin 27* (EC60, 01/12) se hizo de otra forma: desde el `.step` (tablero y componentes) más el cobre leído del `.kicad_pcb` (pads EC, pistas y vías), porque el STEP de KiCad no trae el cobre; los colores se igualaron a la LaMorra60.
- Repasar las descripciones de las placas (Rubi las afinará más adelante).
- Reorganizar las librerías de KiCad (huellas y modelos 3D) en unas generales, con una sola variable de ruta.
- Los archivos grandes de `teclados/` (los `.step` y los `.glb` sin aligerar) no se usan en la web: guardarlos fuera o borrarlos antes de subirla. Lo que usa la web está en `public/teclados/`.
- ~~Revisar las letras y sus tiempos del disco~~: hecho por Rubi el 18/11, las 7 canciones (`src/disco/canciones.js`).
- **Al acabar las letras, actualizar las descripciones de los vídeos de YouTube** con las letras corregidas (los subtítulos ya están bien; la letra de la descripción no). Las 7 letras sin tiempos, listas para pegar: `letras_youtube.txt` (sacadas de `canciones.js` el 18/11; si se vuelven a tocar, pedirle a Claude que lo regenere).
- MindForge: con cada versión nueva, actualizar `mindforgeDescarga` en `enlaces.js` (el nombre del instalador lleva la versión). Su captura (`src/assets/mindforge.jpg`) se hizo con la app en el navegador y un esquema de ejemplo.
- ~~Wallpaper Solar en Aplicaciones~~: hecho el 23/11 (Aplicaciones → Wallpaper Solar, con la simulación para probar en el navegador). **Para actualizarla** con una versión nueva: en el proyecto `wallpaper-solar`, `npm --prefix web run build:web`, y copiar lo que hay dentro de `web/dist-web/` a `public/wallpaper-solar/jugar/` (borrando antes lo que había). Con cada instalador nuevo, actualizar `wallpaperSolarDescarga` en `enlaces.js`.
- El logo usa la fuente Notera 2 (licencia solo personal): comprar la licencia comercial antes de usarlo en algo con anuncios o ventas.
- Dominio propio y GitHub Pages (ver `La_Forja_docs/diseno/hoja_de_ruta_versiones.md`). Con anuncios: página de privacidad y aviso de cookies.
- ~~La Forja jugable dentro de su página~~: hecha el 19/11 (Juegos → La Forja, «Juega en el navegador»; 3 partidas al día, sin Extras). **Para actualizarla** con una versión nueva del juego: en el proyecto del juego, `npm run build:web`, y copiar lo que hay dentro de `dist-web/` a `public/laforja/jugar/` (borrando antes lo que había).
- ~~Arcana Noir en Juegos~~: hecho el 25/11 (Juegos → Arcana Noir, con la demo jugable: hasta el segundo demonio, sin guardar nada). **Para actualizar la demo**: en el proyecto del juego, `GENERAR_DEMO.bat` (o `npm run build:demo`), y copiar `Arcana Noir/Web/ArcanaNoir_demo.html` a `public/arcana-noir/jugar/index.html`. Publicado en itch.io el 26/11 (`itchArcana` en `enlaces.js`; el botón «Consigue el juego completo» de la demo apunta a la misma página, en `src/demo.js` del juego).
- **Kit de prensa de La Forja** (propuesta 4, 19/11): una página con el logo, capturas, el tráiler, la ficha (precio, plataformas, fecha) y un texto corto para medios y creadores, todo descargable.
- **«Sobre mí / Historias del taller»** (propuesta 5, 19/11): una sección o devlog con entradas cortas de cómo nacen las placas y el juego (fotos del proceso, errores, el Mondongo, el Canon girado 15°…).
- **En el taller** (Inicio): actualizar la lista en `textos.js` (`taller.cosas`) cuando algo se acabe o empiece.
