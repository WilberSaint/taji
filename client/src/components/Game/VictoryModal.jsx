import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Home, RotateCcw, Check, Minus, Handshake } from 'lucide-react';
import confetti from 'canvas-confetti';
import Modal from '../UI/Modal';
import Button from '../UI/Button';
import Avatar from '../UI/Avatar';
import DatoReal from '../UI/DatoReal';
import { datoAlAzar } from '../../utils/datosEnergia';
import { leerEstadisticas, porcentajeVictorias } from '../../utils/estadisticas';

const ENERGIAS = [
  { tipo: 'solar', etiqueta: 'Solar', cvar: '--solar' },
  { tipo: 'eolica', etiqueta: 'Eólica', cvar: '--wind' },
  { tipo: 'hidroelectrica', etiqueta: 'Hidro', cvar: '--hydro' },
  { tipo: 'geotermica', etiqueta: 'Geo', cvar: '--geo' },
];

/* Antes las etiquetas salían de ENERGY_NAMES recortado a 5 letras y se leía
   "EÓLIC" y "GEOTÉ". Estos nombres cortos ya caben enteros. */

function ResumenRed({ board, titulo, apagado = false }) {
  if (!board) return null;
  const completas = ENERGIAS.filter(({ tipo }) => !!board[tipo]?.plant).length;

  return (
    <div>
      <p className="mb-2 flex items-center justify-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-faint">
        {titulo}
        <span className="rounded-full px-1.5 py-0.5" style={{ background: 'var(--surface-2)' }}>
          {completas}/4
        </span>
      </p>
      <div className="grid grid-cols-4 gap-2">
        {ENERGIAS.map(({ tipo, etiqueta, cvar }) => {
          const activa = !!board[tipo]?.plant;
          return (
            <div
              key={tipo}
              className="flex flex-col items-center gap-1 rounded-[var(--r-md)] border p-2 text-center"
              style={{
                background: activa && !apagado ? `color-mix(in srgb, var(${cvar}) 14%, transparent)` : 'var(--surface-2)',
                borderColor: activa && !apagado ? `color-mix(in srgb, var(${cvar}) 45%, transparent)` : 'var(--line)',
                opacity: apagado ? 0.75 : 1,
              }}
            >
              <span
                className="text-[10px] font-mono font-semibold uppercase tracking-wider"
                style={{ color: activa ? `var(${cvar})` : 'var(--ink-faint)' }}
              >
                {etiqueta}
              </span>
              {activa ? <Check size={16} /> : <Minus size={16} className="opacity-50" />}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/** Cómo va este dispositivo. No se muestra en la primera partida. */
function MarcadorPartidas({ abierto }) {
  const [est, setEst] = useState(null);

  useEffect(() => {
    if (abierto) setEst(leerEstadisticas());
  }, [abierto]);

  if (!est || est.jugadas < 2) return null;

  return (
    <div className="mt-6 flex items-center justify-center gap-4 rounded-[var(--r-md)] border px-4 py-2.5 text-sm"
         style={{ borderColor: 'var(--line)', background: 'var(--surface-2)' }}>
      <span className="text-ink-soft">
        En este dispositivo llevas{' '}
        <strong style={{ color: 'var(--success)' }}>{est.victorias}</strong>
        {' de '}
        <strong>{est.jugadas}</strong>
        {' ('}{porcentajeVictorias(est)}%{')'}
      </span>
      {est.rachaActual > 1 && (
        <span className="rounded-full px-2 py-0.5 font-mono text-xs font-bold"
              style={{ background: 'var(--solar-soft)', color: 'var(--solar)' }}>
          racha de {est.rachaActual}
        </span>
      )}
    </div>
  );
}

export function VictoryModal({ isOpen, winner, onClose, onNewGame, isWinner, miTablero, fin }) {
  // Un dato distinto cada vez que termina una partida (no en cada render)
  const [dato, setDato] = useState(null);
  useEffect(() => {
    if (isOpen) setDato(datoAlAzar());
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || !isWinner || fin?.empate) return;

    const end = Date.now() + 2200;
    let raf;
    const frame = () => {
      confetti({
        particleCount: 2,
        spread: 75,
        angle: 90,
        origin: { x: 0.5, y: 0.25 },
        colors: ['#DF9A34', '#4F9FD2', '#3B9668', '#C55C3C'],
      });
      if (Date.now() < end) raf = requestAnimationFrame(frame);
    };
    frame();
    return () => raf && cancelAnimationFrame(raf);
  }, [isOpen, isWinner, fin?.empate]);

  /* Ganar y perder eran la misma tarjeta con otro título y otro ícono: se
     sentían igual. Ahora cada una tiene su franja de color arriba, su
     contenido y su remate. */
  return (
    <Modal isOpen={isOpen} onClose={onClose} size="lg" closeOnBackdrop={false} showClose={false}>
      <div className="text-center">
        {/* Franja de color: es lo primero que se ve y ya dice cómo te fue */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="mx-auto mb-5 h-1.5 w-full rounded-full"
          style={{
            background: isWinner
              ? 'linear-gradient(90deg, var(--solar), var(--success), var(--accent-bright))'
              : 'var(--line-strong)',
          }}
        />

        {fin?.empate ? (
          <>
            {/* Nadie llegó a las cuatro plantas y se acabaron las cartas. No
                es victoria ni derrota, y decirlo así es más honesto que
                inventar un desempate. */}
            <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 18, delay: 0.1 }}
              className="mx-auto mb-4 grid h-20 w-20 place-items-center rounded-full"
              style={{ background: 'var(--surface-2)', color: 'var(--ink-soft)' }}
            >
              <Handshake size={38} />
            </motion.div>

            <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-faint">
              Se acabaron las cartas
            </p>
            <h2 className="mt-1 font-display text-3xl font-extrabold tracking-tight">
              Empate
            </h2>
            <p className="mx-auto mt-2 max-w-sm text-sm text-ink-soft">
              Nadie completó las cuatro fuentes y ya no queda una sola carta
              por repartir. Van empatados en plantas sanas
              {fin.empatados?.length ? `: ${fin.empatados.map((p) => p.name).join(', ')}` : ''}.
            </p>

            {miTablero && (
              <div className="mt-6">
                <ResumenRed board={miTablero} titulo="Tu red" />
              </div>
            )}
          </>
        ) : isWinner ? (
          <>
            <motion.div
              initial={{ scale: 0.5, rotate: -12, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 220, damping: 14, delay: 0.1 }}
              className="mx-auto mb-4 grid h-20 w-20 place-items-center rounded-full"
              style={{ background: 'var(--success-soft)', color: 'var(--success)' }}
            >
              <Trophy size={40} />
            </motion.div>

            <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-faint">
              Completaste tu red
            </p>
            <h2 className="mt-1 font-display text-4xl font-extrabold tracking-tight">
              ¡Victoria!
            </h2>
            <p className="mx-auto mt-2 max-w-sm text-sm text-ink-soft">
              {fin?.porAgotamiento
                ? 'Se acabaron las cartas y quedaste con más plantas sanas que nadie. Tu comunidad es la que mejor aguantó.'
                : 'Solar, eólica, hidroeléctrica y geotérmica funcionando a la vez, sin un solo riesgo encima. Tu comunidad quedó con luz.'}
            </p>

            <div className="mt-6">
              <ResumenRed board={winner?.board} titulo="Tu red" />
            </div>
          </>
        ) : (
          <>
            {/* Al perder lo importante es QUIÉN ganó y QUÉ TAN CERCA quedaste.
                Por eso manda el avatar del ganador y se enseñan las dos redes,
                no solo la suya: así la derrota dice algo. */}
            <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 18, delay: 0.1 }}
              className="mx-auto mb-3 grid h-20 w-20 place-items-center rounded-full border-2"
              style={{ background: 'var(--surface-2)', borderColor: 'var(--line-strong)' }}
            >
              <Avatar id={winner?.avatar} size={44} />
            </motion.div>

            <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-faint">
              Fin de la partida
            </p>
            <h2 className="mt-1 font-display text-3xl font-extrabold tracking-tight">
              Ganó {winner?.name || 'otro jugador'}
            </h2>
            <p className="mx-auto mt-2 max-w-sm text-sm text-ink-soft">
              {fin?.porAgotamiento
                ? 'Se acabaron las cartas y quedó con más plantas sanas que nadie. En la próxima, no dejes que se te aparquen las cartas en el tablero.'
                : 'Conectó las cuatro fuentes sin riesgos antes que tú. En la próxima, guarda un mantenimiento para cuando te ataquen.'}
            </p>

            <div className="mt-6 space-y-4">
              <ResumenRed board={winner?.board} titulo={`Red de ${winner?.name || 'quien ganó'}`} />
              {miTablero && <ResumenRed board={miTablero} titulo="Tu red" apagado />}
            </div>
          </>
        )}

        {/* Marcador del dispositivo. Se lee al abrir el modal, no al montarlo
            en cada render: para entonces el resultado de esta partida ya
            quedó apuntado (lo hace el escucha de victoria en useSocket). */}
        <MarcadorPartidas abierto={isOpen} />

        <DatoReal dato={dato} titulo="Para llevarte de esta partida" className="mt-6" />

        <div className="mt-7 flex gap-3">
          <Button variant="secondary" fullWidth onClick={onClose} icon={<Home size={18} />}>
            Volver al lobby
          </Button>
          {onNewGame && (
            <Button fullWidth onClick={onNewGame} icon={<RotateCcw size={18} />}>
              Revancha
            </Button>
          )}
        </div>
      </div>
    </Modal>
  );
}

export default VictoryModal;
