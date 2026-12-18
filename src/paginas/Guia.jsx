// Guía de uso del RK-61. Lee public/rk-61/guia de uso/guia.es.md o guia.en.md según el idioma de la web, y lo muestra: si editas el .md, la página cambia sola.
// Para añadir otra guía: guia.<idioma>.md en la misma carpeta (siempre las dos, es y en: `npm run comprobar` avisa si falta una).
// Las notas «📷 Captura NN» del .md son para ti y no salen en la web.
import { useEffect, useState } from 'react';
import { usePrefs } from '../preferencias.jsx';
import { Portada, Seccion, Boton } from '../componentes/Comunes.jsx';
import { TX } from '../textos.js';

const CARPETA = `${import.meta.env.BASE_URL}rk-61/guia%20de%20uso/`;   // public/rk-61/guia de uso/: el .md y sus capturas
const MD = { es: CARPETA + 'guia.es.md', en: CARPETA + 'guia.en.md' };   // una guía por idioma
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
  '29-guardar-preset.png': 443, '30-menu-user.png': 364, '31-vst3-daw.png': 1253, '32-midi-learn-activo.png': 147,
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
  const out = [], indice = [];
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
      const nivel = m[1].length, Tag = ['h2', 'h3', 'h4'][nivel - 2];
      const id = 'g' + out.length;                  // para saltar a este título desde el índice
      if (nivel <= 3) indice.push({ id, nivel, texto: m[2].replace(/[*`]/g, '') });
      out.push(<Tag key={k()} id={id} style={{ scrollMarginTop: '5.5rem' }} className={nivel === 2 ? 'titulo-seccion' : undefined}>{enLinea(m[2])}</Tag>);
      i++; continue;
    }

    if (/^-{3,}$/.test(s)) { i++; continue; }      // los «---» del .md se ignoran: cada sección ya empieza con su título grande

    if ((m = s.match(/^!\[([^\]]*)\]\(img\/([^)]+)\)$/))) {
      // Solo se ajusta el ancho: el de la imagen ampliado un 40 % (las capturas son pequeñas), centrado y sin pasar del ancho del texto.
      // Las de ventana completa (más de 1000 px) ocupan todo el ancho. La altura sale sola, con la misma proporción.
      {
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
  return { nodos: out, indice };
}

/** Índice flotante: un botón fijo abajo a la derecha que abre la lista de secciones; marca la que estás leyendo y salta a la que pulses. */
function Indice({ indice }) {
  const { t } = usePrefs();
  const [abierto, setAbierto] = useState(false);
  const [activa, setActiva] = useState(indice[0] ? indice[0].id : '');
  useEffect(() => {
    let pendiente = false;
    const calcular = () => {
      pendiente = false;
      let id = indice[0] ? indice[0].id : '';
      for (const e of indice) {
        const el = document.getElementById(e.id);
        if (el && el.getBoundingClientRect().top <= 140) id = e.id; else break;
      }
      setActiva(id);
    };
    const alMover = () => { if (!pendiente) { pendiente = true; requestAnimationFrame(calcular); } };
    calcular();
    addEventListener('scroll', alMover, { passive: true });
    return () => removeEventListener('scroll', alMover);
  }, [indice]);
  useEffect(() => {
    const esc = e => { if (e.key === 'Escape') setAbierto(false); };
    addEventListener('keydown', esc);
    return () => removeEventListener('keydown', esc);
  }, []);
  const ir = id => {                                // no se usa href="#…": la web navega con la almohadilla
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setAbierto(false);
  };
  // Se muestran todos los títulos de nivel 2 y, debajo del que estás leyendo, sus apartados.
  let h2Activo = '', h2Actual = '';
  for (const e of indice) { if (e.nivel === 2) h2Actual = e.id; if (e.id === activa) { h2Activo = h2Actual; break; } }
  h2Actual = '';
  const visibles = indice.filter(e => { if (e.nivel === 2) { h2Actual = e.id; return true; } return h2Actual === h2Activo; });
  return (
    <>
      {abierto ? (
        <nav aria-label={t(TX.guiaRk61.indiceGuia)}
          style={{ position: 'fixed', right: '1rem', bottom: '4.75rem', zIndex: 20, width: 'min(21rem, calc(100vw - 2rem))', maxHeight: '65vh', overflowY: 'auto',
            background: 'var(--superficie)', color: 'var(--texto)', border: '1px solid var(--linea)', borderRadius: 'var(--radio)', boxShadow: 'var(--sombra)', padding: '.5rem' }}>
          {visibles.map(e => (
            <button key={e.id} type="button" onClick={() => ir(e.id)} aria-current={e.id === activa ? 'true' : undefined}
              style={{ display: 'block', width: '100%', textAlign: 'left', cursor: 'pointer', border: 0, borderRadius: '8px', font: 'inherit',
                fontSize: e.nivel === 2 ? '.95rem' : '.85rem', fontWeight: e.nivel === 2 ? 600 : 400,
                padding: e.nivel === 2 ? '.5rem .7rem' : '.3rem .7rem .3rem 1.6rem',
                background: e.id === activa ? 'var(--fondo-suave)' : 'transparent',
                color: e.id === activa ? 'var(--acento)' : e.nivel === 2 ? 'var(--texto)' : 'var(--texto-suave)' }}>
              {e.texto}
            </button>
          ))}
        </nav>
      ) : null}
      <button type="button" onClick={() => setAbierto(a => !a)} aria-expanded={abierto}
        style={{ position: 'fixed', right: '1rem', bottom: '1rem', zIndex: 20, cursor: 'pointer', font: 'inherit', fontWeight: 600, fontSize: '.95rem',
          padding: '.7rem 1.1rem', borderRadius: '999px', border: '1px solid var(--linea)', background: 'var(--marca)', color: 'var(--sobre-marca)', boxShadow: 'var(--sombra)' }}>
        {abierto ? t(TX.guiaRk61.cerrar) : t(TX.guiaRk61.indice)}
      </button>
    </>
  );
}

export function Guia() {
  const { t, idioma } = usePrefs();
  const [contenido, setContenido] = useState(null);
  const [fallo, setFallo] = useState(false);
  useEffect(() => {
    let vigente = true;                             // si cambias de idioma a media carga, se ignora la respuesta anterior
    setContenido(null);
    setFallo(false);
    fetch(MD[idioma] || MD.es)
      .then(r => { if (!r.ok) throw new Error(r.status); return r.text(); })
      .then(md => { if (vigente) setContenido(convertir(md)); })
      .catch(() => { if (vigente) setFallo(true); });
    return () => { vigente = false; };
  }, [idioma]);
  return (
    <>
      <Portada etiqueta={t(TX.guiaRk61.etiqueta)} titulo={t(TX.guiaRk61.titulo)}>
        {t(TX.guiaRk61.intro)}
      </Portada>

      <Seccion>
        {fallo
          ? <p>{t(TX.guiaRk61.fallo)}</p>
          : contenido
            ? <><div className="texto guia">{contenido.nodos}</div><Indice indice={contenido.indice} /></>
            : <p>{t(TX.guiaRk61.cargando)}</p>}
      </Seccion>

      <Seccion>
        <div className="botones"><Boton a="/sonido/rk-61">{t(TX.guiaRk61.volver)}</Boton></div>
      </Seccion>
    </>
  );
}
