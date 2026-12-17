// RK-61: subsección de Sonido. Sintetizador standalone + VST3 para Windows: capturas (public/rk-61/), resumen, guía de uso completa y, cuando se suba, descarga en GitHub (ENLACES.rk61 y rk61Descarga en enlaces.js).
import { usePrefs } from '../preferencias.jsx';
import { Portada, Seccion, Boton } from '../componentes/Comunes.jsx';
import { ENLACES } from '../enlaces.js';

const img = nombre => `${import.meta.env.BASE_URL}rk-61/${nombre}`;   // public/rk-61/
const captura = img('03.webp');   // Juno Pad con dos parciales analógicos
const audio = img('04.webp');     // Audio / MIDI
const presets = img('05.webp');   // menú de presets

export function Rk61() {
  const { t } = usePrefs();
  const pasos = [
    [
      t('1 · Cuatro parciales', '1 · Four partials'),
      t('Cada sonido tiene cuatro parciales. Cada uno elige su motor (Analog, Piano, FM, E.Piano, String, Modal u Organ) y tiene su propio editor.', 'Each sound has four partials. Each one picks its engine (Analog, Piano, FM, E.Piano, String, Modal or Organ) and has its own editor.'),
    ],
    [
      t('2 · Filtro y envolventes', '2 · Filter and envelopes'),
      t('Cada parcial tiene su filtro (LP24, LP12, pasa-altos, pasa-banda, notch y vocal) y sus envolventes de volumen y de filtro, además de un LFO.', 'Each partial has its own filter (LP24, LP12, high-pass, band-pass, notch and vowel) and its own volume and filter envelopes, plus an LFO.'),
    ],
    [
      t('3 · Matriz de modulación', '3 · Modulation matrix'),
      t('Conecta fuentes (velocidad, tecla, LFO, envolvente de filtro y dos macros) con destinos (corte, tono, nivel, paneo, PWM, timbre, sincronía e índice FM). Son cuatro ranuras, cada una con su cantidad.', 'Connects sources (velocity, key, LFO, filter envelope and two macros) to targets (cutoff, pitch, level, pan, PWM, timbre, sync and FM index). Four slots, each with its own amount.'),
    ],
    [
      t('4 · Voz', '4 · Voice'),
      t('32 voces en poli o en mono, con glide (siempre o legato), curvas de velocidad, pitch bend y pedal de sustain.', '32 voices in poly or mono, with glide (always or legato), velocity curves, pitch bend and sustain pedal.'),
    ],
    [
      t('5 · Efectos master', '5 · Master effects'),
      t('Leslie, chorus (o phaser y flanger), delay, reverb, EQ de tres bandas y un limitador de seguridad, en ese orden.', 'Leslie, chorus (or phaser and flanger), delay, reverb, a three-band EQ and a safety limiter, in that order.'),
    ],
    [
      t('6 · Presets', '6 · Presets'),
      t('97 presets de fábrica por categorías. Los tuyos se guardan aparte, en su propia carpeta.', '97 factory presets sorted by category. Your own are saved separately, in their own folder.'),
    ],
  ];
  return (
    <>
      <Portada etiqueta={t('Sonido · VST3 · Windows', 'Sound · VST3 · Windows')} titulo="RK-61">
        {t('Sintetizador de síntesis pura, en standalone y VST3 para Windows, hecho en C++ con JUCE. Pensado para tocar en directo con un Roland GO:KEYS 3.', 'Pure-synthesis instrument, standalone and VST3 for Windows, written in C++ with JUCE. Built for live playing with a Roland GO:KEYS 3.')}
      </Portada>

      <Seccion etiqueta={t('Así se ve', 'How it looks')} titulo={t('El sintetizador', 'The synth')}>
        <figure className="captura"><img src={captura} alt={t('Pantalla del RK-61 con dos parciales analógicos', 'RK-61 screen with two analog partials')} /></figure>
      </Seccion>

      <Seccion etiqueta={t('Estado', 'Status')} titulo={t('Terminado', 'Finished')} className="seccion--suave">
        <div className="texto">
          <p>{t('El RK-61 está terminado y listo para usar: siete motores de sonido, filtros, matriz de modulación, efectos y 97 presets de fábrica. La versión 0.1.0 es para Windows x64, en standalone y VST3.', 'The RK-61 is finished and ready to use: seven sound engines, filters, a modulation matrix, effects and 97 factory presets. Version 0.1.0 is for Windows x64, standalone and VST3.')}</p>
        </div>
      </Seccion>

      <Seccion etiqueta={t('Documentación', 'Documentation')} titulo={t('Cómo funciona', 'How it works')}>
        <div className="texto" style={{ marginBottom: '2rem' }}>
          <p>{t('El RK-61 no usa muestras: todo el sonido se genera en tiempo real. La señal sigue este camino, de principio a fin.', 'The RK-61 uses no samples: all the sound is generated in real time. The signal follows this path, from start to end.')}</p>
        </div>
        <div className="rejilla rejilla--2" style={{ marginBottom: '2.5rem' }}>
          {pasos.map(([titulo, texto]) => (
            <div key={titulo} className="rasgo">
              <h3>{titulo}</h3>
              <p>{texto}</p>
            </div>
          ))}
        </div>
        <div className="botones">
          <Boton a="/sonido/rk-61/guia" principal>{t('Leer la guía de uso completa', 'Read the full user guide')}</Boton>
        </div>
      </Seccion>

      <Seccion etiqueta={t('Uso', 'Usage')} titulo={t('Standalone y VST3', 'Standalone and VST3')} className="seccion--suave">
        <ul className="lista-ficha" style={{ marginBottom: '2rem' }}>
          <li>{t('Plataforma: Windows x64.', 'Platform: Windows x64.')}</li>
          <li>{t('Formatos: standalone y VST3.', 'Formats: standalone and VST3.')}</li>
          <li>{t('Teclado en pantalla y pantalla completa, con entrada MIDI para tu controlador.', 'On-screen keyboard and full-screen mode, with MIDI input for your controller.')}</li>
        </ul>
        <div className="rejilla rejilla--2">
          <figure className="captura"><img src={audio} alt={t('Ajustes de audio y MIDI del RK-61', 'RK-61 audio and MIDI settings')} /></figure>
          <figure className="captura"><img src={presets} alt={t('Menú de presets del RK-61', 'RK-61 preset menu')} /></figure>
        </div>
      </Seccion>

      {ENLACES.rk61Descarga || ENLACES.rk61 ? (
        <Seccion etiqueta={t('Descarga', 'Download')} titulo={t('El código y el instalador', 'The code and the installer')}>
          <div className="botones">
            {ENLACES.rk61Descarga ? <Boton href={ENLACES.rk61Descarga} icono="guardar" principal>{t('Descargar para Windows', 'Download for Windows')}</Boton> : null}
            {ENLACES.rk61 ? <Boton href={ENLACES.rk61} icono="github" principal={!ENLACES.rk61Descarga}>{t('Ver en GitHub', 'View on GitHub')}</Boton> : null}
          </div>
        </Seccion>
      ) : null}

      <Seccion>
        <div className="botones">
          <Boton a="/sonido">{t('Volver a Sonido', 'Back to Sound')}</Boton>
        </div>
      </Seccion>
    </>
  );
}
