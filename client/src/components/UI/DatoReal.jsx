/** Recuadro "En la vida real": un dato de energía con su fuente (ver utils/datosEnergia). */
export function DatoReal({ dato, titulo = 'En la vida real', className = '' }) {
  if (!dato) return null;
  return (
    <aside className={`rounded-[var(--r-md)] bg-surface-2 p-3 text-left ${className}`}>
      <p className="text-sm font-semibold text-ink">{titulo}</p>
      <p className="mt-1 text-sm leading-relaxed text-ink-soft">{dato.texto}</p>
      <a
        href={dato.url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-1 inline-block py-1 text-xs text-ink-soft underline underline-offset-2"
      >
        Fuente: {dato.fuente}
      </a>
    </aside>
  );
}

export default DatoReal;
