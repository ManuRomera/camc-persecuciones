import assert from "node:assert/strict";
import { fundirParticipantes } from "./permisos.mjs";

const actuales = [{ id: "a".repeat(16), actorUuid: "Actor.a", name: "Ana", role: "evader", franja: 2, iniciativa: 0, obstaculizadoMod: 0 }];
const describir = p => (p.actorUuid === "Actor.b" ? { actorUuid: "Actor.b", mountUuid: null, name: "Bruno", img: "b.webp", type: "personaje" } : null);
const f = p => fundirParticipantes(actuales, p, { describir });

// Mover sí; cambiar de bando, nombre o actor, no; la franja no se sale del tablero.
assert.deepEqual(f([{ ...actuales[0], franja: 99, role: "pursuer", name: "<b>x</b>", actorUuid: "Actor.z" }]), [{ ...actuales[0], franja: 10 }]);
// Quitar participantes no surte efecto.
assert.deepEqual(f([]), actuales);
assert.deepEqual(f("texto"), actuales);
// Añadir: los datos salen del actor real; un actor inexistente se descarta.
const [, nuevo] = f([{ id: "b".repeat(16), actorUuid: "Actor.b", name: "Falso", role: "pursuer", franja: 1 }]);
assert.equal(nuevo.name, "Bruno");
assert.equal(nuevo.role, "pursuer");
assert.equal(f([{ id: "c".repeat(16), actorUuid: "Actor.nadie" }]).length, 1);
console.log("permisos: correcto");
