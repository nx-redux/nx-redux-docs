# Sega Dreamcast

Dreamcast games, plus the **Sega NAOMI** and **Sammy Atomiswave** arcade
games built on the same hardware, run on the bundled **Flycast** core, from
one folder.

| | Flycast |
| --- | --- |
| Folder | `Roms/Dreamcast (DC)/` |
| Saves | `Saves/DC/`: a memory card per game (see [Memory cards](#memory-cards-vmu)) |
| BIOS | `Bios/DC/`: `dc_boot.bin` for discs (recommended), `naomi.zip` / `awbios.zip` for the arcade games (see [BIOS](#bios)) |
| [File types](index.md) | `chd` `cdi` `gdi` `cue` `m3u`, a zip or 7z holding one disc, and NAOMI / Atomiswave zips |

- **Graphics API** can switch a game to Vulkan. See
  [Graphics API](index.md#graphics-api).
- Save states are large, about 36 MB each, so eight full slots for one game
  take close to 300 MB.

## Controls

<figure class="nx-phone" markdown>
![Crazy Taxi 2 on the Fold's cover screen, with the Dreamcast pad skin: A, B, X and Y](../../assets/screenshots/mobile/pad-dc.webp){ .nx-phone__screen }
![](../../assets/landing/mobile/zfold8.webp){ .nx-phone__frame }
</figure>

The face buttons map to the Dreamcast pad **by letter**: the key that sends
`A` is the Dreamcast's `A`. The Dreamcast pad is lettered like an Xbox pad:

| Position | Dreamcast button |
| --- | --- |
| Bottom | `A` |
| Right | `B` |
| Left | `X` |
| Top | `Y` |

| Control | Dreamcast control |
| --- | --- |
| D-pad | D-pad |
| Left stick | Analog stick |
| `L2` / `R2` | Analog triggers |
| `START` | `START` |
| `SELECT` | Insert a coin (NAOMI and Atomiswave) |
| `L3` (press the left stick) | Test, the operator menu (NAOMI and Atomiswave) |
| `R3` (press the right stick) | Service (NAOMI and Atomiswave) |

- `MENU`, or `SELECT` + `START`, opens the
  [in-game menu](../in-game-menu.md). On NAOMI and Atomiswave the game sees
  the `SELECT` press first, so it may count a coin.
- On a pad with Nintendo letters (`A` on the right), the letters match but
  the positions don't. To play with the Dreamcast's positions, swap `A` and
  `B`, and `X` and `Y`, in **Options → Controls →
  [Button Mapping](../controls.md#button-mapping)**.

??? info "More detail"
    - The on-screen pad is the Dreamcast
      [pad skin](../controls.md#pad-skins): `A` `B` `X` `Y` in the positions
      above, the triggers and `START`. With it, the in-game menu follows
      its letters: the bottom button (`A`) confirms and the right one (`B`)
      goes back.
    - Where the layout has room for only one of them, the pad shows the
      analog stick, and **D-PAD** / **STICK** switches between it and the
      d-pad.
    - NAOMI and Atomiswave games get the arcade pad skin instead: the
      d-pad, `A` `B` `X` `Y`, `L` `R`, **COIN** and `START`.
    - On a controller, a "Press A" prompt means the key that sends `A`, or
      the one you bound to `A` in Button Mapping.
    - `L2` and `R2` stay the analog triggers: Button Mapping shows them
      dimmed and can't bind them.
    - `L3` and `R3` are on controllers only: the on-screen pad has no stick
      buttons.
    - On a controller the triggers press as far as you pull them. On the
      on-screen pad, `L2` and `R2` press fully.

## BIOS

Put the BIOS files in `Bios/DC/`.

| File | For |
| --- | --- |
| `dc_boot.bin` | Dreamcast discs (recommended) |
| `naomi.zip` | NAOMI games (required) |
| `awbios.zip` | Atomiswave games (required) |

Without `dc_boot.bin`, Dreamcast discs start on Flycast's built-in BIOS.
Most games play, but some may not work. The first time, the app says:
**Running without a Dreamcast BIOS: some games may not work. Put
dc_boot.bin in Bios/DC/.** It says this once.

The arcade games don't need `dc_boot.bin`, but they can't start without
their board's BIOS zip; see [NAOMI and Atomiswave](#naomi-and-atomiswave).

!!! tip "If a game doesn't work"
    Add `dc_boot.bin` to `Bios/DC/`. The next launch uses it.

## Adding games

Put Dreamcast discs in `Roms/Dreamcast (DC)/`. The app plays `.chd`, `.cdi`,
`.gdi`, `.cue` and `.m3u`, and a zip or 7z holding one disc.

A **GDI game** is a `.gdi` file plus its track files. Give each one its own
folder, with the `.gdi` named after the folder. The folder shows as one game:

```
Roms/Dreamcast (DC)/
├── Soulcalibur (USA).chd
└── Shenmue (USA)/
    ├── Shenmue (USA).gdi
    ├── track01.bin
    ├── track02.raw
    └── track03.bin
```

!!! warning "Rename a `disc.gdi`"
    Some sets name every sheet `disc.gdi`. Rename it to match its folder: the
    app doesn't list a folder whose `.gdi` has a different name.

??? info "More detail"
    Saves, states and the memory card are named after the `.gdi` file, so
    every `disc.gdi` game would share them. A zipped disc is unpacked on
    first launch.

A multi-disc game plays as one game from an `.m3u` that lists its discs.
Loose discs named `(Disc 1)`, `(Disc 2)` and so on get one from the library
scan; see [Multi-disc games](index.md#multi-disc-games).

## Memory cards (VMU)

Every game gets **its own memory card**:

```
Saves/DC/<game>.A1.bin
```

The card is written to its file after every save the game makes, so a
save is kept even if the app is closed straight after.

!!! warning "Renaming a ROM file"
    Renaming the game's file leaves its card behind under the old name, as
    with any save. **Rename** in the app only changes the name the list
    shows, so the card stays with the game.

??? info "More detail"
    - For example `Saves/DC/Soulcalibur (USA).A1.bin`. A GDI game's card is
      named after its folder, and an `.m3u` game shares one card across its
      discs.
    - The names match the handheld's NX Redux, so a card carries between
      your phone and your handheld with **Export saves** and **Import
      saves**, or with [Device Sync](../device-sync.md).
    - The arcade games keep their high scores and cabinet settings in
      `Saves/DC/reicast/`, with the other saves.

## 3D Resolution

**3D Resolution**, under **Display** in the in-game
[Options](../in-game-menu.md#options), sets how sharply the game is drawn.
The screen's size doesn't change. Flycast draws at a whole multiple
of the Dreamcast's 640 × 480, up to 8x.

| Mode | What it does |
| --- | --- |
| **Auto** (default) | Draws at the scale the picture is shown at, up to **Max Scale** (3x). |
| **Quality** | As sharp as the display can show. |
| **Performance** | Draws at **Scale**. |

**Max Scale** shows only in Auto, **Scale** only in Performance. A change
takes effect at once, on OpenGL ES and Vulkan, without restarting the game.

??? info "More detail"
    - The app sets Flycast's **Internal Resolution**, so it isn't on the
      **Emulator** page. One you raised before carries over as Max Scale,
      rounded up (960 × 720 becomes 2x).
    - The lists follow the display: a small screen doesn't offer the
      higher scales.
    - While a shader takes the console's own picture
      ([Shader Input](../in-game-menu.md#shader-input)), Auto draws at 1x.

## Emulator options { #core-options }

Change Flycast's settings on the **Emulator** page of the in-game menu's
[Options](../in-game-menu.md#options), or outside a game under **Emulator**
in [Emulator Settings](../emulator-settings.md). The resolution is set by
[3D Resolution](#3d-resolution) instead.

??? info "More detail"
    - **Vblank Pacing** (**Emulator → Performance**) works only with
      **Threaded Rendering** off. The app keeps Threaded Rendering on, so
      leave Vblank Pacing off.
    - **Discard Video and Animated Textures** (**Emulator → Emulation
      Hacks**) only filters textures being dumped to files. Leave it off.

## NAOMI and Atomiswave

NAOMI and Atomiswave games are MAME-style zips (or 7z). To play them:

1. Put the zips straight into `Roms/Dreamcast (DC)/`, next to your Dreamcast
   discs.
2. Put the board's BIOS zip in `Bios/DC/`: `naomi.zip` for NAOMI,
   `awbios.zip` for Atomiswave.
3. Launch the game and press `SELECT` to insert a coin, then `START`.

A few sets need another BIOS zip, such as `naomi2.zip` for NAOMI 2 games.

!!! warning "Don't rename the zips"
    Flycast finds a game by its short zip name (`mslug6.zip`, not
    `Metal Slug 6.zip`). The game list still shows readable names:
    `mslug6.zip` shows as *Metal Slug 6*.

??? info "More detail"
    - **Names.** Each zip gets its full title from Flycast's own game list.
      A **Rename** or `map.txt` alias always wins over that title.
    - **BIOS zips are hidden.** A BIOS zip put in the game folder by mistake
      is not listed as a game. It still has to be in `Bios/DC/`.
    - **Clones.** A clone set loads its parent set from the same folder.
    - **Zipped discs.** A zip that isn't one of Flycast's arcade sets is
      treated as a zipped Dreamcast disc and unpacked.
    - **Atomiswave BIOS.** Both MAME versions of `awbios.zip` work.

### When a set won't start

The app checks before launch and says what is missing: the BIOS zip, a file
inside it, or a file from the game's own zip. Get a complete set that matches
Flycast's version of MAME.

??? info "More detail: the messages"
    - BIOS zip missing: **Metal Slug 6 needs awbios.zip: put it in Bios/DC/**
    - A file missing from the BIOS zip: **‹Game› needs naomi.zip with ‹file›
      in it: put a complete naomi.zip in Bios/DC/**
    - The game's own zip incomplete: **‹Game› needs ‹file›, which ‹set›.zip
      does not have: the set is incomplete or from another MAME version**

## Multiplayer

Up to four players can play, each on their own controller; see
[Local Multiplayer](../multiplayer.md). On Dreamcast discs, games save to
Player 1's memory card.

??? info "More detail"
    - NAOMI and Atomiswave games take up to four players too.
    - On Dreamcast discs, every player's controller has the Vibration Pack,
      and only Player 1's has a memory card.
    - To give Players 2 to 4 a card, set **Device in Expansion Slot B1**,
      **C1** or **D1** to **VMU** in
      [Emulator Settings](../emulator-settings.md) under **Emulator →
      Controller Expansion Slots**.

## Netplay

[Netplay](../netplay.md) is for **2 players**, with another phone or an NX
Redux handheld. Dreamcast matches use **rollback**: your own input shows at
once, and the game corrects itself when the other player's arrives late.

- **Connecting happens while the game loads.** Each device waits up to a
  minute for the other. If they don't meet, **Could not reach the other
  device.** shows and you go back to the game list.
- **The BIOS.** If both devices have the same `dc_boot.bin`, the match uses
  it. Otherwise both use Flycast's built-in BIOS, so the two still match.
  A device with no `dc_boot.bin` can host or join too.
- **Memory cards.** The host's card for the game and its console settings
  are copied to the joiner, who plays on a copy. For NAOMI and Atomiswave
  games, the high scores and cabinet settings are copied instead.
- **Input delay.** **Netplay Input Delay**, under **Emulator** in
  [Emulator Settings](../emulator-settings.md), adds frames of delay to your
  own input (1 by default). More delay means fewer corrections on a slow
  connection, but more input lag. Each player sets their own.

??? info "More detail"
    - Some settings are fixed for the match so both devices run the game
      the same way: region, language and broadcast on Default, no
      widescreen hack, and free play in the arcade games.
    - Each player's controller has the Vibration Pack. Only Player 1's has
      a memory card.
    - Pausing (your menu open, or the app in the background) for more than
      30 seconds ends the match, with another phone or an NX Redux handheld.
    - 3 or 4 players over netplay isn't supported.

## Cheats and achievements

- [Cheats](../cheats.md): the cheat download has codes for Dreamcast games.
  They change the game's memory directly. They don't work over
  [Netplay](../netplay.md).
- [RetroAchievements](../retroachievements.md) works for Dreamcast discs in
  `.chd`, `.gdi`, `.cue` and `.m3u`, and zipped discs once unpacked. `.cdi`
  games are not recognised, and NAOMI and Atomiswave games are not on
  RetroAchievements.
