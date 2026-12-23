# Hydra Solenoid

A futuristic, turn-based tactical strategy game built with vanilla HTML, CSS, JavaScript, and Canvas. Command your fleet through a braided aqueduct map with flowing channels that pulse through slow expansion and contraction cycles, shimmering current highlights, glowing relay nodes, movement-blocking pink lock gates, and silted floodgates.

## Run locally

Open `index.html` in a modern browser. No build step, package install, or server is required. The fonts load from Google Fonts; system fallbacks are provided.

## Mission selection

The launch menu offers **Beginner — The Quiet Crossing** and **Tactical — The Last Signal**, each with a difficulty label and briefing. From the active game, use **Mission Select** to switch between them; the **Deluge** challenge remains available from its in-game button.

## Levels

- **Beginner — The Quiet Crossing:** a calm, enemy- and EMP-free aqueduct with two silted floodgates, three short pin codes, slow forgiving beats, and an interactive guide. Use **Next Hint** to cycle tips; the guide advances as gates open and relays are captured.
- **Tactical — The Last Signal:** the original mission with hostile ships, four silted floodgates, linked solenoid circuitry, two optional branch routes, and periodic EMP interference. Its lower bypass has a synchronized gate that requires two linked nodes within one beat window; the relay objective is unchanged.
- **Deluge — The Drowned Circuit:** a harder mission with four hostile ships, six linked solenoids, five gates, three active floodgates, and EMP discharges every three turns. Floodgates warn one turn before surging; active tiles block movement and deal one hull damage to ships caught there. Surges alternate with warning turns.

Switching levels restarts the current mission. Tactical retains its four-turn EMP cadence, optional routes, and synchronized lock.

## Objective timer and mission results

Each mission has a real-time objective countdown: **15 minutes** for Beginner, **10 minutes** for Tactical, and **8 minutes** for Deluge. It pauses while the mission selector is open. Capture both relays to win; losing the entire fleet or running out of time ends the mission in defeat. The result screen shows the final score and time used, with options to replay or select another mission.

Use **↻ Restart** or press **R** at any time for an immediate restart of the current mission. Restarting resets its timer and all mission progress.

## Project structure

```text
hydra-solenoid/
├── index.html        # Game interface and semantic layout
├── styles.css        # Theme, panels, and responsive layouts
├── src/
│   └── main.js       # Canvas rendering, game state, and turn-based controls
└── README.md
```

## Controls

- Select a fleet ship from the left panel or the map.
- In **Move** mode, click a highlighted tile to reposition. Terrain and ships block movement.
- Silted floodgates are impassable terrain and can bury nodes beneath the silt. A buried node cannot pulse or enter a gate code until repositioned. Drag a node to an open tile or focus it and use the arrow keys to move it one tile at a time; nodes cannot be placed on obstacles, ships, relays, or gates.
- In **Attack** mode, click a hostile ship in range to fire once per turn.
- In **Guard** mode, sacrifice the selected ship's turn to protect its hull.
- Click or keyboard-focus a glowing solenoid node to route **25 energy** on its first pulse. Pulses stun hostiles within two tiles for one enemy phase and cool down for two turns; time them before ending your turn. Node pins still register during cooldown.
- Select a pink pin-lock gate to view its node code and beat. Enter one correct pin on each consecutive beat; **PERFECT** or **GOOD** hits build a combo, while missed beats or wrong pins reset the chain. Later Tactical gates speed up.
- Earn score for pin hits (**100** for PERFECT, **60** for GOOD, plus **20** per combo step after the first, capped at **200** bonus), first-time node activations (**25**), each hostile stunned by a pulse (**40**), relay captures (**200**), and attacks (**50** for a hit, **150** for a neutralization). Completing a mission grants a one-time level reward: **500** Beginner, **1,000** Tactical, or **1,500** Deluge points. Score and pulse accuracy reset when you restart or switch missions.
- The score panel shows your current combo and pulse accuracy. Accuracy measures timing only: it is the share of all pin inputs rated **GOOD** or **PERFECT**. Early and late inputs count as attempts but not accurate hits; even a wrong-code input counts as accurate if its timing is in a GOOD or PERFECT window.
- The solenoid network links nodes in both levels; pulsing a node sends a visible signal along its links to active neighbors.
- In Tactical, the two side-channel bypasses are optional; opening their locks clears those grid tiles but is not required to capture both relays. The synchronized bypass requires both displayed nodes to hit during the same beat window.
- In Tactical, an EMP warning appears one turn before each four-turn discharge. It disables the most recently used solenoid for two turns; watch the highlighted node and its EMP cooldown badge.
- In Deluge, marked floodgate tiles are safe during their warning turn. Move ships off them before the next turn, when the surge blocks the tiles and damages any ships still caught there. The most recently used solenoid is also targeted by an EMP every three turns.
- In Beginner, follow the guide beside your fleet and use **Next Hint** for another tip. The level selector offers training, the original Tactical mission, and the Deluge challenge.
- End your turn to let the hostile fleet move and attack.
- Capture both signal relays to complete the mission.
- The objective timer is real time and pauses in the mission selector. Use **↻ Restart** or **R** to restart the current mission instantly.
- Keyboard shortcuts: **M** Move, **A** Attack, **G** Guard, **R** Restart, **Enter** End turn.
