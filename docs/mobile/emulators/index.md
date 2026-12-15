# Bundled Emulators

Every emulator (core) is built into the app, so there is nothing to
download. Folder and tag names match NX Redux on the handheld.

Systems with their own controls or settings have a page each:
[Arcade (FBNeo)](arcade.md), [Nintendo 64](nintendo-64.md),
[Sega Dreamcast](dreamcast.md), [Sega Saturn](saturn.md), [PlayStation](playstation.md),
[PlayStation 2](playstation-2.md), [PlayStation Portable](psp.md),
[Nintendo DS](nintendo-ds.md), [Nintendo 3DS](nintendo-3ds.md),
[Nintendo Wii & GameCube](wii-gamecube.md),
[Nintendo Wii U](wii-u.md), the [Sega consoles](sega.md) and the
[Game Boy & Game Boy Advance](game-boy.md). The rest, such as the Neo Geo
Pocket's `Option`, are on [Other Systems](other-systems.md).

| Put this | Here |
| --- | --- |
| Games | Each system's own folder under `Roms/`, such as `Roms/Game Boy Advance (GBA)/` |
| BIOS files (for systems that need them) | `Bios/<TAG>/`, such as `Bios/DC/` |

| System | Tag(s) | Core |
| --- | --- | --- |
| [Nintendo DS](nintendo-ds.md) | `NDS` | melonDS DS |
| [Nintendo 3DS](nintendo-3ds.md) | `3DS` | Azahar |
| [Nintendo Wii](wii-gamecube.md) | `WII` | Dolphin |
| [Nintendo GameCube](wii-gamecube.md) | `GC` | Dolphin |
| [Nintendo Wii U](wii-u.md) | `WIIU` | Cemu |
| [Nintendo 64](nintendo-64.md) | `N64` | Mupen64Plus-Next |
| [PlayStation 2](playstation-2.md) | `PS2` | ARMSX2 |
| [PlayStation Portable](psp.md) | `PSP` | PPSSPP |
| Game Boy / Game Boy Color | `GB`, `GBC` | Gambatte |
| Game Boy Advance | `GBA` | gpSP |
| Game Boy Advance, Super Game Boy | `MGBA`, `SGB` | mGBA |
| NES / Famicom Disk System | `FC`, `FDS` | FCEUmm |
| Super Nintendo | `SFC` | Snes9x |
| Super Nintendo | `SUPA` | Supafaust |
| Genesis / Mega Drive, Master System, Game Gear, SG-1000, Sega CD | `MD`, `SMS`, `GG`, `SG1000`, `SEGACD` | PicoDrive |
| Genesis / Mega Drive, Master System, Game Gear, SG-1000, Sega CD | `GPGX` | Genesis Plus GX |
| Sega 32X | `32X` | PicoDrive |
| [Dreamcast, NAOMI, Atomiswave](dreamcast.md) | `DC` | Flycast |
| [Sega Saturn](saturn.md) | `SATURN` | YabaSanshiro |
| [PlayStation](playstation.md) | `PS` | PCSX-ReARMed |
| [PlayStation](playstation.md) | `PSX` | SwanStation |
| Neo Geo Pocket / Color | `NGP`, `NGPC` | RACE |
| PC Engine / TurboGrafx-16 | `PCE` | Beetle PCE Fast |
| Virtual Boy | `VB` | Beetle VB |
| Atari Lynx | `LYNX` | Handy |
| Atari 2600 | `A2600` | Stella 2014 |
| Atari 5200 | `A5200` | a5200 |
| Atari 7800 | `A7800` | ProSystem |
| Pokémon Mini | `PKM` | PokeMini |
| WonderSwan Color | `WSC` | Beetle WonderSwan |
| PICO-8 | `P8` | fake-08 |
| Doom, Heretic, Hexen | `PRBOOM` | PrBoom |
| ColecoVision | `COLECO` | Gearcoleco |
| Sharp X68000 | `X68000` | PX68K |
| [Arcade](arcade.md) | `FBN` | FinalBurn Neo |
| Android | none | The game's own app (see [Launcher Mode & Android Games](../launcher.md)) |

**Android** shows as a console once you add Android games: apps on your
phone that the app starts for you. They have no core and no folder.

??? info "More detail: emulator versions"
    - The emulators are updated with the app. Where an emulator has a
      release of its own, the app carries melonDS DS 1.4.0, Azahar 2127.1.1,
      ARMSX2 3.0.3, PPSSPP 2.0 and Gearcoleco 1.8.2, some with later fixes. The others are
      builds of their projects' code rather than a numbered release.
    - Save states made by an older version of an emulator still load, with
      two exceptions: a [FinalBurn Neo](arcade.md#save-states) state whose
      size changed, such as a Neo Geo game's, and any 3DS state made before
      v0.9.0 (Azahar 2127 changed the format). Such a state is refused and
      the game starts fresh; in-game saves are not affected.

## Choosing an emulator

Eight consoles have a second emulator, each with its own tag:

| Console | Tags |
| --- | --- |
| Game Boy Advance | `GBA` (gpSP), `MGBA` (mGBA) |
| Super Nintendo ES | `SFC` (Snes9x), `SUPA` (Supafaust) |
| Sony PlayStation | `PS` (PCSX-ReARMed), `PSX` (SwanStation) |
| Sega Genesis | `MD` (PicoDrive), `GPGX` (Genesis Plus GX) |
| Sega Master System | `SMS` (PicoDrive), `GPGX` (Genesis Plus GX) |
| Sega Game Gear | `GG` (PicoDrive), `GPGX` (Genesis Plus GX) |
| Sega SG-1000 | `SG1000` (PicoDrive), `GPGX` (Genesis Plus GX) |
| Sega CD | `SEGACD` (PicoDrive), `GPGX` (Genesis Plus GX) |

- For a whole console: **Tools → Settings → Emulation → Default
  emulators**.
- For one game: press `MENU` on it in a game list, or long-press it, and
  pick **Emulator**. This wins over the default.

Both emulators use the console's one folder and share its battery saves and
BIOS. Save states stay per emulator. To set a core's options outside a game,
see [Emulator Settings](../emulator-settings.md).

??? info "More detail"
    - PicoDrive is the Sega consoles' default, as on the handheld, so a
      handheld save state resumes on the phone. Genesis Plus GX shows as
      **Genesis Plus GX (GPGX)**, with its states in the handheld's
      `GPGX-genesis_plus_gx` folder.
    - A Classic NES Series cart, such as Pac-Man, doesn't run on gpSP. On its
      first launch with gpSP as the console's default, the app sets its
      **Emulator** to mGBA and starts it there. A game you set to gpSP
      yourself stays on gpSP.
    - A game runs on the emulator from its `systems.txt` entry or its own
      **Emulator** choice, and otherwise on the console's default. This covers
      every folder of the console, whatever its `(TAG)`, extra folders such as
      one named `My Game Boy Advance`, and Unassigned games you give a console.
    - Battery saves are shared, so nothing is copied when you switch.

## Graphics API

Eight consoles can draw with Vulkan instead of OpenGL ES: Nintendo Wii,
GameCube, Nintendo 64, Sega Dreamcast, PlayStation on SwanStation (`PSX`),
PlayStation 2, PSP and Nintendo 3DS. **Graphics API** picks:

| Value | What it does |
| --- | --- |
| **Auto** (default) | OpenGL ES, except where Vulkan runs better: see the table below. |
| **OpenGL ES** | OpenGL ES. |
| **Vulkan** | Vulkan. On Nintendo 64 it also switches to the ParaLLEl-RDP renderer: more accurate, and heavier. |

Where **Auto** uses Vulkan:

| GPU | Vulkan on Auto |
| --- | --- |
| Arm Mali | PlayStation 2 and PSP. Nintendo 3DS, Wii and GameCube too, once a custom [GPU driver](#gpu-driver) is in use for them. |
| Samsung Xclipse (Galaxy Tab S10 FE, Z Flip 8) | Nintendo 3DS, PlayStation 2, GameCube, PSP, PlayStation on SwanStation and Dreamcast. |
| Qualcomm Adreno | Nintendo 3DS. PlayStation 2 too, once a custom GPU driver such as Turnip is in use for it. |

Nintendo Wii U has no **Graphics API** row: Cemu draws with Vulkan only.
See [Nintendo Wii U](wii-u.md#graphics). Sega Saturn has none either:
YabaSanshiro draws with OpenGL ES only.

Which is faster depends on the game and the phone. Try Vulkan on a game that
runs slowly, and go back if it doesn't help.

The setting is read when the game starts, so the in-game menu only shows it,
greyed out.
To switch a game to Vulkan:

1. In the game list, press `MENU` on the game, or long-press it, and choose
   **Game Settings**.

    ![New Super Mario Bros. Wii's context menu in search results, with Game Settings selected](../../assets/screenshots/mobile/wii-context-menu.webp)

2. Move to **Graphics API**, under **Display**, and set it to **Vulkan**
   with `LEFT` / `RIGHT`, or tap **Vulkan**.

    ![Game Settings for New Super Mario Bros. Wii under Display: Wii Screen, Graphics API highlighted on Auto with OpenGL ES and Vulkan beside it, and Bottom screen](../../assets/screenshots/mobile/wii-game-settings-vulkan.webp)

3. Start the game.

For a whole console, set it in [Emulator Settings](../emulator-settings.md)
instead. To put a game back on the console's setting, choose **Use emulator
settings** at the top of its Game Settings.

If your phone can't run Vulkan, the game plays on OpenGL ES instead.

??? info "More detail"
    - A phone without a Vulkan GPU that the app can use stays on OpenGL ES,
      whatever the setting.
    - Where **Auto** uses Vulkan, the row's note says **Auto is Vulkan**.
      On Mali, the 3DS, Wii and GameCube wait for a custom GPU driver
      because on the phone's own driver some of their games crash or draw
      wrongly. The other consoles stay on OpenGL ES in **Auto**: Vulkan was
      no faster for them there, and less smooth. Pick **OpenGL ES** to go
      back.
    - On Xclipse, OpenGL ES runs on top of Vulkan, and some games draw
      wrongly or slower on it. Nintendo 64 and Wii stay on OpenGL ES there:
      they ran faster on it.
    - On Adreno, the 3DS stutters less on Vulkan in heavy games such as
      Super Mario 3D Land and Mario Kart 7, with the phone's own driver or a
      custom one.
    - On Adreno, heavy PS2 games reach full speed only on Vulkan with a
      custom driver (Need for Speed Underground 2: about 40 fps on OpenGL
      ES, 60 on Turnip). If that driver fails, the game goes back to OpenGL
      ES, not to the phone's own Vulkan driver.
    - A Nintendo 64 [netplay](nintendo-64.md#netplay) session always runs on
      OpenGL ES.
    - If Vulkan can't start on your phone, the game starts again on OpenGL ES,
      with a notice: **Vulkan couldn't start on this device, so this game is
      using OpenGL ES.** The app remembers it for that emulator, so later
      launches go straight to OpenGL ES, and the **Graphics API** row says
      **Vulkan didn't work on this phone; using OpenGL ES.** An app update
      tries Vulkan again.

## GPU driver

A game on Vulkan can use a GPU driver you add, in place of the phone's own:
for example Turnip on a Qualcomm Adreno GPU, or malisx2 on an Arm Mali GPU.
Another driver can fix a broken picture or run a game faster. It can also be
slower, or not start, so it is something to try.

!!! note "Arm Mali GPUs"
    On a Mali GPU the phone's own Vulkan driver can crash some games, such as
    Mario Kart 7. Add a custom driver such as malisx2, or set that game's
    **Graphics API** to **OpenGL ES**. After such a crash the app says so:
    **On a Mali GPU the system Vulkan driver can't run some games.**

!!! warning
    A driver is third-party code that runs inside the app. Install only
    drivers you trust.

To add a driver and use it for every Vulkan game:

1. Open **Tools → Settings → Emulation → GPU driver**.
2. Choose **Add driver** and pick the driver's `.zip` file.
3. Press `A` on the driver, or tap it, and choose **Use this driver**. Its
   row now says **In use**.

**System driver** on the same page goes back to the phone's own driver.
**Remove**, in a driver's options, deletes it from the phone.

For one console or one game, use the **GPU driver** row under **Display** in
[Emulator Settings](../emulator-settings.md) or
[Game Settings](../emulator-settings.md#game-settings):

| Value | What it does |
| --- | --- |
| **Default** | The driver in use on the **GPU driver** page. |
| **System driver** | The phone's own driver. |
| A driver's name | That driver, for this console or game. |

The row shows while **Graphics API** is **Vulkan**, and on **Auto** where
Auto is Vulkan. Like **Graphics API**, it is read when the game starts.

??? info "More detail"
    - A driver only replaces the Vulkan driver. A game on OpenGL ES always
      uses the phone's own.
    - A driver package is a `.zip` holding a `meta.json` file and the
      driver, built for 64-bit ARM. Anything else is refused with the
      reason, such as **This zip has no meta.json, so it isn't a driver
      package.**
    - The app can't tell which GPU a driver is for. One made for another
      GPU fails to start, and the game starts on the phone's driver with a
      notice naming the driver, such as **Turnip couldn't start, so this
      game is using the system driver.**
    - If a driver crashes in a game, that game goes back to the phone's
      driver, and its **GPU driver** row says so: **Turnip crashed in this
      game; using the system driver.**
    - Custom drivers need Android 9 or later. On an older phone the
      **GPU driver** row is greyed out and says so.
    - Removing a driver puts the consoles and games set to it back on the
      driver in use for the whole app.

## BIOS files

Put BIOS files in `Bios/<TAG>/`, or let
[Import BIOS](../library.md#import-bios) find and copy them for you from a
folder, a zip or RetroArch.

- These systems need their BIOS: Famicom Disk System, Sega CD, PC Engine CD,
  ColecoVision (`Bios/COLECO/colecovision.rom`), and NAOMI and Atomiswave
  ([Sega Dreamcast](dreamcast.md#bios)).
- Dreamcast discs start without a BIOS, on Flycast's built-in one, but some
  games may not work; `dc_boot.bin` is recommended.
- Saturn discs start without a BIOS too, on YabaSanshiro's built-in one;
  `saturn_bios.bin` is recommended. See [Sega Saturn](saturn.md#bios).
- PlayStation on PCSX-ReARMed (`PS`) has a BIOS built in. SwanStation
  (`PSX`) needs a real one; see [PlayStation](playstation.md).
- Wii and GameCube need no BIOS.
- Wii U needs no BIOS. Encrypted discs (`.wud`, `.wux`) need their disc
  key in `Bios/WIIU/keys.txt`; see [Disc keys](wii-u.md#disc-keys). The
  console's fonts are optional; see
  [System files](wii-u.md#system-files).
- If a BIOS is missing, the game doesn't start and the app names the file it
  needs.
- A BIOS that is there but wrong is caught too. When it is certainly wrong
  (another console's file, a Sega CD BIOS of another region, or a size no
  good dump has), the game doesn't start and the message says why, such as
  **disksys.rom in Bios/FDS/ is not the Famicom Disk System BIOS: a good
  dump is 8 KB, this one is 16 KB. Replace it with a good dump.** When its
  checksum is just unknown (a revision the app doesn't know, or a bad
  dump), a short notice warns and the game starts.

??? info "More detail"
    - The message looks like **Sega CD needs a BIOS: put bios_CD_U.bin (or
      bios_CD_E.bin, bios_CD_J.bin) in Bios/SEGACD/**. Sega CD discs are
      region-locked, so a disc asks for its own region's BIOS; see
      [Sega CD BIOS](sega.md#sega-cd-bios).
    - Files are checked against the same list of good dumps that
      [Import BIOS](../library.md#import-bios) uses. Names it doesn't know,
      archives and PS2 revisions it doesn't list are let through; a PS2
      file is only refused when it is another console's.
    - PCSX-ReARMed uses a real BIOS when present. Dolphin's system files are
      bundled, which is why Wii and GameCube need none.
    - A launch also reads the folders of tags that share its core. So a
      handheld's layout (`Bios/FC/disksys.rom`, `Bios/MD/bios_CD_*.bin`,
      `Bios/PS/psxonpsp660.bin`) works unchanged.

## Zip and 7z files

An archive holding one game plays on every core, even with extras such as a
readme beside it. Archives with several games, a password, or a game the
chosen core can't run are refused with a message.

??? info "More detail"
    The app unpacks the archive on first launch. Saves use the archive's name,
    as on the handheld. The unpacked copies are trimmed automatically; see
    [Unpacked games cache](../library.md#unpacked-games-cache).

    Arcade sets are the exception. For FinalBurn Neo, NAOMI and Atomiswave the
    zip *is* the game, and it is never unpacked.

## Multi-disc games

A multi-file disc (`.cue`, `.gdi`) or a disc list (`.m3u`) loads as one game.

You don't have to write the `.m3u` yourself. When a game's discs sit loose in
a folder and their names differ only by a disc tag, the next library scan
writes `<Game>.m3u` beside them, and the game shows once:

```
Roms/Sony PlayStation (PS)/
├── Final Fantasy VII (USA) (Disc 1).chd
├── Final Fantasy VII (USA) (Disc 2).chd
├── Final Fantasy VII (USA) (Disc 3).chd
└── Final Fantasy VII (USA).m3u        ← written by the scan
```

Your saves, save states, play time, pin, badge, collections, Recents entry,
emulator choice, custom name and art move from disc 1 to the new game.

??? info "More detail"
    - The tag can be `(Disc 1)`, `(Disk 1)` or `(CD 1)`, in any letter case,
      with or without `of 3`, as in `(Disc 1 of 3)`.
    - Every disc must be the same type, such as all `.chd` or all `.cue`, and
      one the console's emulator opens. Zipped discs aren't grouped.
    - The playlist is written only when no file of that name exists. The scan
      never changes, renames or deletes a disc or an `.m3u` that's already
      there.
    - It works in [extra folders](../library.md#home-folder-and-extra-folders)
      too. The `.m3u` is the only file the app ever adds to an extra folder.
      If the folder can't be written to, the game still shows once and loads
      all its discs.
    - Nothing is written or moved while a game is running. A move that was cut
      short is finished before the next scan.
    - Only disc 1's saves and states move. If you saved while playing from
      another disc's file, that memory card and those states keep that disc's
      name, so the game doesn't use them.

### Discs in a subfolder

A sheet can also name files in a folder below its own. Some handheld cards
keep a multi-disc game this way, with the discs in a hidden `.disk` folder:

```
Roms/Sony PlayStation (PS)/
├── Final Fantasy VII (USA).m3u
└── .disk/
    ├── Final Fantasy VII (USA) (Disc 1).chd
    └── Final Fantasy VII (USA) (Disc 2).chd
```

Each line of `Final Fantasy VII (USA).m3u` gives the path from the
playlist's folder, such as `.disk/Final Fantasy VII (USA) (Disc 1).chd`. The
game shows once and loads every disc.

??? info "More detail"
    - Any folder name works, such as `discs/`. The discs a sheet loads from a
      visible folder don't show as games of their own; other games in that
      folder still do.
    - A line may separate folders with `\`, as in a playlist written on
      Windows. Folder names may differ in letter case.
    - A `.cue` in the subfolder names its tracks next to itself.
    - A line can't reach outside the sheet's folder. One that starts with `/`,
      uses `..` or names a drive such as `C:` is ignored.
    - Moving games into `Roms/` and [Device Sync](../device-sync.md) take the
      subfolder's discs along.

To change disc, open the [in-game menu](../in-game-menu.md#the-first-page)
and use the **Disc** row under **Continue** (it shows the disc in the drive,
such as `1/2`). `LEFT` / `RIGHT` swap the disc. The choice is not saved.

## Limits

- **PlayStation `.exe` homebrew** doesn't load.
- **PICO-8** games have no save states, and don't resume where you left off.
- **Wii U** games have no save states either: they save in-game. See
  [Nintendo Wii U](wii-u.md#saves).
- **A zipped disc** must be one file, such as a `.chd` or `.iso`: a zip
  holding a `.cue` and its tracks is refused.
