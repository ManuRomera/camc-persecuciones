import { fundirParticipantes } from "./permisos.mjs";

/**
 * Modelo de Estado Global para Persecuciones en Cuervos de Asgard MC.
 * Sin forzado de fases, con eliminación completa y ordenación por iniciativa.
 */
export class ChaseState {
  static SETTING_KEY = "activeChaseState";
  static MODULE_ID = "camc-persecuciones";

  static FRANJA_RUNES = [
    { num: 1, rune: "ᚠ", name: "Fehu", label: "Origen" },
    { num: 2, rune: "ᚢ", name: "Uruz", label: "Fuerza" },
    { num: 3, rune: "ᚦ", name: "Thurisaz", label: "Desafío" },
    { num: 4, rune: "ᚨ", name: "Ansuz", label: "Aliento" },
    { num: 5, rune: "ᚱ", name: "Raidho", label: "La Carrera" },
    { num: 6, rune: "ᚲ", name: "Kenaz", label: "Fuego" },
    { num: 7, rune: "ᚷ", name: "Gebo", label: "Pacto" },
    { num: 8, rune: "ᚹ", name: "Wunjo", label: "Victoria" },
    { num: 9, rune: "ᚺ", name: "Hagalaz", label: "Tormenta" },
    { num: 10, rune: "ᛖ", name: "Ehwaz", label: "Valhalla / Huida" }
  ];

  static get() {
    const raw = game.settings.get(this.MODULE_ID, this.SETTING_KEY);
    return this.normalize(raw);
  }

  static normalize(data) {
    const defaultState = {
      active: false,
      title: "ᚱ PERSECUCIÓN EN LAS LLANURAS YERMAS ᛏ",
      terreno: "media",       // facil(8), media(10), desafiante(13), dificil(16), muy_dificil(20)
      visibilidad: "normal",   // normal(+0), mala(+2), pesima(+4)
      franjasMax: 10,
      turno: 1,
      participants: []
    };

    if (!data || typeof data !== "object") return defaultState;

    const merged = foundry.utils.mergeObject(defaultState, data, { inplace: false });
    merged.participants = Array.isArray(merged.participants) ? merged.participants : [];
    return merged;
  }

  /** Reduce lo que pide un jugador a lo que el panel le deja hacer. */
  static cambiosDeJugador(changes) {
    const { participants, franjasMax } = this.get();
    const cambios = {};
    if (changes?.active === true) cambios.active = true;
    if (Array.isArray(changes?.participants)) {
      const actorDe = uuid => {
        const doc = typeof uuid === "string" && uuid ? fromUuidSync(uuid) : null;
        const actor = doc?.actor ?? doc;
        return actor instanceof Actor && !actor.pack ? actor : null;
      };
      cambios.participants = fundirParticipantes(participants, changes.participants, {
        franjasMax,
        describir: p => {
          const actor = actorDe(p.actorUuid);
          const moto = actorDe(p.mountUuid);
          if (!actor) return null;
          const esMoto = moto?.type === "moto";
          const visto = esMoto && p.type === "moto" ? moto : actor;   // si se añadió la moto, manda su nombre
          return { actorUuid: p.actorUuid, mountUuid: esMoto ? p.mountUuid : null, name: visto.name, img: visto.img || "icons/svg/mystery-man.svg", type: visto.type };
        }
      });
    }
    return cambios;
  }

  static async update(changes, { broadcast = true, showToAll = false } = {}) {
    if (!game.user.isGM) {
      game.socket.emit(`module.${this.MODULE_ID}`, {
        type: "UPDATE_CHASE_STATE",
        changes,
        showToAll
      });
      return;
    }

    const current = this.get();
    const updated = foundry.utils.mergeObject(current, changes, { inplace: false });

    // Ordenar automáticamente por iniciativa descendente si hay tiradas
    if (updated.participants && updated.participants.length > 1) {
      updated.participants.sort((a, b) => (Number(b.iniciativa) || 0) - (Number(a.iniciativa) || 0));
    }

    await game.settings.set(this.MODULE_ID, this.SETTING_KEY, updated);

    if (broadcast) {
      game.socket.emit(`module.${this.MODULE_ID}`, {
        type: showToAll ? "OPEN_CHASE_HUD_ALL" : "REFRESH_CHASE_HUD",
        state: updated
      });
      Hooks.callAll("camcChaseStateChanged", updated);
    }

    return updated;
  }

  /**
   * Finaliza y elimina la persecución actual por completo.
   */
  static async clearChase() {
    if (!game.user.isGM) {
      game.socket.emit(`module.${this.MODULE_ID}`, { type: "CLEAR_CHASE" });
      return;
    }

    const resetState = {
      active: false,
      title: "ᚱ PERSECUCIÓN EN LAS LLANURAS YERMAS ᛏ",
      terreno: "media",
      visibilidad: "normal",
      franjasMax: 10,
      turno: 1,
      participants: []
    };

    await game.settings.set(this.MODULE_ID, this.SETTING_KEY, resetState);
    game.socket.emit(`module.${this.MODULE_ID}`, { type: "REFRESH_CHASE_HUD", state: resetState });
    Hooks.callAll("camcChaseStateChanged", resetState);
    return resetState;
  }

  static async showToAllPlayers() {
    await this.update({ active: true }, { broadcast: true, showToAll: true });
  }

  static async addParticipant({ actor, role = "evader", franja = 1, isDriver = true }) {
    if (!actor) return;
    const current = this.get();

    const actorUuid = actor.uuid || actor.id;
    if (current.participants.some(p => p.actorUuid === actorUuid)) {
      ui.notifications.info(`${actor.name} ya está en la persecución.`);
      return;
    }

    let mountUuid = null;
    let pilotUuid = null;

    if (actor.type === "moto") {
      mountUuid = actorUuid;
      pilotUuid = actor.system?.reglas?.piloto_uuid || game.actors?.find(a => a.system?.mount?.uuid === actorUuid)?.uuid || null;
    } else {
      pilotUuid = actorUuid;
      mountUuid = actor.system?.mount?.uuid || actor.system?.vehiculo?.uuid || null;
    }

    const newParticipant = {
      id: foundry.utils.randomID(),
      actorUuid: pilotUuid || actorUuid,
      mountUuid: mountUuid,
      name: actor.name,
      img: actor.img || "icons/svg/mystery-man.svg",
      type: actor.type,
      role: role,
      franja: Math.clamp(Number(franja) || 1, 1, current.franjasMax),
      isDriver: Boolean(isDriver),
      status: [],
      iniciativa: Number(actor.system?.combate?.iniciativa ?? 0),
      obstaculizadoMod: 0
    };

    current.participants.push(newParticipant);
    await this.update({ active: true, participants: current.participants }, { broadcast: true, showToAll: true });
    ui.notifications.success(`ᚱ ${actor.name} se une a la persecución en la Franja ${newParticipant.franja}.`);
  }

  static async removeParticipant(participantId) {
    const current = this.get();
    const filtered = current.participants.filter(p => p.id !== participantId);
    await this.update({ participants: filtered });
  }

  static async setParticipantFranja(participantId, deltaOrValue, { absolute = false } = {}) {
    const current = this.get();
    const p = current.participants.find(x => x.id === participantId);
    if (!p) return;

    if (absolute) {
      p.franja = Math.clamp(Number(deltaOrValue), 1, current.franjasMax);
    } else {
      p.franja = Math.clamp(p.franja + Number(deltaOrValue), 1, current.franjasMax);
    }

    await this.update({ participants: current.participants });
  }

  static getBaseDifficulty(state = null) {
    const s = state || this.get();
    const config = CONFIG.CAMC?.persecucion;

    const terrainItem = config?.terrenos?.find(t => t.key === s.terreno || String(t.dificultad) === String(s.terreno));
    const visibItem = config?.visibilidad?.find(v => v.key === s.visibilidad || String(v.mod) === String(s.visibilidad));

    const terrainDiff = terrainItem ? terrainItem.dificultad : 10;
    const visibMod = visibItem ? visibItem.mod : 0;

    return terrainDiff + visibMod;
  }
}
