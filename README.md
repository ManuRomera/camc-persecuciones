<p align="center">
  <img src="docs/img/banner.png" alt="Cuervos de Asgard MC · Control visual de persecuciones" width="100%">
</p>

# Cuervos de Asgard MC · Control Visual de Persecuciones para Foundry VTT

<p align="center">
  <a href="https://github.com/ManuRomera"><img alt="Manu Romera · Digital RPG Design" src="https://raw.githubusercontent.com/ManuRomera/ManuRomera/main/badges/mr-firma.svg" height="28"></a>
  <a href="https://github.com/ManuRomera/camc-persecuciones/releases/latest"><img alt="Latest release" src="https://img.shields.io/github/v/release/ManuRomera/camc-persecuciones?include_prereleases&style=for-the-badge&color=e0752b&label=release"></a>
  <a href="https://foundryvtt.com"><img alt="Foundry VTT V13" src="https://img.shields.io/badge/Foundry%20VTT-V13-57d8c8?style=for-the-badge"></a>
  <a href="https://github.com/ManuRomera/camc-persecuciones/releases"><img alt="Downloads" src="https://raw.githubusercontent.com/ManuRomera/ManuRomera/main/badges/descargas/camc-persecuciones.svg"></a>
  <img alt="System" src="https://img.shields.io/badge/system-cuervos%20de%20asgard-2b3245?style=for-the-badge">
</p>

> **Módulo Oficial para Foundry VTT v13.** Diseñado específicamente para integrarse con el sistema [Cuervos de Asgard Motor Club](https://github.com/ManuRomera/cuervos-de-asgard-mc). Permite controlar visualmente en pantalla las persecuciones de vehículos según el reglamento oficial del manual de juego.

Módulo nativo que añade una **Pista Táctica Nórdico-Motera** de 10 franjas con **Runas Elder Futhark**, consolas heroicas de tirada de dados, barra de fases de turno (Iniciativa, Declaración, Movimiento, Maniobra) y vinculación bidireccional entre Piloto y Moto con consumo automático de Maniobrabilidad y Daño de Estructura.

---

## Así se ve

<p align="center">
  <img src="docs/img/persecucion.png" alt="Pista nórdico-motera de 10 franjas con perseguidos y perseguidores" width="100%">
</p>

## ⚡ Instalación directa en Foundry VTT

En Foundry VTT ve a **Configuración → Módulos de juego → Instalar módulo** y pega esta URL en **URL del Manifiesto**:

```text
https://raw.githubusercontent.com/ManuRomera/camc-persecuciones/main/module.json
```

Foundry descargará e instalará el módulo automáticamente desde la última versión publicada y te notificará cuando haya actualizaciones.

---

## 🏆 Características principales

- **Pista Táctica Rúnica (Franjas 1 a 10)**:
  - Visualización horizontal de la carretera y yermos con runas Elder Futhark (`ᚠ Fehu` a `ᛖ Ehwaz / Valhalla`).
  - Posicionamiento en tiempo real de fichas de Cuervos a la Fuga (*Perseguidos* - resplandor cyber cyan) y la Amenaza (*Perseguidores* - resplandor cobre sanguíneo).
  - Zona de huida automática en la Franja 10.

- **Integración Multicanal en la Interfaz de Foundry VTT v13**:
  - **Barra de Herramientas de Escena** (izquierda): Categoría nativa dedicada `Persecuciones` 🏁.
  - **Combat Tracker** (panel lateral derecho): Botón `🏁 Control de Persecución` integrado en la cabecera.
  - **Ajustes del Módulo**: Registro formal en *Configuración de la partida*.
  - **Cabecera de Hojas de Personaje y Moto**: Botón directo `🏁 Persecución` junto a los controles de ventana.
  - **Atajo de Teclado**: `Alt + P` para alternar la visibilidad.

- **Difusión Multijugador Sincronizada**:
  - El Director de Juego dispone del botón **`📢 Mostrar a Todos`** para desplegar automáticamente la pantalla táctica en todos los jugadores conectados a la sesión.

- **Secuencia de Fases de Turno Guiada**:
  - `[ ᛏ 1. INICIATIVA ]` ➔ `[ ᚱ 2. DECLARACIÓN (Orden Inverso) ]` ➔ `[ ⚡ 3. MOVIMIENTO (Todos tiran) ]` ➔ `[ ⚔️ 4. MANIOBRAS Y ATAQUES ]`.

- **Vinculación Nativa Piloto ↔ Moto**:
  - Detecta automáticamente la moto vinculada (`system.mount.uuid`).
  - Muestra la **Barra de Estructura HP de la Moto**, **Bonificador de Maniobrabilidad (+X)** y la alerta **`⚠️ DAÑO GRAVE`** (-3 a todas las tiradas si la estructura cae al 50% o menos).

- **Automatización Completa de Reglas de `CONFIG.CAMC.persecucion`**:
  - **Movimiento**: *Cambiar de posición* (+0 Mod, avanza 1/2 franjas), *Mantener posición* (sin tirada), *Obstaculizar* (+2 Mod, impone +3/+6 a perseguidores), *Quemar rueda* (+4 Mod, avanza 2/3 franjas).
  - **Maniobras**: *Embestir*, *Arrollar*, *Sacar de la carretera*, *Evadirse*, *Atacar directo*, *Atacar estabilizando* y *Chocar directamente*.
  - Lanzamiento de dados 3D nativos y descuento directo de daño en Estructura de moto o Salud de personajes.

---

## 📊 Compatibilidad

| Módulo | Foundry VTT mínimo | Foundry VTT verificado | Sistema requerido |
|---|---|---|---|
| **v1.0.7** | **v13** | **v13.351** | **`cuervos-de-asgard-mc` v1.3.0+** |

---

## 🔗 Repositorio, Releases y Manifiesto

- **Manifest URL (para instalar en Foundry)**:
  ```text
  https://raw.githubusercontent.com/ManuRomera/camc-persecuciones/main/module.json
  ```
- **Repositorio GitHub**: [https://github.com/ManuRomera/camc-persecuciones](https://github.com/ManuRomera/camc-persecuciones)
- **Últimas Releases**: [https://github.com/ManuRomera/camc-persecuciones/releases](https://github.com/ManuRomera/camc-persecuciones/releases)

---

## 👥 Autoría y comunidad

Módulo desarrollado por **Manu Romera**, miembro de **Bruma's Rol**, diseñado para potenciar las partidas de **Cuervos de Asgard Motor Club** (Premio HazRol 2025 al *Mejor Juego de Rol Original en Castellano*).

---

## ⚖️ Aviso legal

Este paquete es un módulo complementario no oficial para uso en Foundry VTT.

## Licencia · License

[MIT](LICENSE) © Manu Romera. El logotipo MR queda fuera.

[MIT](LICENSE) © Manu Romera. The MR logo is not covered.

---

<p align="center">
  <a href="https://github.com/ManuRomera">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/ManuRomera/ManuRomera/main/brand/MR_09_Monograma_Marfil_Transparente.png">
      <img src="https://raw.githubusercontent.com/ManuRomera/ManuRomera/main/brand/MR_10_Monograma_Negro_Transparente.png" alt="MR · Manu Romera" height="56">
    </picture>
  </a><br>
  <sub>Hecho por <a href="https://github.com/ManuRomera"><b>Manu Romera</b></a> · Digital RPG Design</sub>
</p>
