// Sonido: la sección de música y sonido. De momento, el sintetizador RK-61 (en desarrollo).
import { usePrefs } from '../preferencias.jsx';
import { Portada, Seccion, Tarjeta } from '../componentes/Comunes.jsx';

const rk61 = `${import.meta.env.BASE_URL}rk-61/01.webp`;   // miniatura: public/rk-61/01.webp

export function Sonido() {
  const { t } = usePrefs();
  return (
    <>
      <Portada etiqueta="Audio" titulo={t('Sonido', 'Sound')}>
        {t('Instrumentos y herramientas de sonido hechos a mano, empezando por el RK-61.', 'Hand-made instruments and sound tools, starting with the RK-61.')}
      </Portada>

      <Seccion etiqueta={t('Proyectos', 'Projects')} titulo={t('Lo que hay en marcha', 'What is in progress')}>
        <div className="rejilla rejilla--2">
          <Tarjeta a="/sonido/rk-61" imagen={rk61} etiqueta="VST3 · Standalone" titulo="RK-61"
            accion={t('Conocer el sintetizador', 'Learn about the synth')}>
            {t('Sintetizador de síntesis pura para Windows, pensado para tocar en directo. Está en desarrollo.', 'Pure-synthesis instrument for Windows, built for live playing. Still in development.')}
          </Tarjeta>
          <div className="tarjeta tarjeta--vacia" aria-hidden="true">
            <p className="etiqueta">{t('Próximamente', 'Coming soon')}</p>
            <p>{t('Más sonido en camino.', 'More sound on the way.')}</p>
          </div>
        </div>
      </Seccion>
    </>
  );
}
