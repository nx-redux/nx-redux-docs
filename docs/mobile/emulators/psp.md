# PlayStation Portable

PSP games run on the bundled **PPSSPP** core.

| | PPSSPP |
| --- | --- |
| Folder | `Roms/Sony Playstation Portable (PSP)/` |
| Saves | `Saves/PSP/` (the PSP's own `SAVEDATA` folder) |
| BIOS | Not needed: PPSSPP's own files are bundled |
| [File types](index.md) | `iso` `cso` `chd` `pbp` `elf` `prx` |

- **Graphics API** can switch a game to Vulkan. See
  [Graphics API](index.md#graphics-api).

## Controls

<figure class="nx-phone" markdown>
![Tekken 6 on the Fold's cover screen, with the PSP pad: × ○ △ □](../../assets/screenshots/mobile/pad-psp.webp){ .nx-phone__screen }
![](../../assets/landing/mobile/zfold8.webp){ .nx-phone__frame }
</figure>

The face buttons map to the PSP buttons by the letter each key sends,
which puts them in the PSP's positions on an Xbox-style pad:

| Key | Xbox-style position | PSP button |
| --- | --- | --- |
| `A` | Bottom | Cross (×) |
| `B` | Right | Circle (○) |
| `Y` | Top | Triangle (△) |
| `X` | Left | Square (□) |

On a pad with Nintendo letters (`A` on the right), `×` is the right
button. To put it at the bottom, swap `×` and `○`, and `□` and `△`, in
**Options → Controls → [Button Mapping](../controls.md#button-mapping)**.

| Control | PSP control |
| --- | --- |
| D-pad | D-pad |
| Left stick | Analog stick |
| `L1` / `R1` | `L` / `R` |
| `START`, `SELECT` | `START`, `SELECT` |

- In the app's menus, `×` confirms and `○` goes back.
- `MENU`, or `SELECT` + `START`, opens the [in-game menu](../in-game-menu.md).

## Emulator options

Some options, such as the CPU core and the PSP model, only take effect when
a game starts. They are in [Emulator Settings](../emulator-settings.md), not
in the in-game menu's **Options → [Emulator](../in-game-menu.md#emulator)**.
The software renderer and **VR Mode** are not offered, and PPSSPP's own
network options are hidden: the app sets them for
[ad hoc play](#ad-hoc-multiplayer).

## 3D Resolution

**3D Resolution**, under **Display** in the in-game
[Options](../in-game-menu.md#options), sets how sharply the game is drawn.
The screen's size doesn't change. PPSSPP draws at a whole multiple
of the PSP's 480 × 272, up to 10x.

| Mode | What it does |
| --- | --- |
| **Auto** (default) | Draws at the scale the picture is shown at, up to **Max Scale**: 3x, or 2x on a modest GPU (Mali, PowerVR or a mid-range Adreno). |
| **Quality** | As sharp as the display can show. |
| **Performance** | Draws at **Scale**. |

**Max Scale** shows only in Auto, **Scale** only in Performance. A change
takes effect at once, on OpenGL ES and Vulkan, without restarting the game.

??? info "More detail"
    - The app sets PPSSPP's **Rendering Resolution**, so it isn't on the
      **Emulator** page. One you raised before carries over as Max Scale.
    - The lists follow the display: a small screen doesn't offer the
      higher scales.
    - While a shader takes the console's own picture
      ([Shader Input](../in-game-menu.md#shader-input)), Auto draws at 1x.

## Ad hoc multiplayer

A game's ad hoc mode links two to four phones on the same Wi-Fi, or two
phones on a USB cable, with nothing to set up: start the game on each
phone and open its ad hoc multiplayer menu. See
[Local Wireless](../local-wireless.md).

- Turn on **Local Wireless** first: it's **Off** by default, in the
  **Multiplayer** group of [Emulator Settings](../emulator-settings.md) and
  Game Settings, and read when a game starts (the in-game menu shows it
  greyed out). When a game starts, a notice reads **Play with nearby
  devices: Game Settings → Multiplayer → Local Wireless**; tap **Don't show
  again** to hide it for good.
- PSP games also have `Y` **Netplay**, also in the game's context menu,
  to host or join by hand. See [Netplay](../netplay.md).
- The other players see your
  [Player name](../about.md#player-name).
- A save state can't be loaded while the game is in ad hoc mode.
- Over a [USB cable](../local-wireless.md#psp-over-the-cable) between two
  phones, plug it in before entering the game's ad hoc menu. No Wi-Fi is
  needed.

## Cheats and achievements

- [Cheats](../cheats.md): the cheat download has codes for PSP games, or add
  your own `.cht` files.
- [RetroAchievements](../retroachievements.md) works for PSP games.
