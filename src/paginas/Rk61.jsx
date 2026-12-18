// RK-61: subsección de Sonido. Sintetizador standalone + VST3 para Windows: capturas (public/rk-61/), resumen, guía de uso completa y, cuando se suba, descarga en GitHub (ENLACES.rk61 y rk61Descarga en enlaces.js).
// Los textos están en src/textos.js (TX.rk61).
import { usePrefs } from '../preferencias.jsx';
import { Portada, Seccion, Boton } from '../componentes/Comunes.jsx';
import { ENLACES } from '../enlaces.js';
import { TX } from '../textos.js';

const img = nombre => `${import.meta.env.BASE_URL}rk-61/${nombre}`;   // public/rk-61/
const captura = img('03.webp');   // Juno Pad con dos parciales analógicos
const audio = img('04.webp');     // Audio / MIDI
const presets = img('05.webp');   // menú de presets

export function Rk61() {
  const { t } = usePrefs();
  const X = TX.rk61;
  return (
    <>
      <Portada etiqueta={t(X.etiqueta)} titulo="RK-61">
        {t(X.intro)}
      </Portada>

      <Seccion etiqueta={t(X.asiSeVe)} titulo={t(X.sintetizador)}>
        <figure className="captura"><img src={captura} alt={t(X.altCaptura)} /></figure>
      </Seccion>

      <Seccion etiqueta={t(X.estado)} titulo={t(X.terminado)} className="seccion--suave">
        <div className="texto">
          <p>{t(X.textoEstado)}</p>
        </div>
      </Seccion>

      <Seccion etiqueta={t(X.documentacion)} titulo={t(X.comoFunciona)}>
        <div className="texto" style={{ marginBottom: '2rem' }}>
          <p>{t(X.textoFunciona)}</p>
        </div>
        <div className="rejilla rejilla--2" style={{ marginBottom: '2.5rem' }}>
          {X.pasos.map((paso, i) => (
            <div key={i} className="rasgo">
              <h3>{t(paso.titulo)}</h3>
              <p>{t(paso.texto)}</p>
            </div>
          ))}
        </div>
        <div className="botones">
          <Boton a="/sonido/rk-61/guia" principal>{t(X.leerGuia)}</Boton>
        </div>
      </Seccion>

      <Seccion etiqueta={t(X.uso)} titulo={t(X.standaloneVst3)} className="seccion--suave">
        <ul className="lista-ficha" style={{ marginBottom: '2rem' }}>
          <li>{t(X.plataforma)}</li>
          <li>{t(X.formatos)}</li>
          <li>{t(X.tecladoPantalla)}</li>
        </ul>
        <div className="rejilla rejilla--2">
          <figure className="captura"><img src={audio} alt={t(X.altAudio)} /></figure>
          <figure className="captura"><img src={presets} alt={t(X.altPresets)} /></figure>
        </div>
      </Seccion>

      {ENLACES.rk61Descarga || ENLACES.rk61 ? (
        <Seccion etiqueta={t(X.descarga)} titulo={t(X.codigoInstalador)}>
          <div className="botones">
            {ENLACES.rk61Descarga ? <Boton href={ENLACES.rk61Descarga} icono="guardar" principal>{t(X.descargarWindows)}</Boton> : null}
            {ENLACES.rk61 ? <Boton href={ENLACES.rk61} icono="github" principal={!ENLACES.rk61Descarga}>{t(X.verGithub)}</Boton> : null}
          </div>
        </Seccion>
      ) : null}

      <Seccion>
        <div className="botones">
          <Boton a="/sonido">{t(X.volverSonido)}</Boton>
        </div>
      </Seccion>
    </>
  );
}
