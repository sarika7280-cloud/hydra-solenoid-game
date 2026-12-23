# Hydra Solenoid

A futuristic, turn-based tactical strategy game built with vanilla HTML, CSS, JavaScript, and Canvas. Command your fleet through a braided aqueduct map with animated water channels, glowing relay nodes, and movement-blocking pink lock gates.

## Run locally

Open `index.html` in a modern browser. No build step, package install, or server is required. The fonts load from Google Fonts; system fallbacks are provided.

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
- In **Attack** mode, click a hostile ship in range to fire once per turn.
- In **Guard** mode, sacrifice the selected ship's turn to protect its hull.
- Click or keyboard-focus a glowing solenoid node to route **25 energy** on its first pulse. Pulses stun hostiles within two tiles for one enemy phase and cool down for two turns; time them before ending your turn. Node pins still register during cooldown.
- Select a pink pin-lock gate to view its node code and beat. Enter one correct pin on each consecutive beat; **PERFECT** or **GOOD** hits build a combo, while missed beats or wrong pins reset the chain. Later gates speed up.
- End your turn to let the hostile fleet move and attack.
- Capture both signal relays to complete the mission.
- Keyboard shortcuts: **M** Move, **A** Attack, **G** Guard, **Enter** End turn.
