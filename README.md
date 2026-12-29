# Flat.

A barebone first-person game set on an endless, gently rolling meadow under a slow day-and-night sky. The ground is a seamless dirt-and-leaf-litter texture scattered with pebbles, sticks and fallen leaves, and tufts of grass grow in natural clumps with worn bare patches and mossy hollows between them. Spruce groves rise from the swells, framing open views from golden morning through warm sunset, a starry moonlit night and sunrise. You walk as a visible first-person figure — jacket sleeves and hands in the lower corners whenever you carry an item, boots and trouser legs centred underfoot when you look down — with a compact six-slot hotbar that starts empty. An axe, pickaxe, knife, bow and roll of bandages wait in the clearing alongside piles of dry sticks and smooth field stones, all ready to pick up and stow in a 24-slot pack. There is no objective and no edge to reach — just walk, gather, and watch the light change.

## Play

Open `index.html` through any static file server, or run the project's `start.sh` and open the served URL.

No build step, no dependencies, no network requests.

The main menu offers **Play** (continue the current walk), **Create new world** and **Settings**. Creating a new world generates a fresh seed, regrows the spruce groves and grass clumps, resets the walk to the clearing and starts immediately. The last created world and your settings are remembered in local storage. The pause screen also opens Settings and lets you return to the main menu.

The hotbar has six slots and all of them start empty. Choosing a slot changes what the walker carries; arms only appear while a held item is equipped, so empty slots leave the view clear. Press `F`, left-click while the mouse is captured or use the **Punch** button to strike: empty hands throw alternating bare-fist jabs, while a held stick bundle, stone, log bundle, axe, pickaxe, knife or bow winds up and swings with its own 3D model. Equipping bandages and using the same action applies one to restore 25 health instead of swinging. Every spruce has 100 health and each connecting punch deals 5 damage, carving a visible dent with torn pale wood and a dark hollow into that exact spot. At zero health a jagged crack splits the lower trunk, the spruce holds for a beat, then topples away from the walker and yields 2–5 Wood Logs (1 from a sapling) straight into the pack. Bare-knuckle hits cost 2 health from the recoil. Open the inventory with `I` or the **Pack** button to see a white character model on the left and a 24-slot pack on the right. Pick a hotbar slot in the inventory row (or with `1`–`6`), then click a pack slot to swap or stow the equipped item; equipping an item brings the arms and its 3D model back.

Stick piles and stones rest on the ground throughout the forest, with a starter pile and stone just ahead of the clearing and bandages, an axe, a pickaxe, a knife and a bow a few steps beyond. Walk up to one and a **Pick up** prompt appears (or the touch **Interact** button starts to glow). Press `E`, click the prompt, or tap **Interact** to gather it; sticks, stones and logs stack up to 100 per slot, while bandages stack up to 5 per slot, filling existing stacks in the pack before opening a new slot. Bandage rolls also turn up occasionally among the forest pickups. A full pack (or full stacks with no free slot) keeps the pickup on the ground. Gathered items can be equipped into empty hotbar slots from the inventory and carry their own held models and swing motion; clicking a matching pack stack while holding the same item merges the two stacks up to that item's limit. Pairing bandages with an injury with `F`, left-click or **Punch** spends one bandage for +25 health (a full-health attempt does nothing and keeps the bandage). Stack counts appear on the hotbar, inventory slots and labels. Pickups respawn and felled trees regrow when you restart the walk or create a new world.

The HUD includes **health** and **stamina** bars in the top-left. Stamina drains while sprinting, regenerates after a short pause, and is spent on jumps; running out leaves the walker winded until it recovers a little, and a jump needs at least 12 stamina. Health drops by 2 on every bare-fist punch that connects with a tree; bandages restore 25 health each, and if health reaches zero the walker wakes back at the clearing. On touch screens, pushing the joystick fully sprints.

### Settings

- **Field of view** — 60° to 100° (default 72°), applied live to the menu preview and the walk. Running adds a small boost on top.
- **Frame rate limit** — Display default, 120, 60 or 30 fps. Lower limits update and redraw less often to save battery.
- **Graphics quality** — Auto, Low, Medium or High. Controls render resolution, anisotropic ground filtering, near-versus-far grass layers and the tree draw distance. Auto caps resolution on software rasterisers. **Reset defaults** restores 72°, display frame rate and Auto quality.

## Controls

| Action | Keyboard & mouse | Touch |
| --- | --- | --- |
| Walk | `W` `A` `S` `D` or arrow keys | Left joystick |
| Look | Mouse (click **Start** to capture it; drag to look if pointer lock is unavailable) | Drag anywhere on the view |
| Sprint (drains stamina) | Hold `Shift` while moving | Push the joystick fully while moving |
| Jump (costs 12 stamina) | `Space` | **Jump** button |
| Punch / swing | `F` or left click while the mouse is captured | **Punch** button |
| Interact / pick up | `E` (or click the on-screen prompt) | **Interact** button |
| Select item | `1`–`6`, mouse wheel, or click a slot when the cursor is free | Tap a hotbar slot |
| Inventory | `I` or **Pack** button | **Pack** button |
| Stow / swap item | Pick a hotbar slot, then click a pack slot (or press `I` / `Esc` to close) | Tap a hotbar slot in the inventory, then tap a pack slot |
| Pause | `Esc` | Pause button |
| Resume | `Enter` or **Resume** | **Resume** |

The walk is endless. Distance walked and the current time of day are shown in the HUD, the pause screen shows distance, time out and time of day, and it lets you resume, restart the current world, open settings or return to the main menu. A full day runs for five minutes of walking, starting at 07:06.

## How it works

- `index.html` — title screen, pause screen, inventory dialog with the white character model and 24-slot pack, HUD with the six-slot hotbar, and touch controls.
- `styles.css` — responsive layout for desktop and touch, compact hotbar and inventory styling, safe-area handling, touch controls, reduced-motion support.
- `game.js` — WebGL 2 renderer. A shared cycle state advances the sun and moon along a twelve-hour arc and samples a sky/light palette keyed by the sun's elevation. A procedural sky with sun halo, moon disc, twilit horizon band and twinkling stars is drawn first, then a camera-centred terrain mesh raised by a shared analytic height field (two long swells and a small ripple, about ±1.7 m) so the ground, grass, trees and camera all stay rooted to the same surface. The ground shader mixes dirt, leaf litter, mossy lush patches, worn bare earth, slope light and distance haze. Spruce trees are instanced meshes scattered deterministically in world-anchored cells around the camera. Each has a flared bare lower trunk and a crown of individual drooping boughs arranged in loose, asymmetric whorls; the boughs sample a runtime-painted needle-spray atlas (woody stems, fanned branchlets, combed needles and ragged alpha-cut edges) on crossed cards for volume from every angle. Their fragment shader adds distance-faded furrowed bark, deep inner-crown shading, sunlit olive tips and backlit translucency, and their lighting follows the same moving key and ambient light. Grass is drawn as instanced 3D blades: each layer is a tile of tufts built once at start-up (and rebuilt for a new world seed), repeated in whole periods around the camera and faded out before it wraps, so the meadow is world-anchored and endless. Blades bend, taper and sway in the wind, with shader-driven tip translucency when looking toward the key light. Sky, haze, ground, grass and trees all read the same palette and directional glow, so the scene transitions together from dawn to night. A seed-derived layout reshuffles tree cells, forest field offsets, grass clump offsets and grass instance seeds, while the ground's lush patches read the same offsets through uniforms so ground and tufts always agree. Spruce trunks are finely tessellated along the lower stem and carry up to eight per-instance punch wounds plus a felling state in their vertex stream, displacing the bark inward into a real concave dent and shading it with splintered fresh wood around a dark hollow. When a tree reaches zero health the fragment shader opens a jagged dark fracture with pale splintered edges around the lower trunk and up its stem, while the vertex shader pivots the whole tree about its ground-level base on a hinge axis away from the walker and fades out wind sway; on impact the fallen trunk lies for a short while before clearing and logs are added to the pack. The walker is a small instanced rounded-box rig lit by the same key and ambient palette. Arms and held items are anchored in view space so they stay in the lower corners through any pitch, FOV or aspect ratio, and they only render while a hotbar slot holds an item; legs stay centred under the camera and are solved with two-bone IK against the rolling ground so the feet stay planted through the stride, then tuck for jumps. Only the limbs are drawn — the torso is left out so looking down gives a clear view of the legs. The loadout, 24-slot pack and swap logic drive the hotbar icons, inventory view and held 3D models, including the curved bow stave and cord, the wrapped bandage roll and the hand tools resting in the clearing. Bandages cap at five per stack and are applied through the strike action to restore health. A lighting post-process renders the world into an offscreen colour target, builds a quarter-resolution light buffer of soft highlight bloom and radial sun shafts (occluded by trees and terrain), then composites it over the frame with a blended filmic highlight roll-off, cool-shadow / warm-highlight split tone, a soft vignette and dithering tied to the day-night cycle. Stick piles, stones and occasional bandage rolls are generated deterministically per world cell from a seed-derived pickup seed, kept clear of trunks and the spawn clearing, and rendered with the same lit-and-fogged body shader alongside the starter sticks, stone, bandages, axe, pickaxe, knife and bow around the clearing; every pickup is removed from the world once gathered into the pack. Settings drive the camera FOV, the `requestAnimationFrame` draw limiter, render-resolution caps, anisotropy, grass-layer selection and tree fade distance; the main menu, pause screen, inventory and settings dialog share one state machine with keyboard and touch focus handling.
- `textures/ground.png` — a seamless 1024×1024 ground texture (dirt, fallen leaves, gravel and sticks), tiled with mipmaps and anisotropic filtering (or a negative LOD bias on software renderers) and broken up by slow colour drift.

No libraries or 3D models are used. Desktop play captures the mouse with Pointer Lock; if that is blocked, drag-to-look takes over automatically. On touch devices the game swaps in an on-screen joystick, jump, punch and interact buttons. On software rasterisers (llvmpipe, SwiftShader) the backing resolution is capped and anisotropic filtering is skipped to keep the walk fluid; the wind, head bob and limb gait are stilled when reduced motion is requested.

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
