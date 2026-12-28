# PlayGround

<!-- omgithub:readme:start -->
## 🚀 Build, play, and remix with OMGithub

**Created using [OMGithub.com](https://go.ondev.store/).**

[![OMGithub](https://img.shields.io/badge/OMGithub-Open%20project-orange?style=for-the-badge)](https://go.ondev.store/kyeseth/PlayGround)
[![GitHub](https://img.shields.io/badge/GitHub-Source-181717?logo=github&style=for-the-badge)](https://github.com/kyeseth/PlayGround)

- 🎮 [Open the project](https://go.ondev.store/kyeseth/PlayGround).
- ✨ [Remix this project](https://go.ondev.store/kyeseth/PlayGround?remix=1).
- 💻 [Explore the source](https://github.com/kyeseth/PlayGround).
- 🛠️ [Check build runs](https://github.com/kyeseth/PlayGround/actions).
- 🐛 [Report an issue](https://github.com/kyeseth/PlayGround/issues).
- 👤 [Explore the creator's projects](https://go.ondev.store/kyeseth).
- 🌍 [Create with OMGithub](https://go.ondev.store/).
<!-- omgithub:readme:end -->

## FRENZY — Hold the Block Until Dawn

A self-contained top-down 2D survival game. Hold the intersection of Block 12 through five escalating waves of the afflicted, including Screamers, Brutes, and the Warden boss, until the convoy arrives at dawn.

Built with plain HTML, CSS, Canvas 2D, and ES modules. All artwork, animation, lighting, and audio are generated procedurally in the browser — no external media assets are required.

### Run

Serve this folder over HTTP and open it in a browser, for example:

```bash
python3 -m http.server 4173 --bind 127.0.0.1
# then open http://127.0.0.1:4173/
```

### Controls

| Action | Desktop | Mobile |
| --- | --- | --- |
| Move | `WASD` / arrow keys (hold `Shift` to sprint) | Left stick |
| Aim / fire | Mouse | Right stick |
| Switch weapon | `1` / `2` | Swap button |
| Reload | `R` | Reload button |
| Melee | Right click | Strike button |
| Dash | `Space` | Dash button |
| Molotov | `G` | Molotov button |
| Pause | `Esc` / `P` | Pause button |
| Mute | `M` | Speaker button |

### Features

- Five named waves with a full victory run, defeat flow, replay, and best-run tracking.
- Pistol and pump shotgun, melee, dash with i-frames, molotov area fire, and explosive red barrels.
- Intermission supply caches with medkits, ammo, shells, and molotovs.
- Responsive desktop and mobile HUD with touch controls and safe-area layout handling.
- Procedural world, characters, effects, and Web Audio soundtrack/SFX.
- `?debug=1` enables the in-page test harness used for automated verification.

