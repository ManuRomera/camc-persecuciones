/**
 * Lo que un jugador puede cambiar de la persecución, a través del DJ. Módulo puro (sin globals de Foundry):
 * lo comprueba `node module/model/permisos.test.mjs`.
 *
 * Los jugadores mueven motos por las franjas, tiran iniciativa, obstaculizan y añaden participantes.
 * Quitar participantes y cambiar bandos, terreno o visibilidad es cosa del DJ, como en el panel.
 */
const numero = (v, min, max, defecto) => (Number.isFinite(Number(v)) ? Math.min(max, Math.max(min, Number(v))) : defecto);

/** `describir(p)` da los datos reales del actor de un participante nuevo, o null si no existe. */
export function fundirParticipantes(actuales, propuestos, { franjasMax = 10, describir }) {
  const lista = Array.isArray(propuestos) ? propuestos.filter(p => p && typeof p === "object") : [];
  const juego = (p, base) => ({
    franja: Math.round(numero(p.franja, 1, franjasMax, base.franja ?? 1)),
    iniciativa: numero(p.iniciativa, -99, 99, base.iniciativa ?? 0),
    obstaculizadoMod: numero(p.obstaculizadoMod, 0, 6, base.obstaculizadoMod ?? 0)
  });
  const salida = actuales.map(a => {
    const p = lista.find(x => x.id === a.id);
    return p ? { ...a, ...juego(p, a) } : a;
  });
  for (const p of lista) {
    if (typeof p.id !== "string" || !/^[a-zA-Z0-9]{16}$/.test(p.id) || salida.some(x => x.id === p.id || x.actorUuid === p.actorUuid)) continue;
    const real = describir(p);
    if (real) salida.push({ id: p.id, status: [], isDriver: p.isDriver !== false, role: p.role === "pursuer" ? "pursuer" : "evader", ...real, ...juego(p, {}) });
  }
  return salida;
}
