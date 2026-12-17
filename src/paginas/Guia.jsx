// Guía de uso del RK-61. Lee public/rk-61/GUIA_DE_USO.md y lo muestra en la web: si editas el .md, la página cambia sola.
// Las notas «📷 Captura NN» del .md son para ti y no salen en la web; la captura 31 (VST3 en el DAW) queda fuera hasta que exista.
import { useEffect, useState } from 'react';
import { usePrefs } from '../preferencias.jsx';
import { Portada, Seccion, Boton } from '../componentes/Comunes.jsx';

const CARPETA = `${import.meta.env.BASE_URL}rk-61/guia%20de%20uso/`;   // public/rk-61/guia de uso/: el .md y sus capturas
const MD = CARPETA + 'GUIA_DE_USO.md';
const IMG = CARPETA;

// Ancho real (px) de cada captura de public/rk-61/guia de uso/. Si cambias una imagen por otra de otro tamaño, actualiza su número.
const AMPLIAR = 1.4;
const ANCHOS = {
  '01-vista-general.png': 1313, '02-barra-superior.png': 1309, '03-menu-presets.png': 456, '04-selector-parciales.png': 1307,
  '05-menu-parcial.png': 1307, '06-motor-analog.png': 327, '07-filtro-visor.png': 301, '08-envolventes.png': 649,
  '09-motor-piano.png': 324, '10-motor-fm.png': 648, '11-motor-epiano.png': 322, '12-motor-string.png': 321,
  '13-motor-modal.png': 317, '14-motor-organ.png': 648, '15-lfo.png': 323, '16-matriz-mod.png': 417,
  '17-macros-play.png': 455, '18-master-fx.png': 431, '19-chorus-modos.png': 215, '20-leslie.png': 307,
  '21-cadena-senal.png': 2400, '22-audio-midi.png': 505, '23-audio-asio.png': 484, '24-teclado-pantalla.png': 1298,
  '25-teclado-octavas.png': 185, '26-pantalla-completa.png': 1920, '27-barra-estado.png': 1296, '28-midi-learn-menu.png': 276,
  '29-guardar-preset.png': 443, '30-menu-user.png': 364, '32-midi-learn-activo.png': 147,
};

/** Negrita, cursiva, código y enlaces dentro de una línea. */
function enLinea(texto) {
  return texto.split(/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\)|\*[^*\s][^*]*\*)/g).map((p, i) => {
    let m;
    if (!p) return null;
    if ((m = p.match(/^\*\*(.+)\*\*$/))) return <strong key={i}>{m[1]}</strong>;
    if ((m = p.match(/^`(.+)`$/))) return <code key={i}>{m[1]}</code>;
    if ((m = p.match(/^\[([^\]]+)\]\(([^)]+)\)$/))) {
      return /^https?:/.test(m[2])
        ? <a key={i} href={m[2]} target="_blank" rel="noopener noreferrer">{m[1]}</a>
        : <span key={i}>{m[1]}</span>;   // enlaces a archivos del proyecto (p. ej. CONTROLADORES_MIDI.md): solo texto
    }
    if ((m = p.match(/^\*(.+)\*$/))) return <em key={i}>{m[1]}</em>;
    return <span key={i}>{p}</span>;
  });
}

/** Convierte el markdown de la guía en elementos de React. */
function convertir(md) {
  const L = md.replace(/<!--[\s\S]*?-->/g, '').split('\n');
  const out = [];
  const k = () => 'b' + out.length;
  let i = 0;
  while (i < L.length) {
    const s = L[i].trim();
    let m;
    if (!s) { i++; continue; }

    if (s.startsWith('```')) {                     // bloques de código; el diagrama mermaid se omite (la captura 21 lo sustituye)
      const lenguaje = s.slice(3).trim(), cod = [];
      i++;
      while (i < L.length && !L[i].trim().startsWith('```')) cod.push(L[i++]);
      i++;
      if (lenguaje !== 'mermaid') out.push(<pre key={k()}><code>{cod.join('\n')}</code></pre>);
      continue;
    }

    if (/^#\s/.test(s)) { i++; continue; }        // el título principal ya está en la portada

    if ((m = s.match(/^(#{2,4})\s+(.*)$/))) {
      const Tag = ['h2', 'h3', 'h4'][m[1].length - 2];
      out.push(<Tag key={k()} className={m[1].length === 2 ? 'titulo-seccion' : undefined}>{enLinea(m[2])}</Tag>);
      i++; continue;
    }

    if (/^-{3,}$/.test(s)) { out.push(<hr key={k()} />); i++; continue; }

    if ((m = s.match(/^!\[([^\]]*)\]\(img\/([^)]+)\)$/))) {
      // Solo se ajusta el ancho: el de la imagen ampliado un 40 % (las capturas son pequeñas), centrado y sin pasar del ancho del texto.
      // Las de ventana completa (más de 1000 px) ocupan todo el ancho. La altura sale sola, con la misma proporción.
      if (!m[2].startsWith('31-')) {
        const nat = ANCHOS[m[2]], ancho = !nat || nat > 1000 ? '100%' : `min(${Math.round(nat * AMPLIAR)}px, 100%)`;
        out.push(
          <figure key={k()} className="captura" style={{ width: ancho, margin: '1.75rem auto' }}>
            <img src={IMG + m[2]} alt={m[1]} loading="lazy" style={{ display: 'block', width: '100%', height: 'auto' }} />
          </figure>
        );
      }
      i++; continue;
    }

    if (s.startsWith('>')) {                       // citas: las notas de captura se descartan, el resto es una nota
      const cita = [];
      while (i < L.length && L[i].trim().startsWith('>')) cita.push(L[i++].trim().replace(/^>\s?/, ''));
      const texto = cita.join(' ');
      if (!texto.startsWith('📷')) out.push(<p key={k()} className="nota">{enLinea(texto)}</p>);
      continue;
    }

    if (s.startsWith('|') && i + 1 < L.length && /^\|[\s:|-]+\|?$/.test(L[i + 1].trim())) {
      const filas = [];
      while (i < L.length && L[i].trim().startsWith('|')) {
        if (!/^\|[\s:|-]+\|?$/.test(L[i].trim())) {
          filas.push(L[i].trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map(c => c.trim()));
        }
        i++;
      }
      const [cab, ...cuerpo] = filas;
      out.push(
        <div key={k()} className="guia-tabla" style={{ overflowX: 'auto', margin: '1.5rem 0' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead><tr>{cab.map((c, j) => <th key={j} style={{ textAlign: 'left', padding: '.4rem .6rem', borderBottom: '1px solid currentColor' }}>{enLinea(c)}</th>)}</tr></thead>
            <tbody>{cuerpo.map((f, r) => <tr key={r}>{f.map((c, j) => <td key={j} style={{ padding: '.4rem .6rem', verticalAlign: 'top', borderBottom: '1px solid rgba(128,128,128,.25)' }}>{enLinea(c)}</td>)}</tr>)}</tbody>
          </table>
        </div>
      );
      continue;
    }

    if (/^- /.test(s)) {
      const items = [];
      while (i < L.length && /^\s*- /.test(L[i])) items.push(L[i++].trim().slice(2));
      out.push(<ul key={k()}>{items.map((x, j) => <li key={j}>{enLinea(x)}</li>)}</ul>);
      continue;
    }

    if (/^\d+\. /.test(s)) {
      const items = [];
      while (i < L.length && /^\s*\d+\. /.test(L[i])) items.push(L[i++].trim().replace(/^\d+\.\s/, ''));
      out.push(<ol key={k()}>{items.map((x, j) => <li key={j}>{enLinea(x)}</li>)}</ol>);
      continue;
    }

    const parrafo = [];
    while (i < L.length && L[i].trim() && !/^(#|>|\||!\[|```|- |\d+\. |-{3,})/.test(L[i].trim())) parrafo.push(L[i++].trim());
    if (!parrafo.length) { i++; continue; }        // línea que no encaja en nada: se salta
    out.push(<p key={k()}>{enLinea(parrafo.join(' '))}</p>);
  }
  return out;
}

export function Guia() {
  const { t, idioma } = usePrefs();
  const [contenido, setContenido] = useState(null);
  const [fallo, setFallo] = useState(false);
  useEffect(() => {
    fetch(MD)
      .then(r => { if (!r.ok) throw new Error(r.status); return r.text(); })
      .then(md => setContenido(convertir(md)))
      .catch(() => setFallo(true));
  }, []);
  return (
    <>
      <Portada etiqueta={t('Sonido · RK-61', 'Sound · RK-61')} titulo={t('Guía de uso', 'User guide')}>
        {t('Cómo se usa el RK-61: los parciales, los motores, la modulación, los efectos, el audio, los presets y el MIDI.', 'How to use the RK-61: partials, engines, modulation, effects, audio, presets and MIDI.')}
      </Portada>

      <Seccion>
        {idioma === 'en' ? <p className="nota">{'The guide is in Spanish for now.'}</p> : null}
        {fallo
          ? <p>{t('No se pudo cargar la guía.', 'The guide could not be loaded.')}</p>
          : contenido
            ? <div className="texto guia">{contenido}</div>
            : <p>{t('Cargando la guía…', 'Loading the guide…')}</p>}
      </Seccion>

      <Seccion>
        <div className="botones"><Boton a="/sonido/rk-61">{t('Volver al RK-61', 'Back to the RK-61')}</Boton></div>
      </Seccion>
    </>
  );
}
