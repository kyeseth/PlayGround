# Flat.

A barebone first-person game set on an endless, gently rolling meadow. The ground is a seamless dirt-and-leaf-litter texture scattered with pebbles, sticks and fallen leaves, and tufts of grass grow in natural clumps with worn bare patches and mossy hollows between them. Spruce groves rise from the swells, framing open views and a low sun. There is nothing to collect, nowhere to be, and no edge to reach — just walk.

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
- `game.js` — WebGL 2 renderer. A procedural sky and sun are drawn first, then a camera-centred terrain mesh raised by a shared analytic height field (two long swells and a small ripple, about ±1.7 m) so the ground, grass, trees and camera all stay rooted to the same surface. The ground shader mixes dirt, leaf litter, mossy lush patches, worn bare earth, slope light and distance haze. Spruce trees are low-poly instanced meshes scattered deterministically in world-anchored cells around the camera, with solid trunks, billowing bough tiers and a breeze in the crown. Grass is drawn as instanced 3D blades: each layer is a tile of tufts built once at start-up, repeated in whole periods around the camera and faded out before it wraps, so the meadow is world-anchored and endless. Blades bend, taper and sway in the wind.
- `textures/ground.png` — a seamless 1024×1024 ground texture (dirt, fallen leaves, gravel and sticks), tiled with mipmaps and anisotropic filtering (or a negative LOD bias on software renderers) and broken up by slow colour drift.

No libraries or 3D models are used. Desktop play captures the mouse with Pointer Lock; if that is blocked, drag-to-look takes over automatically. On touch devices the game swaps in an on-screen joystick and jump button. On software rasterisers (llvmpipe, SwiftShader) the backing resolution is capped and anisotropic filtering is skipped to keep the walk fluid; the wind is stilled when reduced motion is requested.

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
