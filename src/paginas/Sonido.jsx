// Sonido: la sección de música y sonido. De momento, el sintetizador RK-61. Los textos están en src/textos.js (TX.sonido).
import { usePrefs } from '../preferencias.jsx';
import { Portada, Seccion, Tarjeta } from '../componentes/Comunes.jsx';
import { TX } from '../textos.js';

const rk61 = `${import.meta.env.BASE_URL}rk-61/01.webp`;   // miniatura: public/rk-61/01.webp

export function Sonido() {
  const { t } = usePrefs();
  const X = TX.sonido;
  return (
    <>
      <Portada etiqueta={t(X.etiqueta)} titulo={t(X.titulo)}>
        {t(X.intro)}
      </Portada>

      <Seccion etiqueta={t(X.proyectos)} titulo={t(X.queSuene)}>
        <div className="rejilla rejilla--2">
          <Tarjeta a="/sonido/rk-61" imagen={rk61} etiqueta={t(X.rk61Etiqueta)} titulo="RK-61"
            accion={t(X.rk61Accion)}>
            {t(X.rk61Texto)}
          </Tarjeta>
          <div className="tarjeta tarjeta--vacia" aria-hidden="true">
            <p className="etiqueta">{t(X.proximamente)}</p>
            <p>{t(X.otras)}</p>
          </div>
        </div>
      </Seccion>
    </>
  );
}
