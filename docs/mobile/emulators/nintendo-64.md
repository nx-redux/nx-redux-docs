# Nintendo 64

Nintendo 64 games run on the bundled **Mupen64Plus-Next** core.

| | Mupen64Plus-Next |
| --- | --- |
| Folder | `Roms/Nintendo 64 (N64)/` |
| Saves | `Saves/N64/` |
| BIOS | Not needed |
| [File types](index.md) | `n64` `z64` `v64` (also inside a zip or 7z) |

- **Graphics API** can switch a game to Vulkan. See
  [Graphics API](index.md#graphics-api).

## Controls

<figure class="nx-phone" markdown>
![Super Mario 64 on the Fold's cover screen, with the Nintendo 64 pad skin: A, B, the C buttons and Z](../../assets/screenshots/mobile/pad-n64.webp){ .nx-phone__screen }
![](../../assets/landing/mobile/zfold8.webp){ .nx-phone__frame }
</figure>

The Nintendo 64 maps a controller **by the printed letter**, like every
Nintendo console: the button printed `A` is the N64's `A`.

| Controller | Nintendo 64 |
| --- | --- |
| `A`, `B` | `A`, `B` |
| `X` | C-Left |
| `Y` | C-Down |
| `L1`, `R1` | `L`, `R` |
| `L2` | `Z` |
| `START` | `START` |
| Left stick | Analog stick |
| Right stick | The C buttons |
| `R2`, `SELECT` | Nothing |

- The on-screen pad is the Nintendo 64 [pad skin](../controls.md#pad-skins):
  `A`, `B`, the four C buttons, `L`, `R`, `Z` and `START`. It has no
  `SELECT`.
- Where the layout has room for only one of them, the pad shows the analog
  stick, and **D-PAD** / **STICK** switches between it and the d-pad.
- `MENU`, or `SELECT` + `START`, still opens the
  [in-game menu](../in-game-menu.md).

### Button Mapping

To move a Nintendo 64 button to another key, use **Options → Controls →
Button Mapping**. The rows are `A`, `B`, **C-Up**, **C-Down**, **C-Left**,
**C-Right**, `L`, `R` and `Z`.

**C-Up** and **C-Right** start on **None**: the right stick gives all four C
buttons, as the dimmed **C buttons** row says. On a controller without a
right stick, or if you'd rather press a key, give them one.

??? info "More detail"
    - `R2`, `L3` and `R3` do nothing by default, so they are free to take a C
      button. A trigger works as well as any other key.
    - Give **C-Up** or **C-Right** a key another button uses, and that button
      goes to **None**. **Reset to default** puts every row back.
    - See [Button Mapping](../controls.md#button-mapping) for where to find
      the page and how to bind a key.

## Rumble

Rumble is off out of the box: the controller holds the Controller Pak (for
saves) instead. To turn it on:

1. Open [Emulator Settings](../emulator-settings.md) for the console, or
   **Game Settings** for one game.
2. Under **Emulator → Pak/Controller Options**, set **Player 1 Pak** to
   **rumble**.
3. Start the game again.

Only games that support the Rumble Pak rumble, such as Super Smash Bros.
Mario Kart 64 doesn't. See [Vibration](../controls.md#game-rumble).

??? info "More detail"
    - The Rumble Pak takes the Controller Pak's place.
    - Each player has their own setting, from **Player 1 Pak** to **Player 4
      Pak**.

## Video

- Video uses the **GLideN64** plugin. With **Graphics API** set to
  **Vulkan**, it switches to the paraLLEl plugins: more accurate, and
  heavier.
- The resolution is set by [3D Resolution](#3d-resolution). Many other
  video options only take effect when a game starts. They are in [Emulator Settings](../emulator-settings.md), not on
  the in-game menu's **Emulator** page.

## 3D Resolution

**3D Resolution**, under **Display** in the in-game
[Options](../in-game-menu.md#options), sets how sharply the game is drawn.
The screen's size doesn't change. Mupen64Plus-Next draws at a whole
multiple of the Nintendo 64's 320 × 240, up to 8x.

| Mode | What it does |
| --- | --- |
| **Auto** (default) | Draws at the scale the picture is shown at, up to **Max Scale** (4x). |
| **Quality** | As sharp as the display can show. |
| **Performance** | Draws at **Scale**. |

**Max Scale** shows only in Auto, **Scale** only in Performance. A change
takes effect at once, on both video plugins, without restarting the game.

??? info "More detail"
    - On **Vulkan** (paraLLEl) the scale is 1x, 2x, 4x or 8x: the largest
      not above the one picked. Auto stops at 2x there, and at 1x on
      a modest GPU (Mali, PowerVR or a mid-range Adreno) or an Adreno on its system driver, where paraLLEl
      runs slowly. Quality and Performance are limited only by the display.
    - The app sets GLideN64's screen size and **Native Resolution Factor**,
      and paraLLEl's upscaling. A size you raised before carries over as
      Max Scale.
    - While a shader takes the console's own picture
      ([Shader Input](../in-game-menu.md#shader-input)), Auto draws at 1x.

## High-resolution texture packs

Texture packs replace the Nintendo 64's blurry textures with high-resolution
ones. They load only with **Graphics API** set to **OpenGL ES** (the GLideN64
plugin).

**Getting a pack.** Sites such as evilgames.eu host packs like *Mario Kart 64
Reloaded*, *Super Mario 64 Reloaded* and *Ocarina of Time Reloaded*. Download
the **GLideN64 Cache**: a `.7z` holding one `<NAME>_HIRESTEXTURES.hts` file.
Extract the `.hts` and keep its name. When a pack offers HD and 4K, pick HD.

!!! note "Only the ready-made cache"
    PNG packs (the **GLideN64 / rt64 Source** download) don't work in the
    app. Packs made for other emulators don't either.

**Installing a pack:**

1. Put the `.hts` file in `Textures/N64/` in your home folder. Create the
   folders if they aren't there.
2. Open [Game Settings](../emulator-settings.md) for the game. Under
   **Emulator → GLideN64**, turn on **Use High-Res textures**.
3. Start the game.

`<NAME>` is the game's internal header name, such as `MARIOKART64` or
`SUPER MARIO 64`, not its file name. The pack's own file name already has it
right.

!!! tip "Keep packs on internal storage"
    The game reads a pack in small pieces as scenes need them. An SD card is
    slow at that, and the game stutters; internal storage keeps it smooth.
    Your ROMs can stay on the SD card: only the pack needs to move.

??? info "More detail"
    - **Beside the game, as on the handheld.** A pack also loads from a
      `.cache/` folder next to the game, such as
      `Roms/Nintendo 64 (N64)/.cache/MARIOKART64_HIRESTEXTURES.hts`. When
      both places have the pack, the one in `Textures/N64/` is used.
    - **Without All files access** the app reads the pack through the folders
      you picked, so packs work on every install.
    - **Memory.** **Max High-Res VRAM Limit** caps the memory the textures
      use. **Auto** picks by the device: 200 MB with up to 3 GB of RAM,
      500 MB with up to 6 GB, and no limit above that. Over the cap, the
      textures used least recently are dropped and read again when needed.
    - **Pack instructions from other emulators.** Only **Use High-Res
      textures** needs setting; the storage options they mention are already
      set. Ignore their PC cache paths.
    - The app never writes to a pack.

## Multiplayer

Up to four players can play, each on their own controller; see
[Local Multiplayer](../multiplayer.md).

## Netplay

[Netplay](../netplay.md) is for **2 players**, with another phone or an NX
Redux handheld.

- **Some emulator options are fixed for the session.** Options that change
  how the game runs are set the same on both devices. Your own settings come
  back after the session.
- **OpenGL ES only.** A netplay session runs on OpenGL ES whatever
  **Graphics API** says: on Vulkan the core runs the game differently from the
  other device.

??? info "More detail"
    - **Color buffer to RDRAM**, **Depth buffer to RDRAM** and **Threaded
      Renderer** are off in netplay. Left on, the two devices drift apart.
    - With those copies off, GLideN64 doesn't draw the time and lap counter in
      Mario Kart 64's two-player split screen. A handheld on Rice draws it.
    - Every player's pak is fixed for the session: the Controller Pak for
      Player 1, so there is no rumble.
    - 3 or 4 players over netplay isn't supported.

## Cheats and achievements

- [Cheats](../cheats.md): the cheat download has codes for Nintendo 64
  games, or add your own `.cht` files.
- [RetroAchievements](../retroachievements.md) works for Nintendo 64 games.
