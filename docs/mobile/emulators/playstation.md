# PlayStation

PlayStation games run on the bundled **PCSX-ReARMed** core by default, or
on **SwanStation**. Both play from the same folder and share its battery
saves and BIOS.

| | PCSX-ReARMed (default) | SwanStation |
| --- | --- | --- |
| Folder | `Roms/Sony PlayStation (PS)/` | The same |
| Saves | `Saves/PS/` | The same (save states stay per emulator) |
| BIOS | Optional: a BIOS is built in. A real one in `Bios/PS/` is used when present. | Needed: `scph5500.bin` (Japan), `scph5501.bin` (USA) or `scph5502.bin` (Europe) in `Bios/PS/` |
| [File types](index.md) | `chd` `cue` `bin` `img` `iso` `pbp` `toc` `mdf` `cbn` `m3u` | `chd` `cue` `bin` `img` `iso` `pbp` `ecm` `mds` `m3u` |

!!! tip "Use a real BIOS"
    The built-in BIOS plays most games, but some only work with a real one.
    For PCSX-ReARMed, put one of `psxonpsp660.bin`, `scph101.bin`,
    `scph5501.bin`, `scph7001.bin` or `scph1001.bin` in `Bios/PS/`.

- To use SwanStation for every PlayStation game, or for one game, see
  [Choosing an emulator](index.md#choosing-an-emulator).
- **Graphics API** can switch a SwanStation game to Vulkan. See
  [Graphics API](index.md#graphics-api).

## Controls

<figure class="nx-phone" markdown>
![Marvel Super Heroes on the Fold's cover screen, with the PlayStation pad skin: × ○ △ □](../../assets/screenshots/mobile/pad-ps.webp){ .nx-phone__screen }
![](../../assets/landing/mobile/zfold8.webp){ .nx-phone__frame }
</figure>

The face buttons map to the PlayStation buttons by the letter each key sends,
which puts them in the PlayStation's positions on an Xbox-style pad:

| Key | Xbox-style position | PlayStation button |
| --- | --- | --- |
| `A` | Bottom | Cross (×) |
| `B` | Right | Circle (○) |
| `Y` | Top | Triangle (△) |
| `X` | Left | Square (□) |

On a pad with Nintendo letters (`A` on the right), `×` is the right
button. To put it at the bottom, swap `×` and `○`, and `□` and `△`, in
**Options → Controls → [Button Mapping](../controls.md#button-mapping)**.

| Control | PlayStation control |
| --- | --- |
| D-pad | D-pad |
| Left and right sticks | The DualShock's analog sticks |
| `L1`, `R1`, `L2`, `R2` | `L1`, `R1`, `L2`, `R2` |
| `START`, `SELECT` | `START`, `SELECT` |

- In the app's menus, `×` confirms and `○` goes back.
- The on-screen pad is the PlayStation [pad skin](../controls.md#pad-skins),
  a DualShock: the d-pad, the face buttons, all four shoulder buttons, the
  right stick, and `L3` and `R3` as their own buttons. On a phone the left
  stick shares the d-pad's place: **D-PAD** / **STICK** switches between
  them. Roomier layouts, such as the unfolded Galaxy Z Fold's, show both.
- `MENU`, or `SELECT` + `START`, opens the [in-game menu](../in-game-menu.md).
- Games with [DualShock rumble](../controls.md#game-rumble) rumble.

## 3D Resolution

**3D Resolution**, under **Display** in the in-game
[Options](../in-game-menu.md#options), sets how sharply the game is drawn.
The screen's size doesn't change. Each emulator sets it its own way.

| Mode | PCSX-ReARMed | SwanStation |
| --- | --- | --- |
| **Auto** (default) | 2x, the core's only higher resolution | The scale the picture is shown at, up to **Max Scale** (4x) |
| **Quality** | 2x | As sharp as the display can show, up to 8x |
| **Performance** | 1x, the game's own | Draws at **Scale** |

**Max Scale** shows only in Auto; PCSX-ReARMed offers 1x or 2x. A change
takes effect at once.

??? info "More detail"
    - PCSX-ReARMed's 2x is its **Enhanced Resolution**, so it isn't under
      **GPU Plugin** any more. Modes 640 wide or 480 lines tall are
      already sharp and stay as they are.
    - On SwanStation with Vulkan, a change made while you play draws at
      the new scale but keeps the old picture size until the next start.
    - An option you raised before (**Enhanced Resolution**, or
      SwanStation's **Resolution Scale**) carries over as Max Scale.
    - While a shader takes the console's own picture
      ([Shader Input](../in-game-menu.md#shader-input)), Auto draws at 1x.
    - With **Shader Input** on **Native**, SwanStation's frame is shrunk back
      to the game's own size before the shader runs. PCSX-ReARMed's 2x goes
      to the shader as it is drawn.

## Memory cards

Each game has its own memory card in slot 1, saved in `Saves/PS/` and
shared by both cores.

??? info "More detail"
    On PCSX-ReARMed, slot 2 is empty. **Memory Card 2 Type** under
    **Emulator → System** puts a card there: **Game Code (Serial)** for one
    per game, or **Shared Between All Games**. It is **No Memory Card** by
    default.

## Multi-disc games

Keep a multi-disc game's discs loose, named `(Disc 1)`, `(Disc 2)` and so
on, and the library scan writes an `.m3u` for them. Your own `.m3u` or a
multi-disc `.pbp` works too. The in-game menu then has a **Disc** row to
change disc; see [Multi-disc games](index.md#multi-disc-games).

## Multiplayer

- Two players can play, each on their own controller; see
  [Local Multiplayer](../multiplayer.md). The game sees a DualShock pad for
  both.
- PlayStation games also play over [Netplay](../netplay.md), on both cores.

## Cheats and achievements

- [Cheats](../cheats.md): the cheat download has codes for PlayStation games,
  on both cores, or add your own `.cht` files.
- [RetroAchievements](../retroachievements.md) works for PlayStation games.

## Limits

- PlayStation `.exe` homebrew doesn't load.
