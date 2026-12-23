# In-game Menu

While a game is running, open the in-game menu in any of these ways:

- press `MENU` on the on-screen pad or a controller,
- hold `SELECT` and `START` together (in a multiplayer game, on Player 1's
  controller only),
- use Android's Back gesture or button.

The game pauses while the menu is open.

- `B` goes back one page.
- `B` on the first page, or `MENU` on any page, returns to the game.

The game's header runs across the top of every page: its box art, name, play
time and achievement count, with the time and battery level. Under it, on
the first page, runs the game panel's [tab row](#the-game-panel): **Menu**,
**Achievements**, **Cheats** and **Players**.

![The in-game menu's first page on Alleyway: the game's header across the top, the tab row under it, Load selected and the save slot preview reading Empty Slot](../assets/screenshots/mobile/in-game-menu-root.webp){ .nx-wide }

With a [pad skin](controls.md#pad-skins), the menu sits in the skin's screen
glass, with the pad around it to drive it.

While a game is linked to another device, the menu is shorter. See
[In a multiplayer session](#in-a-multiplayer-session).

??? info "More detail"

    - Some consoles have shortcuts of their own; see their pages under
      [Emulators](emulators/index.md).
    - On a controller, `A` confirms and `B` goes back, by the letter each
      key sends, on every console. See
      [Controller buttons](controls.md#controller-buttons).
    - The menu uses your **Accent** and **Secondary accent** from
      [Appearance](appearance.md): the highlighted word is in the accent,
      and the value bar on the secondary accent.
    - In the skin's glass the menu is laid out for the glass's shape, and
      the skin's row of touch shortcuts hides while the menu is open. On a
      Nintendo DS or 3DS skin on a phone held upright, the menu covers both
      screens. On a foldable's inner screen or a tablet, the menu opens in
      the skin's bottom screen and the paused game stays on the top one:
      see [Two screens in one skin](foldables.md#two-screen-skin).
    - The **Options** page opens beside the first page: on a wide landscape
      screen, such as an unfolded foldable held sideways or a phone in
      landscape, and in portrait where its words fit. Every page under it
      takes the whole width.
    - With a [second screen](dual-screen.md) in use, the menu opens on the
      bottom screen, under the game panel's header, with no tab row. The
      top screen shows the paused picture under a pause mark.
    - While the menu is open the game doesn't keep the screen on, so a
      paused game sleeps on your device's screen timeout. A live netplay
      match keeps the screen on.
    - With no controller and no pad on screen, the hints along the bottom
      show only what a tap can't do, such as **Locked only** and **Mute**
      on the Achievements tab.

## The first page

| Row | What it does |
| --- | --- |
| **Continue** | Return to the game. |
| **Disc** | Games with more than one disc only. `LEFT` / `RIGHT` change the disc, such as `1/2`. |
| **Save** | Save a state to the chosen slot. |
| **Load** | Load the state in the chosen slot. |
| **Reset** | Restart the game, after asking. |
| **Use top screen** | Only while another app holds the top screen. Moves the game there. See [Dual Screens & External Displays](dual-screen.md). |
| **Options** | Open the [options pages](#options). While it is highlighted, its pages show on the right. |
| **Quit** | Leave the game. See [Quitting](#quitting). |

There are 8 save state slots. On **Save** and **Load**, `LEFT` / `RIGHT` (or
a sideways swipe) choose the slot, and `A` saves or loads. The preview on the
right shows the slot's screenshot and date, or **Empty Slot**. On
**Options**, the right side shows its pages, and `A`, `RIGHT` or a tap on
one moves into them.

??? info "More detail"

    - Changing the disc works as opening the lid and swapping it would. `A`
      on **Disc** shows what the row does.
    - **Reset** opens **Reset game?** with **Reset** and **Cancel**, and the
      line **Progress since your last save will be lost.**
    - Where the screen is narrow, the slot preview and the Options pages
      show below the rows instead of beside them.
    - A save state's screenshot is the game's picture alone; on Nintendo DS
      and 3DS, the top screen.

## The game panel

The game panel is the tab row across the first page, under the header, and
the tab under it. **Menu** is always there; the others show only when they
apply.

| Tab | Shows when | What it holds |
| --- | --- | --- |
| **Menu** | Always | The rows of [the first page](#the-first-page). |
| **Achievements** | The game has a RetroAchievements set | The game's [achievements](#achievements). |
| **Cheats** | The emulator takes cheats | The game's [cheats](#cheats), each with a switch. |
| **Patches** | A PlayStation 2, GameCube or Wii game | The game's [patches](#patches), each with a switch. |
| **Players** | The game has more than one player | Which controller is which player. See [Players](multiplayer.md#the-players-page). |

A tab with nothing to list says so in a box, with how to get some where there
is a way, such as **No cheats for this game.**

![The in-game menu's tab row under the game's header: Menu, Achievements and Cheats, with the Menu tab's rows below and Continue selected](../assets/screenshots/mobile/in-game-menu-panel.webp){ .nx-wide }

With a controller:

- `L1` / `R1` switch tabs from anywhere on the first page.
- `UP` from **Continue** moves onto the tab row. There `LEFT` / `RIGHT`
  step the tabs, and `DOWN` goes into the tab.
- In a tab, `UP` / `DOWN` move between its rows, and `A` presses the
  highlighted one: it turns a cheat or a patch on or off, or opens an
  achievement's details. On a player's row, `A` starts changing its
  controller; see [Players](multiplayer.md#the-players-page).
- `B` on another tab goes back to **Menu**.

By touch, tap a tab, a cheat, a patch, a player row or an achievement.

??? info "More detail"

    - A tab other than **Menu** takes the menu's whole width.
    - On the **Menu** tab, the right side shows the save slot on **Save**
      and **Load**, the Options pages on **Options**, and nothing on the
      other rows.
    - The tab row stays up over the **Options** page while it is drawn
      beside the first page. A tap on a tab there goes back to the first
      page.
    - The shortcuts for save, load, fast forward and the rest are the
      [touch buttons](#shortcuts) on the pad skin, not tiles in the menu.
    - On a [second screen](dual-screen.md#the-game-panel), the game panel
      has tabs of its own, with **Shortcuts** and **Settings**.

## Quitting

On **Quit**:

- `A` **Save & Quit** saves your place, then leaves. The
  [Game Switcher](game-switcher.md) can then resume the game where you left
  it.
- `X` **Quit** leaves without it, so the game's last resume point stays as it
  was.

Both keep the game's battery save. Leaving the app with the game open also
saves your place. Either way you land straight back where you started the
game: Home, the game list or the Game Switcher.

On a controller, a **Save & Quit** [shortcut](controls-settings.md#shortcuts)
does the same without opening the menu. It is unbound until you set it.

![The Quit Game dialog over the first page: Save & Quit and Quit](../assets/screenshots/mobile/in-game-quit-dialog.webp){ .nx-wide }

??? info "More detail"

    - **Save & Quit** saves a hidden resume state.
    - With [Save on quit](emulator-settings.md#save-on-quit-and-a-resumes)
      off, no resume state is saved: the menu's **Quit** just quits, and the
      **Save & Quit** shortcut is named **Quit**.
    - A tap on **Quit** opens the **Quit Game** dialog with the same two
      choices, **Save & Quit** and **Quit**, and the line **Save & Quit keeps
      your place for next time. Quit keeps the last resume point.** Tap
      outside it, or press `B`, to stay in the menu.

## In a multiplayer session

While the game is linked to another device, the menu shows only what can't
break the link. There are no tabs, save states, options or reset.

| Session | Rows |
| --- | --- |
| A [netplay](netplay.md) match | **Continue** and **Leave** |
| A link session from the Netplay menu (Game Boy and Game Boy Advance cable; Nintendo DS, 3DS and PSP wireless) | **Continue**, **Disconnect** and **Quit** |
| A Nintendo DS, 3DS or PSP game with its [local wireless](local-wireless.md) on | **Continue**, **Disconnect** and **Quit** |
| [Cable Link over Wi-Fi](netplay.md#cable-link-over-wi-fi) | **Continue** and **Leave**; once the session is over, **Quit** alone |

- **Leave** ends the netplay session.
- **Disconnect** ends the link or leaves local multiplayer. The game plays
  on, on your own save, and the full menu comes back.
- **Quit** closes the game without saving a resume point, so the next launch
  doesn't land in the middle of a link.

A line above the hints says what the rows do. See
[Netplay → During a match](netplay.md#during-a-match) and
[Local Wireless](local-wireless.md).

??? info "More detail"

    - A menu left open for 60 seconds in a local wireless room disconnects
      by itself. The row counts down: **Disconnect (45s)**.
    - The full menu returns by itself when the game turns its wireless off.
    - Once a netplay match has ended and you play on alone, the menu shows
      **Continue** and **Quit**.
    - After a Cable Link over Wi-Fi session ends, the menu stays open with
      **Quit** alone: play after the last moment both phones agreed on is
      never saved.

## Touch

You can use the whole menu by touch:

- Tap a row to act on it, as `A` does. **Save** and **Load** take two taps:
  one to highlight the row, then another to save or load.
- On the options pages, the rows work as in [Settings](settings.md#touch):
  tap a switch row to flip it, tap one of a row's choices, or tap a value
  with `›` to open the list of its values.
- Each hint along the bottom is a button.

??? info "More detail"

    - The second tap on **Save** or **Load** can be on the row or on the slot
      preview.
    - Off the first page, a tap on the hint bar's empty space goes back.
    - A tap on a row that changes the picture opens
      [adjust mode](#adjust-mode), as `A` does. Its switch or choices still
      take their own taps.
    - Tap a description to close it.

## Options

![The Options page beside the first page, on a Game Boy Advance game, Advance Wars: Display, Controls, Gameplay, Audio, Emulator and Save Changes](../assets/screenshots/mobile/in-game-options.webp){ .nx-wide }

| Row | What it's for |
| --- | --- |
| [Display](#display) | Scaling, sharpness, overlay, screen offset, the Nintendo DS and 3DS screens, 3D resolution, [shaders](#shaders) and the debug HUD. |
| [Controls](#controls) | [Shortcuts](#shortcuts), [Turbo](#turbo), Button Mapping, the console's own controls and **Adjust buttons**. |
| [Gameplay](#gameplay) | Fast forward, rewind and Frame Skip. |
| Multiplayer | [Local Wireless](local-wireless.md) for DS, 3DS and PSP. |
| [Audio](#audio) | Resampling quality, Fill Audio Gaps, and the DS and 3DS **Mic button**. |
| [Emulator](#emulator) | The emulator's own settings. |
| [Save Changes](#save-changes) | Keep your changes for this console or this game, or restore defaults. |

A group shows only when it has rows for the console. Display is always
there. Each group opens as one page across the whole screen, and so does
every page inside it.

!!! important "Changes aren't saved until you use Save Changes"
    Changes in Options apply straight away but last only for this session.
    To keep them, use [Save Changes](#save-changes) before you quit. To undo
    a change, quit without saving.

To set these before a game starts, for a whole emulator or one game, use
[Emulator Settings](emulator-settings.md).

??? info "More detail"

    - The game's cheats are on the [Cheats](#cheats) tab.
    - Settings the game reads only when it starts show greyed out, with
      their value and **Change in Game Settings: applies the next time the
      game starts**: **Graphics API**
      ([Graphics API](emulators/index.md#graphics-api)), **Audio Buffer**,
      the PSP's **Local Wireless**, the Wii U's **Local Online**, and the
      Wii's **Wii Screen** and **Pointer** rows. **GPU driver**
      ([GPU driver](emulators/index.md#gpu-driver)) and **PS2 BIOS** aren't
      shown here at all. A change here would do nothing until the next
      launch. Set them for one game in
      [Game Settings](emulator-settings.md#game-settings), or for the
      console in [Emulator Settings](emulator-settings.md).
    - Two things are saved straight away instead: the Nintendo DS layout
      hotkeys (see [Nintendo DS](emulators/nintendo-ds.md#controls)) and
      achievement mutes (`X` on the [Achievements](#achievements) page).

## Display

The picture. The rows work as described in [Options rows](#options-rows).

![The Display page on Alleyway, scrolled down: Screen Sharpness, Overlay, Offset screen X and Y, Shaders highlighted, and Debug HUD](../assets/screenshots/mobile/in-game-frontend.webp){ .nx-wide }

| Option | Values | Default | What it does |
| --- | --- | --- | --- |
| **Layout** and the other screen rows | See [Nintendo DS](emulators/nintendo-ds.md), [Nintendo 3DS](emulators/nintendo-3ds.md) and [Nintendo Wii U](emulators/wii-u.md#screen-layouts) | | How the two screens are arranged. Nintendo DS, 3DS and Wii U only. |
| **3D Resolution** | See [Nintendo DS](emulators/nintendo-ds.md), [Nintendo 3DS](emulators/nintendo-3ds.md), [PSP](emulators/psp.md#3d-resolution), [PlayStation](emulators/playstation.md#3d-resolution), [PlayStation 2](emulators/playstation-2.md), [GameCube and Wii](emulators/wii-gamecube.md#3d-resolution), [Nintendo Wii U](emulators/wii-u.md#3d-resolution), [Nintendo 64](emulators/nintendo-64.md#3d-resolution), [Dreamcast](emulators/dreamcast.md#3d-resolution) and [Sega Saturn](emulators/saturn.md#3d-resolution) | | The consoles with 3D graphics, and the DS and 3DS. |
| **Bottom screen** | System default, Main screen, Second screen | System default | Picks the touch screen for this console, while a second screen is connected. See [Dual Screens & External Displays](dual-screen.md#for-one-console). |
| **Screen Scaling** | Auto, Native, Aspect, Fullscreen | Auto | **Auto**: fills the room the game has, at its shape (see below). **Native**: integer scaling. **Aspect**: the core's aspect ratio. **Fullscreen**: fills the screen. |
| **Screen Sharpness** | NEAREST, LINEAR, SHARP | NEAREST | **LINEAR** smooths lines. **SHARP** keeps pixels crisp and even when the picture isn't a whole multiple of the game's size. |
| **Overlay** | None, or an overlay for this console | None | A frame image drawn around the game: one that comes with the app, or [your own](#your-own-overlays). |
| **Offset screen X** / **Offset screen Y** | −64 to 64 | 0 | Move the game image by this many pixels. |
| **Shaders** | | | Opens the [Shaders](#shaders) page: the shader, its input and its parameters. |
| **Debug HUD** | Off, On | Off | Show frames per second, the core, the resolution and scaler information. |

With **Pad skin** on, the skin sets the picture's size and place. **Screen
Scaling** and **Overlay** then read **Unavailable**, with the lines **Turn
Pad skin off to change scaling** and **Turn Pad skin off to use overlays**,
and the offsets and the Nintendo DS layout rows aren't listed. Turn
[**Pad skin**](appearance.md#pad-skin) off to use them over a full-screen
game.

**Auto** fits every console's picture to the room it has, at the game's
shape, at whatever size that comes to. Only **Native** keeps the picture
at a whole-number scale. With **Screen Sharpness** on **NEAREST**, a
picture between whole-number sizes is drawn sharp, as **SHARP** draws it,
so its pixels stay even.

**Native**, **Aspect** and **Fullscreen** size the game for the whole
screen, and the on-screen buttons may lie over its edges. The Nintendo DS
screens have their own
[layouts](emulators/nintendo-ds.md#screen-layouts).

??? info "More detail"

    - Pick **Native** for whole-number scales: they keep every pixel the
      same size, so pixel art, scanline shaders and grid overlays line up
      exactly.
    - **Fullscreen** uses non-square pixels.
    - **LINEAR** works best when the final image is high resolution: a core
      that outputs a high resolution, or upscaling with shaders.
    - While the app places the Nintendo DS or 3DS screens itself, **Overlay**
      and the offsets aren't listed.
    - A Nintendo 3DS layout row the pad skin ignores reads **Unavailable**,
      with the line **The pad skin places the screens**.
    - With the picture on a second screen, **Screen Scaling** and the
      offsets apply there.
    - Overlays are bundled for Game Boy, Game Boy Color, Game Boy Advance
      (`GBA` and `MGBA`), NES, Super Nintendo (`SFC` and `SUPA`), Mega Drive
      (`MD`), Game Gear, Atari Lynx and Neo Geo Pocket Color. None is shown
      until you pick one.

### Your own overlays

An overlay is a `.png` with a see-through opening in the middle. Put yours in
`Overlays/`, in your [home folder](getting-started.md#choose-a-home-folder),
in a folder named after the console's tag:

```text
Overlays/
├── GBA/
│   └── my-frame.png
└── MD/
    ├── 768p/
    │   └── my-frame.png
    └── 720p/
        └── my-frame.png
```

They join the bundled ones in **Overlay**, by file name. The game's picture
is placed inside the opening.

??? info "More detail"

    - A `.png` right in the console's folder is drawn as a 4:3 picture, on
      every screen. For two shapes of one overlay, use the same file name in
      `768p/` (4:3 and taller screens) and `720p/` (16:9 and other wide
      screens). With only one of them, that one is used everywhere.
    - Yours is used in place of a bundled overlay with the same name.

## Controls

The controller, the console's own controls and the on-screen buttons.

![The Controls page of a Game Boy Advance game, Advance Wars, with no controller connected: Pad Opacity (landscape), Shortcuts, Turbo, Button Mapping and Adjust buttons](../assets/screenshots/mobile/in-game-console-settings.webp){ .nx-wide }

| Row | Consoles | Values | Default |
| --- | --- | --- | --- |
| **Controller Type** | Sega Genesis, Sega CD, 32X | Auto, 3 buttons, 6 buttons | Auto |
| [**Shortcuts**](#shortcuts) | Every console | Opens a page: this console's or game's own shortcuts | Settings' |
| [**Turbo**](#turbo) | Every console | Opens a page: this console's or game's own turbo | Settings' |
| **Button Mapping** | Every console | Opens a page: which controller key does each console button | Each button on its own key |
| **New 3DS Controls** | Nintendo 3DS | Auto, On, Off | Auto |
| **Wii Controller**, **Motion Controls** | Nintendo Wii | See [Nintendo Wii & GameCube](emulators/wii-gamecube.md#wii) | Auto |
| **Motion Controls** | Nintendo Wii U | On, Off. See [Motion](emulators/wii-u.md#motion) | On |
| **Pad Opacity (landscape)** | Every console, with **Pad skin** off | 100%, 60%, 40%, 25% | 60% |
| [**Touch Controls**](#touch-controls) | Every console | Show, Hide | Show |
| **Adjust buttons** | Every console, while the on-screen buttons are drawn and no controller is connected | | |

- **Controller Type** is the Sega pad the game sees.
- **Button Mapping** binds each console button to a controller key, for
  every controller. Changes apply at once; keep them for the console or the
  game with [Save Changes](#save-changes). See
  [Button Mapping](controls.md#button-mapping).
- **Pad Opacity (landscape)** is how opaque the see-through on-screen
  buttons are over the game.
- **Touch Controls** shows or hides the on-screen buttons. See
  [below](#touch-controls).
- **Adjust buttons** opens the button layout editor over the paused game,
  for the layout you are playing on: move and resize the button groups, then
  go back to the menu. See
  [Button layout](controls-settings.md#button-layout).

??? info "More detail"

    - **Controller Type** **Auto** uses 6 buttons only for games made for
      them.
    - **Adjust buttons** shows only with no controller connected, since a
      controller hides the on-screen buttons. It edits the pad skin's
      layout, or the see-through buttons' own layout with **Pad skin** off.

### Touch Controls { #touch-controls }

Set **Touch Controls** to **Hide** for a game you play by touching its
screen, or one that needs no buttons. The pad and its skin go, and the game
fills the screen, as with a controller connected.

Open the menu with Android's Back. The game says so when it starts:
**Touch controls hidden. Back opens the menu.** To bring the buttons back,
set the row to **Show**. Keep your choice for this console or this game with
[Save Changes](#save-changes).

??? info "More detail"

    - Your [touch shortcuts](controls.md#touch-shortcuts), and the DS and
      3DS mic button, stay in the bottom corners of the screen.
    - A DS, 3DS or Wii U game held upright uses the layout it has with a
      controller.
    - Stylus mode turns off: a touch goes straight to the touch screen.
    - With a controller connected the row changes nothing, since the buttons
      are hidden already.

## Gameplay

How the game runs.

| Row | Consoles | Values | Default |
| --- | --- | --- | --- |
| **Max FF Speed** | Every console | 2x to 8x | 4x |
| **Fast Forward Audio** | Every console | Off, On | Off |
| **Rewind** | Consoles whose emulator can rewind | Off, On | Off |
| **Rewind Audio** | Consoles whose emulator can rewind | Off, On | Off |
| **Frame Skip** | Nintendo Wii, GameCube | Auto, Off | Off |

- **Max FF Speed** is how fast fast forward runs. **Fast Forward Audio** and
  **Rewind Audio** play the game's sound while it runs fast or backwards.
- **Rewind** keeps the last moments of play so a
  [rewind shortcut](controls-settings.md#shortcuts) can go back. It uses
  battery, so it is off until you turn it on.
- **Frame Skip** is what the game does when the phone can't keep up.
  **Off** shows every frame and lets the game slow down a little. **Auto**
  skips frames to hold the game's speed.

## Audio

| Row | Values | Default |
| --- | --- | --- |
| **Audio Resampling Quality** | Low, Medium, High, Max | High |
| **Fill Audio Gaps** | Auto, On, Off | Auto |
| **Mic button** (DS, 3DS) | Hide, Show | Hide |

- **Audio Resampling Quality** is how carefully the game's sound is
  converted to your phone's sample rate, as on the handheld. **High** sounds
  clean at little cost; **Max** is the cleanest and uses the most power;
  **Low** and **Medium** are the cheapest and can sound gritty, most of all
  on the Game Boy Advance.
- **Fill Audio Gaps** plays the game's sound a little slower, at the same
  pitch, when the game runs below full speed, instead of letting it
  crackle. **Auto** does it while **Frame Skip** is **Off**, where the game
  slows down instead of skipping frames.

**Audio Buffer** is read when the game starts, so here it shows greyed out;
set it in [Game Settings](emulator-settings.md#game-settings) or
[Emulator Settings](emulator-settings.md#an-emulators-settings).

??? info "More detail"

    - **Audio Resampling Quality** changes the sound at once. While fast
      forward plays its sound, it uses **Medium** at most, then goes back
      to your choice.
    - With **Fill Audio Gaps** at work, the sound plays about 50 ms later.

## Shortcuts

**Options → Controls → Shortcuts** holds this console's or game's own
[shortcuts](controls-settings.md#shortcuts), over the ones in
**Apps → Settings → Controls → Shortcuts**: one row per
shortcut, then **Touch button 1** to **Touch button 4**. A row ending in
**(default)** follows Controls; once you change it, it is this console's or
game's own.

- Press `A` on a shortcut, then the button you want. For a combination, hold
  `MENU` and press another button. A D-pad direction binds only with `MENU`
  held. `B` cancels the wait.
- `X` sets the row to **None** here, and `Y` puts it back to the default.
- On a touch button, pick its action as on any [options row](#options-rows).

With no controller connected, only the touch buttons are listed, under a
line saying to connect a controller to bind buttons. The shortcut rows, and
what you set on them, come back when one connects.

As with every Options page, keep your changes with
[Save Changes](#save-changes), for this console or this game.

??? info "More detail"
    - A shortcut on a button the console's own hotkeys use reads
      **Unavailable**, with the hotkey as its line. See
      [Console shortcuts](controls.md#console-shortcuts).
    - The rewind rows are left out for consoles whose emulator can't rewind.
    - **Toggle mic** is only listed for the Nintendo DS and 3DS.
    - **Save & Quit** and **Toggle mic** can't be touch buttons.

## Turbo

**Options → Controls → Turbo** holds this console's or game's own
[turbo](controls-settings.md#turbo), over **Apps → Settings → Controls →
Turbo**: **Hold Turbo**, **Hold Turbo Button**, **Turbo Period**, **Turbo
Duty Cycle** and the **Toggle Turbo** shortcuts. A row ending in
**(default)** follows Settings; once you change it, it is this console's or
game's own.

![The Turbo page of a Game Boy Advance game, Advance Wars, with no controller connected: Hold Turbo Button B (default), TA / TB Turbo Emulator, Turbo Period 4 frames (default) and Turbo Duty Cycle Half Period (default)](../assets/screenshots/mobile/in-game-turbo.webp){ .nx-wide }

- Bind a shortcut as on the [Shortcuts](#shortcuts) page: `A`, then the
  button you want. `X` sets it to **None** here.
- Change a value as on any [options row](#options-rows).
- `Y` puts a row back to the default.
- Changes apply at once. Keep them with [Save Changes](#save-changes), for
  this console or this game.

On Game Boy, Game Boy Color, Super Game Boy, Game Boy Advance, NES and Famicom
Disk System, the page also has **TA / TB Turbo**: who fires the emulator's own
turbo buttons. See [Game Boy & Game Boy Advance](emulators/game-boy.md#turbo)
and [NES and Famicom Disk
System](emulators/other-systems.md#nes-and-famicom-disk-system).

With no controller connected, only the values are listed, under a line
saying to connect a controller to bind buttons.

## Shaders

The Shaders page is the **Shaders** row in **Options →
[Display](#display)**, just above **Debug HUD**.

| Row | What it does |
| --- | --- |
| **Shader** | The shader preset to run, or None (the default). `A` opens the [shader picker](#the-shader-picker). |
| **Shader Input** | Auto, Native or Full: the picture the shader gets. Only on consoles with a 3D Resolution. See [Shader Input](#shader-input). |
| **Shader Screens** | Top screen, Both screens: the screens the shader is drawn on. Nintendo DS and 3DS only. See [Nintendo DS](emulators/nintendo-ds.md#shaders). |
| **Shader Parameters** | The settings the active shader exposes. Only while a shader is chosen. |
| **Reset Parameters** | Restore the shader's default parameter values. Only while a shader is chosen. |

**Shader Input** and **Shader Screens** show with the shader None too, so you
can set where a shader draws before you pick one.

Shaders come bundled with the app, and you can add your own. The app runs
RetroArch's **slang** presets (`.slangp`) and its older **GLSL** presets
(`.glslp`).

### The shader picker

**Shader** opens a list:

| Entry | What's in it |
| --- | --- |
| **None** | No shader. |
| **CRT** | An old tube TV: scanlines, a phosphor mask and glow. For home consoles and arcade games. |
| **Handheld** | A handheld's LCD: a visible pixel grid, and the Game Boy's green screen. |
| **Smoothing** | No retro look: sharper pixels without shimmer, jagged edges rounded off, dithering blended. |
| **NTSC** | The analogue video signal: colour bleed and blur, as through a composite cable or off a tape. |
| **Effects** | Other looks: motion blur, colour controls, a curved screen, a painted picture. |
| **Personal** | Presets from the `Shaders/` folder in your home folder, a folder at a time. Only shown when it has some. See [Your own shaders](#your-own-shaders). |

![The shader picker in Super Mario World: None, ticked, then the CRT, Handheld, Smoothing, NTSC and Effects groups, each with a line on what its shaders do](../assets/screenshots/mobile/shader-picker.webp){ .nx-wide }

Each group's line shows on its row and again over its list once it is open.

- `A` on a preset uses it and shows the live preview strip over the game.
  On a folder, `A` opens it. The hint bar reads **Use** on a preset and
  **Open** on a folder, and only folders show `›`.
- `Left` / `Right` then step through the presets of that group or folder
  only.
- `B` goes back to the list, with the preset in use marked and highlighted.

The second screen's Settings tab **Shader** row shows the preset by name and
opens the same picker, on its own. There a preset is used without the preview
strip, as the game is on the other screen. See
[Dual Screens](dual-screen.md#panel-settings).

If a preset can't load, a notice starting **Shader:** gives the reason, such
as `Shader: not found: …`, and the game plays without a shader. This happens
when a preset in `Shaders/` was moved or deleted, or a game's settings came
from another device that had it. The shader is a setting, not part of a save
state, so save states load either way.

### Shader Input

Some shaders are made for the console's own picture, at its own size, and
others for the full picture the game is drawn at with **3D Resolution**.
**Shader Input** picks which one the shader gets.

| Value | What it does |
| --- | --- |
| **Auto** (default) | Shaders with `native` in their file name get the console's own picture, and others the full picture at the 3D Resolution. |
| **Native** | Every shader gets the console's own picture. |
| **Full** | Every shader gets the full picture at the 3D Resolution. |

The row shows only on consoles with a 3D Resolution: Nintendo DS, Nintendo
3DS, PSP, PlayStation, PlayStation 2, GameCube and Wii, Dreamcast,
Nintendo 64, Saturn and Wii U. It is in the in-game menu only; keep it for
the game or the console with [Save Changes](#save-changes), as the shader.

A shader is made for the console's own picture when its file name (not its
folder) has the whole word `native`, in any case, with `-`, `_`, a space or
brackets around it, or at the start or end of the name.
`crt-native.slangp`, `crt_native.slangp` and `crt (native).slangp` all
count; `nativeish.slangp` doesn't. The [shader picker](#the-shader-picker)
shows the name without the word: `crt (native).slangp` shows as **crt**.

Almost all the bundled shaders are made for the console's own picture: the
CRT, handheld LCD, NTSC and VHS ones, and the ones that smooth pixel art.
These take the full picture: AA Shader 4.0, Image Adjustment, Night Mode,
Mix Frames, Response Time, Fast Sharpen, Colour Mini, Barrel Distortion and
Stock.

While a shader takes the console's own picture, **3D Resolution** on
**Auto** draws at 1x. With a shader that takes the full picture, Auto keeps
its usual scale. **Quality** and **Performance** keep their scale either
way; with **Shader Input** on **Native**, the frame is shrunk back to the
console's own size before the shader runs.

??? info "More detail"

    - On PlayStation with PCSX-ReARMed, a 2x frame goes to the shader as it
      is drawn, even on **Native**.

!!! tip "Heavy presets"
    Some presets run many passes, such as CRT Royale or the Mega Bezel
    presets from `slang-shaders`. On some phones the game then runs below
    full speed, because the GPU is busy with the shader. A lighter preset,
    such as zFast CRT or CRT Geom, keeps full speed.

### Your own shaders

Put RetroArch shaders in a `Shaders/` folder in your
[home folder](getting-started.md#choose-a-home-folder). They appear under
**Personal** in the [shader picker](#the-shader-picker), in the same folders
as on disk: `Shaders/handheld/PT_SkyWalker541.glslp` is
**Personal → handheld → PT_SkyWalker541**. A folder copied from RetroArch's
`slang-shaders` or `glsl-shaders` works as it is.

| File | Listed |
| --- | --- |
| A `.slangp` or `.glslp` preset anywhere in `Shaders/` | Yes |
| A single `.glsl` directly in `Shaders/` or in `Shaders/glsl/` | Yes |
| A preset's own passes and textures (`.slang`, `.glsl`, images in its folders) | No, the preset loads them |
| Anything else, such as a NextUI `.cfg` or a Cg preset | No |

```text
Shaders/
├── crt/
│   ├── crt-royale.slangp
│   └── shaders/
│       └── crt-royale/…
├── handheld/
│   ├── PT_SkyWalker541.glslp
│   └── shaders/
│       └── PT_SkyWalker541.glsl
└── glsl/
    └── my-scanlines.glsl
```

The list is read again each time the in-game menu opens, so a shader you
copy in shows without restarting the game. App updates never touch the
folder.

Your own shaders follow [Shader Input](#shader-input) too: without `native`
in the file name, a shader gets the full picture at the 3D Resolution. To
give one the console's own picture, add `native` to its file name, such as
`crt-royale-native.slangp`, or set **Shader Input** to **Native**.

!!! tip "Prefer the `.glslp`"
    A preset can ask for sharp pixels (`filter_linear0 = false`), as most
    pixel-art shaders need. A single `.glsl` has no such setting, so it
    follows **Screen Sharpness**; with **LINEAR** the game's pixels are
    smoothed before the shader sees them.

??? info "More detail"

    - Slang presets (the `slang-shaders` set) and GLSL presets (the
      `glsl-shaders` set) are read; Cg presets aren't. A slang preset's
      `#reference` chains, `#include`s, lookup textures, frame history and
      parameter overrides all work.
    - If two of your shaders in one folder would show under the same name
      (`crt.slangp` beside `crt-native.slangp`, or `x.glslp` beside
      `x.slangp`), both show their whole file names, in the picker and on
      the **Shader** row.
    - A user preset's passes and lookup textures are read from inside
      `Shaders/`, relative to the preset.
    - A shader's parameters start from its own defaults. Values you tuned on
      another device don't come along.
    - Without a home folder (the data still inside the app), only the bundled
      shaders are offered.

??? info "More detail"

    - **Screen Sharpness** is used where the preset leaves the filter unset.
    - **Shader Input**, **Shader Screens**, **Shader Parameters** and
      **Reset Parameters** show only while a shader is picked. **Shader
      Parameters** shows **No settings for this shader.** when it has none.
    - On Nintendo DS and 3DS, the shader is drawn on the top screen only,
      unless **Shader Screens** is **Both screens**. A shader that takes the
      console's own picture shades each screen at the console's own size,
      so scanlines fall one per real row at any 3D Resolution. See
      [Nintendo DS](emulators/nintendo-ds.md#shaders).
    - Outside a game, in [Emulator Settings](emulator-settings.md) and Game
      Settings, **Shader Screens** is under **Display**, and there is no
      **Shader Input** row.
    - 50 slang presets are bundled from libretro's `slang-shaders`, such as
      CRT Geom, zFast CRT, CRT Easymode, CRT Royale, Dot, LCD3x, Game Boy,
      Sharp Bilinear, ScaleFX and xBRZ, plus **LCD3x Classic** (the older
      LCD3x look: strong scanlines and a faint stripe) and 18 GLSL shaders
      that have no slang version (Line, Grid, and the "mini" and "perfect"
      sets). A game or console that used a bundled GLSL shader now replaced
      by its slang version switches over by itself. The single-file
      `lcd3x.glsl` becomes LCD3x Classic, which keeps its look.

## Adjust mode

On a row that changes the picture, press `A` to see each change on the game
as you make it.

![Adjust mode: Screen Sharpness in a strip over the paused game](../assets/screenshots/mobile/in-game-menu-adjust.webp){ .nx-wide }

??? info "More detail"

    In adjust mode the menu shrinks to a strip over the paused game.

    - `LEFT` / `RIGHT` change the value.
    - `UP` / `DOWN` move to the previous or next picture setting on the same
      page.
    - `B` returns to the page, and `MENU` returns to the game.

    These rows open adjust mode: **Screen Scaling**, **Screen Sharpness**,
    **Overlay**, **Offset screen X** and **Y**, **Shader**, each shader
    parameter, and the Nintendo DS **Layout**, **Big Screen** and inset rows in
    **Display** (not **3D Resolution**: the paused game draws no new
    frame, so its change shows when you go back to the game).

    With the menu on the bottom of two screens there is no strip: the
    picture is on the other screen, so a change shows there as you make it
    on the page.

## Options rows

The rows on the options pages work as the [Settings](settings.md#buttons)
rows do. Each shows its name, a short line under it where that helps, and
its value on the right: a switch, a row of choices, or the value with `›`.
The pages scroll smoothly as you move.

| Button | What it does |
| --- | --- |
| `A` **Toggle** | On a switch: turn it on or off |
| `A` **Choose** | On a value with `›`: open the list of its values. `UP` / `DOWN` move, `A` picks, `B` closes |
| `A` **Adjust** | On a row that changes the picture: open [adjust mode](#adjust-mode) |
| `A` **Change** | On a row of choices: start changing it. `LEFT` / `RIGHT` then step the value, and `A` or `B` finish |
| `X` **Info** | Show the row's full description |

`LEFT` and `RIGHT` never change a value on their own, so a row changes only
when you press `A` on it. On any other row `LEFT` goes back, as `B` does, and
on a row that opens a page `RIGHT` opens it, as `A` does. Touch changes a
value directly.

??? info "More detail"
    - The **?** icon beside a name, and `X` **Info**, show only when the
      row's line is cut off or there is more to read. Tap the icon to open
      the description.
    - `UP` / `DOWN` scroll a long description. `A`, `B` or `X` close it.
    - While you change a row of choices, `UP` / `DOWN` finish and move to
      the next row.

## Emulator

The running emulator's own settings, grouped into its categories. Only
options that can change while the game runs are listed, and a line at the
top says so. The rest apply when a game starts: set them in the game's
[Game Settings](emulator-settings.md#game-settings), or for every game in
**Apps → Settings → Emulation → Default settings**
([Emulator Settings](emulator-settings.md)).

??? info "More detail"

    - The Nintendo DS **Render Mode** is listed too; see
      [Nintendo DS](emulators/nintendo-ds.md#3d-rendering).
    - If there are none, the menu says **This emulator has no options that
      can be changed while running.**

## Cheats

The game's cheats are on the **Cheats** [tab](#the-game-panel). Each cheat
has a switch: tap the row, or press `A` on it with a controller, to turn it
**On** or **Off**. It applies straight away.

![The in-game menu's Cheats tab on Alleyway, with Infinite time in bonus room turned On](../assets/screenshots/mobile/in-game-cheats.webp){ .nx-wide }

To keep the cheats you turned on, use **Save Changes → Save for game**. See
[Cheats](cheats.md) for where the cheat files come from.

??? info "More detail"

    - With no cheats for the game, the tab says **No cheats for this game.**,
      in a box,
      and how to add some: download them with **Apps → Cheats & Patches**, or
      add a RetroArch `.cht` file, named as the file it looked for, in
      `Cheats/<TAG>/`.
    - When a game's cheats come from several files, each row names its
      source under the cheat, such as **GameShark**.
    - The tab is hidden for consoles whose cores don't take cheats, such as
      Nintendo 3DS and Atari 2600, and
      [in a multiplayer session](#in-a-multiplayer-session). See
      [Cheats → Where the files go](cheats.md#where-the-files-go) for the
      list.

## Patches

A PlayStation 2, GameCube or Wii game's patches are on the **Patches**
[tab](#the-game-panel). For a PS2 game they are PCSX2's widescreen,
no-interlacing, 60 FPS and fix patches, from **Apps → Cheats & Patches**. For
a GameCube or Wii game they are Dolphin's own patches for the game (fixes,
speed hacks, 60 FPS) and its built-in codes for 60 FPS and widescreen, which
come with the app. Each patch has a switch: tap the row, or press `A` on it
with a controller, to turn it **On** or **Off**.

![The in-game menu's Patches tab on Ace Combat 5, with Widescreen 16:9 and No-Interlacing turned On](../assets/screenshots/mobile/in-game-patches.webp){ .nx-wide }

On a PS2 game, most patches apply as soon as you go back to the game. Some
only apply as the game starts. Those show a note under the name, and a
**Reset game** row appears at the bottom of the list to restart the game for
them, after asking:

| Note | What it means |
| --- | --- |
| **Takes effect after Reset** | You turned on a patch that only applies as the game starts. |
| **Fully off after Reset** | You turned off a patch that already ran: parts of it stay in the game until it restarts. |

On a GameCube or Wii game there is no **Reset game** row. Patches Dolphin
turns on by default show as **On**, such as a fix for a black screen effect.
Most rows apply live. A widescreen row can show a note when you switch it
during play:

| Note | What it means |
| --- | --- |
| **Takes effect at the next area or a fresh start** | GameCube: a widescreen code only widens the game's view when the game sets up its camera, at boot or when it loads a new area. |
| **Takes effect when the game starts fresh** | Wii: the screen shape applies when the game starts fresh. |

On GameCube, Dolphin switches the picture to 16:9 by itself when the game
starts drawing widescreen, so nothing looks squashed. Your saved **Aspect
Ratio** setting is never changed.

To keep the patches you turned on, use
**Save Changes → Save for game**. See
[PlayStation 2](emulators/playstation-2.md#cheats-patches) and
[Nintendo Wii & GameCube](emulators/wii-gamecube.md#patches).

??? info "More detail"

    - With no patches for the game, the tab says **No patches for this game.**
      On a PS2 game it adds how to download them with **Apps → Cheats &
      Patches**; Dolphin's come with the app, so a GameCube or Wii game has no
      download line.
    - Until the game's own code has started, the tab says **Loading the
      game's patches…** with a spinner. On a fresh start, that's a few seconds after the
      game's own start-up screen.
    - A code you saved **On** in the **Cheats** tab of a GameCube or Wii game
      keeps its state and now shows in **Patches**.
    - Widescreen and no-interlacing used to be the **Widescreen Patches** and
      **No-Interlacing Patches** emulator options. If you had them on, they
      start on here for games without saved patches.
    - The tab is hidden [in a multiplayer session](#in-a-multiplayer-session).

## Achievements

The game's [RetroAchievements](retroachievements.md) are on the
**Achievements** [tab](#the-game-panel). Each row shows the badge, in colour
once unlocked or greyed while locked, the name with its points in a small
pill, and the description.

`A` on a row, or a tap on it, opens the achievement's details in the tab:
its badge large, its name, description and points, when you unlocked it or
your progress, how many players have it, and its type. `B` goes back to the
list.

| Button | What it does |
| --- | --- |
| `A` | Open the highlighted achievement's details |
| `Y` | **Locked only**: show only the achievements you haven't unlocked, or all of them again |
| `X` | **Mute**: turn the achievement's notification off, or on again |
| `B` | Back to the list from the details, or to **Menu** |

??? info "More detail"

    - The tab shows once the game's session has started: RetroAchievements is
      on, you are signed in, and the game has a set on RetroAchievements.
    - The order follows **Achievement sort order**.
    - A muted achievement carries a **Muted** pill after its points, and its
      details say **Muted**. `X` mutes in the details too.
    - With every achievement unlocked, **Locked only** leaves a box saying
      **Everything unlocked.** and to turn the filter off to see them all.
    - With no controller and no pad on screen, **Locked only** and **Mute**
      are buttons in the hint bar, and **Back** while the details are open.

## Save Changes

Keeps what you changed in Display (shaders included), Controls, Gameplay,
Audio, Shortcuts and Emulator.

![The Save Changes page: Save for console, Save for game and Restore defaults](../assets/screenshots/mobile/in-game-save-changes.webp){ .nx-wide }

| Choice | What it does |
| --- | --- |
| **Save for console** | Save for every game on this console. |
| **Save for game** | Save for this game only, including the cheats and patches you turned on. |
| **Restore defaults** | Delete the saved settings the game uses now and go back one level: from game to console, or from console to the defaults. |

A game with its own settings uses only those; the console's settings apply
to the other games.

!!! warning "Save for console removes this game's own settings"
    If this game had its own settings, **Save for console** removes them, so
    it follows the console again. That also removes the cheats and patches
    kept with **Save for game** and any DS layout hotkey changes.

## Notifications

In-game notifications, such as achievement unlocks, show in the top-left and
bottom-left corners of the game. With a pad skin or the see-through
buttons on screen, they show at the top centre instead, the notices under
the progress pill.

??? info "More detail"

    - In portrait the top-centre notices take the picture's full width and
      end above the pad, so they never cover the pad or a Nintendo DS or 3DS
      touch screen.
    - In landscape they stay clear of the pad's buttons in the top
      corners.
