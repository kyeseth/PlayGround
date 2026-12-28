# Flat.

A barebone first-person game set on an endless, perfectly flat checkerboard world. There is nothing to collect, nowhere to be, and no edge to reach — just walk.

## Play

Open `index.html` through any static file server, or run the project's `start.sh` and open the served URL.

No build step, no dependencies, no network requests.

## Controls

| Action | Keyboard & mouse | Touch |
| --- | --- | --- |
| Walk | `W` `A` `S` `D` or arrow keys | Left joystick |
| Look | Mouse (click **Start** to capture it; drag to look if pointer lock is unavailable) | Drag anywhere on the view |
| Run | Hold `Shift` | — |
| Jump | `Space` | **Jump** button |
| Pause | `Esc` | Pause button |
| Resume | `Enter` or **Resume** | **Resume** |

The walk is endless. Distance walked is shown in the HUD, the pause screen shows distance and time out, and it lets you restart from the centre of the world.

## How it works

- `index.html` — title screen, pause screen, HUD, and touch controls.
- `styles.css` — responsive layout, safe-area handling, touch controls, reduced-motion support.
- `game.js` — a single full-screen WebGL 2 pass that ray-casts an infinite plane with anti-aliased checker tiles, distance haze, and a procedural sky. No libraries, textures, or 3D models are used.

Desktop play captures the mouse with Pointer Lock; if that is blocked, drag-to-look takes over automatically. On touch devices the game swaps in an on-screen joystick and jump button.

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
