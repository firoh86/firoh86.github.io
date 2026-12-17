// Inicio: quién es Rubi y qué hace, con la entrada a cada sección (en un carrusel con flechas a los lados), lo que tiene entre manos (En el taller) y el apoyo.
import { Children, useEffect, useRef, useState } from 'react';
import { usePrefs } from '../preferencias.jsx';
import { ENLACES } from '../enlaces.js';
import { Marca } from '../componentes/Marca.jsx';
import { Caja, Seccion, Tarjeta, Boton } from '../componentes/Comunes.jsx';
import tarjetaForja from '../assets/la-forja-tarjeta.jpg';
import captura from '../assets/mindforge.jpg';
import teclado from '../assets/teclados-tarjeta.jpg';
import { TX } from '../textos.js';

const rk61 = `${import.meta.env.BASE_URL}rk-61/01.webp`;   // miniatura del RK-61: public/rk-61/01.webp

/** Cuántas tarjetas caben: 3 en pantallas anchas, 1 en móvil. */
function useVisibles() {
  const consulta = '(min-width: 800px)';
  const [ancho, setAncho] = useState(() => matchMedia(consulta).matches);
  useEffect(() => {
    const m = matchMedia(consulta), f = () => setAncho(m.matches);
    m.addEventListener('change', f);
    return () => m.removeEventListener('change', f);
  }, []);
  return ancho ? 3 : 1;
}

const HUECO = '1.25rem', DURACION = 450;   // separación entre tarjetas y duración del giro (ms)

/**
 * Carrusel infinito, como una rueda: muestra 3 tarjetas a la vez y las flechas las desplazan con una animación.
 * Hay tres copias de la fila seguidas; al acabar cada giro se vuelve en silencio a la copia del medio, así parece infinito.
 * Como todas las tarjetas están siempre en la fila, la altura del bloque es la de la más alta y no cambia al girar.
 */
function Carrusel({ children }) {
  const { t } = usePrefs();
  const tarjetas = Children.toArray(children);
  const n = tarjetas.length, visibles = Math.min(useVisibles(), n);
  const [pos, setPos] = useState(n);          // primera tarjeta visible, contando sobre las 3 copias (la del medio: n..2n-1)
  const [anima, setAnima] = useState(false);
  const temporizador = useRef(0);
  useEffect(() => () => clearTimeout(temporizador.current), []);
  const mover = dir => {
    clearTimeout(temporizador.current);
    setAnima(true);
    setPos(p => Math.min(Math.max(p + dir, 1), 3 * n - visibles - 1));
    temporizador.current = setTimeout(() => {          // acabado el giro: salto sin animación a la copia del medio
      setAnima(false);
      setPos(p => ((p % n) + n) % n + n);
    }, DURACION);
  };
  const flecha = (dir, aria) => (
    <button type="button" className="boton-icono" onClick={() => mover(dir)} aria-label={aria}
      style={{ width: '2.5rem', height: '2.5rem', fontSize: '1.5rem', lineHeight: 1 }}>{dir < 0 ? '‹' : '›'}</button>
  );
  const ancho = `calc((100% - ${(visibles - 1)} * ${HUECO}) / ${visibles})`;
  return (
    <div className="carrusel">
      {n > visibles ? (
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '.5rem', marginBottom: '1rem' }}>
          {flecha(-1, t('Anterior', 'Previous'))}
          {flecha(1, t('Siguiente', 'Next'))}
        </div>
      ) : null}
      <div style={{ overflow: 'hidden', padding: '.5rem 0', margin: '-.5rem 0' }}>
        <div style={{
          display: 'flex', gap: HUECO, width: '100%',
          transform: `translateX(calc(${-pos} * (100% + ${HUECO}) / ${visibles}))`,
          transition: anima ? `transform ${DURACION}ms cubic-bezier(.45, 0, .2, 1)` : 'none',
        }}>
          {[0, 1, 2].flatMap(copia => tarjetas.map((c, i) => {
            const k = copia * n + i, visible = k >= pos && k < pos + visibles;
            return (
              <div key={copia + '-' + c.key} ref={el => { if (el) el.inert = !visible; }}
                style={{ flex: `0 0 ${ancho}`, display: 'flex' }}>{c}</div>
            );
          }))}
        </div>
      </div>
    </div>
  );
}

export function Inicio() {
  const { t } = usePrefs();
  return (
    <>
      <header className="portada portada--inicio">
        <Caja>
          <h1 className="visualmente-oculto">Rubi</h1>
          <Marca alto="clamp(4.5rem, 14vw, 9.5rem)" color="var(--sobre-marca)" className="marca--portada" />
          <p className="portada-texto">{t(TX.inicio.tecladosJuegosYAplicaciones)}</p>
        </Caja>
      </header>

      <Seccion etiqueta={t(TX.inicio.queHago)} titulo={t(TX.inicio.tresTalleresUnaMisma)}>
        <Carrusel>
          <Tarjeta a="/hardware" imagen={teclado} etiqueta="Hardware" titulo={t(TX.inicio.tecladosMecanicos)}
            accion={t(TX.inicio.verLosTeclados)}>
            {t(TX.inicio.tecladosPersonalizadosDistribucionCarcasa)}
          </Tarjeta>
          <Tarjeta a="/juegos" imagen={tarjetaForja} etiqueta={t(TX.inicio.videojuegos)} titulo={t(TX.inicio.juegos)}
            accion={t(TX.inicio.verLosJuegos)}>
            {t(TX.inicio.juegosPequenosYCuidados)}
          </Tarjeta>
          <Tarjeta a="/aplicaciones" imagen={captura} etiqueta="Software" titulo={t(TX.inicio.aplicaciones)}
            accion={t(TX.inicio.verLasAplicaciones)}>
            {t(TX.inicio.aplicacionesDeEscritorioPara)}
          </Tarjeta>
          <Tarjeta a="/sonido" imagen={rk61} etiqueta={t('Audio', 'Audio')} titulo={t('Sonido', 'Sound')}
            accion={t('Ver los proyectos de sonido', 'See the sound projects')}>
            {t('Sintetizadores y herramientas de sonido, empezando por el RK-61.', 'Synthesizers and sound tools, starting with the RK-61.')}
          </Tarjeta>
        </Carrusel>
      </Seccion>

      {TX.taller.cosas.length ? (
        <Seccion etiqueta={t(TX.taller.etiqueta)} titulo={t(TX.taller.titulo)} className="seccion--suave">
          <ul className="taller">
            {TX.taller.cosas.map(c => (
              <li key={c.titulo.es} className="taller-cosa">
                <span className="taller-brasa" aria-hidden="true" />
                <div><h3>{t(c.titulo)}</h3><p>{t(c.texto)}</p></div>
              </li>
            ))}
          </ul>
        </Seccion>
      ) : null}

      <Seccion etiqueta={t(TX.inicio.sobreMi)} titulo={t(TX.inicio.holaSoyRubi)}>
        <div className="texto">
          <p>{t(TX.inicio.programoSobreTodoCon)}</p>
          <p>{t(TX.inicio.estaWebReuneTodo)}</p>
        </div>
        {ENLACES.github || ENLACES.instagram ? (
          <div className="botones">
            {ENLACES.github ? <Boton href={ENLACES.github} icono="github">{t(TX.inicio.miCodigoEnGithub)}</Boton> : null}
            {ENLACES.instagram ? <Boton href={ENLACES.instagram} icono="instagram">{t(TX.inicio.instagram)}</Boton> : null}
          </div>
        ) : null}
      </Seccion>

      {ENLACES.donar ? (
        <Seccion etiqueta={t(TX.inicio.apoyo)} titulo={t(TX.inicio.teGustaLoQue)} className="seccion--suave">
          <div className="texto"><p>{t(TX.inicio.siQuieresEcharUna)}</p></div>
          <div className="botones"><Boton href={ENLACES.donar} icono="corazon" principal>{t(TX.inicio.apoyar)}</Boton></div>
        </Seccion>
      ) : null}
    </>
  );
}
