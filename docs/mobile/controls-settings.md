# Controls settings

**Apps → Settings → Controls** sets how strong the vibration is, your
in-game shortcuts and turbo, and which controller buttons are `SELECT`, `START` and
`MENU`. The rows work as on every [Settings](settings.md#buttons) page:
`Left` / `Right` step a value, and `A` or a tap flips a switch or picks a
choice. Where Settings shows two panes, press `A` on a row first; see
[Two-pane screens](foldables.md#settings).

| Setting | What it does | Values | Default |
| --- | --- | --- | --- |
| [**Pad vibration**](#pad-vibration) | Tick when you press the on-screen pad | Off, Light, Medium, Strong | Light |
| [**Game rumble**](#game-rumble) | Strength of the game's own rumble | Off, Light, Medium, Strong | Medium |
| [**Shortcuts**](#shortcuts) | Controller buttons and touch buttons for fast forward, rewind, save states and reset | | |
| [**Turbo**](#turbo) | Buttons that fire over and over while held, and how fast | | |
| [**System buttons**](#system-buttons) | Which buttons on your controller are `SELECT`, `START` and `MENU` | | |
| [**Reset to defaults**](#reset-to-defaults) | Puts this page back to its defaults | | |

Moving and resizing the on-screen buttons is on the Appearance page: see
[Button layout](#button-layout).

![Settings, with Controls open beside the sections: Pad vibration Light, Game rumble Medium, Shortcuts, Turbo, System buttons and Reset to defaults](../assets/screenshots/mobile/settings-controls.webp){ .nx-wide }

## Pad vibration

A short tick when you press the on-screen pad. A controller never makes the
phone tick. It also follows Android's touch feedback setting: with that off,
the pad stays silent whatever you pick here.

When it ticks: see [Controls → Pad vibration](controls.md#pad-vibration).

## Game rumble

The game's own rumble, on the controller you play with when it has a motor,
else on the phone. Changing the level plays a short pulse at that strength,
so you can feel it. **Off** plays none. In a
[multiplayer](multiplayer.md#rumble) game it sets the strength for every
player.

Which consoles rumble, and the Nintendo 64's Rumble Pak: see
[Controls → Game rumble](controls.md#game-rumble).

## Button layout

Moves and resizes the on-screen buttons, for one console at a time. Open it
from **Apps → Settings → [Appearance](appearance.md#button-layout) → Button
layout**, or during a game from the in-game menu's **Options → Controls →
Adjust buttons**. The Appearance row reads **Custom** once any console has a
change, and `A` opens its page:

| Row | What it does |
| --- | --- |
| **Console** | Whose buttons you edit: any console, by name |
| **Controller** | On the Wii, which controller: **Classic**, **Nunchuk**, **Sideways** or **Upright**. On the Nintendo 3DS, **Regular** or **New** (with `ZL`, `ZR` and the C-stick). Other consoles have no such row |
| **Portrait** | Opens the editor for the console's portrait layout |
| **Landscape** | Opens the editor for the console's landscape layout |
| **Reset console** | Puts the chosen console's buttons back where the skin puts them, portrait and landscape. It asks first |

![Appearance → Button layout beside the Settings sections: Console on Arcade, Portrait, Landscape and Reset console](../assets/screenshots/mobile/settings-controls-pad-layout.webp){ .nx-wide }

**Adjust buttons** skips this page: it opens the editor on the layout the
game is showing.

With the phone's auto-rotate off, only the editor for the way the screen
is turned is offered; both come back when auto-rotate is on. On a screen
that won't turn at all, such as a landscape-only handheld, an editor it
can't show closes with **The screen won't turn to portrait** (or
landscape).

In the editor:

- Tap a group of buttons to select it, and drag it to move it.
- Drag the selected group's corner to resize it.
- Press **Save** when you are done. Leaving with changes you haven't saved
  asks **Discard changes?** first.

The editor edits what is drawn. With
[Pad skin](appearance.md#pad-skin) on it edits the skin, and its title ends
in **Pad skin**. With Pad skin off, or where no skin layout fits, it edits
the see-through buttons, and its title ends in **Overlay**.

| | Pad skin | Overlay |
| --- | --- | --- |
| Where a group can go | Anywhere in the window, and up to 10% into a screen from each edge. The rest of the screen is tinted red | Anywhere, over the game too |
| Starts from | The skin's own layout | The skin's layout, with your Pad skin changes, until you move a button here |

<figure class="nx-phone" markdown>
![The editor on the Fold's cover screen for the Arcade skin in portrait: the face-button group selected with a corner handle, the screen tinted red, and the panel with Reset group, Reset all, Cancel and Save](../assets/screenshots/mobile/button-layout-editor.webp){ .nx-phone__screen }
![](../assets/landing/mobile/zfold8.webp){ .nx-phone__frame }
</figure>

In both, a group can be made as small as a 32 dp touch area, buttons may
overlap to the eye, and two buttons' touch areas never overlap.

??? info "More detail"
    - Each console keeps its own layout, in portrait and in landscape, and
      each Wii controller and the regular and New 3DS keep theirs.
    - The editor opens full screen, turned to the layout's orientation, and
      shows the layout a game would show on this screen. From **Adjust
      buttons** the paused game is behind it.
    - A group is the buttons drawn together on the skin, such as the d-pad,
      the face buttons or a pair of shoulders: pieces join a group only
      where they overlap by at least a quarter of the smaller one. The row
      of touch shortcuts is a group too, and shows as **Shortcut 1** to
      **Shortcut 4** so you can see it. On a Nintendo DS or 3DS skin whose
      shortcut row hangs under the touch screen, that row is a group of its
      own, so it can be moved.
    - The editor draws every button at full opacity, whatever
      **Pad Opacity (landscape)** is.
    - The panel names what you are editing, or the selected group's size,
      over **Reset group**, **Reset all**, **Cancel** and **Save**. Drag the
      panel aside when it covers a group.
    - On the Overlay, **Reset group** and **Reset all** go back to the
      skin's positions.
    - A drag stops at a neighbouring group. To pass it, drag clear to the
      far side in one movement.
    - On a layout made for half-folding, the band round the hinge stays
      clear.
    - A window with no layout of its own, such as split screen, uses the
      closest layout, scaled.

## Shortcuts

Actions you can run during play: from a controller button or a `MENU` + button
combination, or from up to four touch buttons on the on-screen pad. Out of the
box nothing is set: no controller button is bound, and every touch button is
**None**. Every console and game uses what you set here, unless its in-game
[Options → Controls → Shortcuts](in-game-menu.md#shortcuts) page sets its own.
The turbo shortcuts are on the [Turbo](#turbo) page.

| Shortcut | What it does |
| --- | --- |
| **Toggle FF** / **Hold FF** | Fast forward: on and off with each press, or only while held. |
| **Toggle Rewind** / **Hold Rewind** | Rewind: on and off with each press, or only while held. Needs **Rewind** turned on for the console, under [Options → Gameplay](in-game-menu.md#options). |
| **Reset Game** | Restart the game. It asks first. |
| **Save State** / **Load State** | Save to, or load from, the save state slot you used last. |
| **Save & Quit** | Save your place and leave the game, as the in-game menu's [Save & Quit](in-game-menu.md#quitting) does. A controller's only: it can't be a touch button. |
| **Toggle mic** | Nintendo DS and 3DS only, as its row says: turn the game's [Mic](emulators/nintendo-ds.md#microphone) on or off. A controller's only: the pad has its own mic button. |

Fast forward runs at the console's **Max FF Speed**, and turning on fast
forward turns rewind off, and the other way round. See
[Options → Gameplay](in-game-menu.md#options).

### Binding a button

- Press `A` on a shortcut, then press the button you want. For a
  combination, hold `MENU` and press another button.
- A D-pad direction binds only in a `MENU` combination, such as `MENU` +
  `Right`, so the game keeps its D-pad.
- `B` or Back cancels the wait, and `X` sets the shortcut back to **None**.
- Each button or combination does one thing. Pressing one another shortcut
  already uses moves it to this shortcut, and the other one becomes
  **None**.

Binding needs a controller, since the on-screen pad can't be bound. With
no controller connected, the shortcut rows are hidden and the page reads
**Connect a controller to bind buttons**: use the
[touch buttons](#touch-buttons) instead. The rows come back, with what you
bound, when a controller connects.

Prefer `MENU` + button combinations. A shortcut on a plain button the game
also uses takes that button from the game, while a combination leaves every
button to the game.

??? info "More detail"
    - `MENU` alone and `SELECT` + `START` open the in-game menu, and `SELECT`
      and `START` stay the game's, so `MENU` alone, `SELECT` and `START`
      can't be bound, alone or in a combination. `B` and Back alone cancel
      the wait, so they bind only in a `MENU` combination. A D-pad direction
      alone shows **Hold MENU with the D-pad**.
    - With a `MENU` combination bound, `MENU` opens the in-game menu when you
      let go of it, and only after a quick press: holding it for a
      combination opens nothing.
    - A console's own hotkeys win over shortcuts. On the Nintendo DS, for
      example, `L3`, `R3`, `L2`, `R2`, `SELECT` + `L1` and `SELECT` + `R1`
      are taken, so a shortcut on one of them shows **Unavailable** in that
      console's games. See
      [Console shortcuts](controls.md#console-shortcuts).
    - With any `MENU` combination bound, `MENU` opens the menu when you let
      go of it, and only after a short press: holding it for a combination
      never opens the menu.
    - Shortcuts are off during a [netplay](netplay.md) match, since they
      would put the players out of step.
    - Only the first player's controller runs shortcuts.
    - If your `MENU` button does nothing, set it in
      [System buttons](#system-buttons).

### Touch buttons

**Touch button 1** to **Touch button 4** each put a button on the on-screen
pad for one action. **None**, the default, leaves it off the pad. A hold
action works while your finger stays on it, and a toggle flips with each tap.

- With a [pad skin](controls.md#pad-skins), all four sit in the row under
  the skin's screen.
- With Pad skin off, they are see-through pills over the game.
- With a controller connected, the ones you set show as pills in the
  bottom-right corner of the screen.

Move the row with the other buttons in [Button layout](#button-layout).

??? info "More detail"
    - A rewind button is hidden while the console's **Rewind** is off, or in
      a game that can't rewind.
    - **Save & Quit** and **Toggle mic** aren't offered for the touch buttons.
    - A touch button can also be **Hold Turbo** or a **Toggle Turbo**
      action, which reads **Turbo A**, **Turbo B** and so on. See
      [Turbo](#turbo).
    - Two touch buttons can have the same action.
    - A one-screen console's skin with no touch button set has no row: the
      game's screen takes its room.
    - On a [second screen](dual-screen.md#shortcuts) the game panel shows
      **Save** and **Load** tiles while **Touch button 1** and **Touch
      button 2** are **None**.
    - The touch buttons are hidden during a netplay match. While a game's
      [local wireless](local-wireless.md) is on, the save, load, fast
      forward, rewind and reset buttons are hidden.

### Clear all

Sets every shortcut to **None** and takes every touch button off the pad. It
asks first. The turbo
shortcuts stay: the [Turbo](#turbo) page has its own reset. With no
controller connected, it still clears the hidden shortcut rows.

## Turbo

Turbo fire presses a button over and over for as long as you hold it, for
shooters, menus you mash through, and button-mashing events.

![Settings → Controls → Turbo with no controller connected: the line about connecting one, then Hold Turbo Button B, Turbo Period 4 frames, Turbo Duty Cycle Half Period and Reset to defaults](../assets/screenshots/mobile/settings-controls-turbo.webp){ .nx-wide }

| Row | What it does | Values | Default |
| --- | --- | --- | --- |
| **Hold Turbo** | A shortcut: while you hold it, the **Hold Turbo Button** fires over and over | A button or `MENU` combination | None |
| **Hold Turbo Button** | The button **Hold Turbo** fires. That button itself stays a normal one | A, B, X, Y, L, L2, R, R2 | B |
| **Turbo Period** | How many frames one press and release take together. Lower fires faster | 2 to 30 frames | 4 frames |
| **Turbo Duty Cycle** | How many frames of the period the button stays pressed | Half Period, 1 to 30 frames | Half Period |
| **Toggle Turbo A** to **Toggle Turbo R2** | Shortcuts: each press turns turbo on or off for that button. While it's on, holding the button fires it over and over | A button or `MENU` combination | None |
| **Reset to defaults** | Clears the turbo shortcuts and puts the three values back. It asks first | | |

- **Hold Turbo** is for a quick burst: hold the shortcut and the button
  fires. Let go and it stops.
- **Toggle Turbo** is for a long stretch: turn it on once, then the button
  itself fires while you hold it, until you turn it off or the game closes.
- Bind the shortcuts as on the [Shortcuts](#binding-a-button) page. With no
  controller connected, the shortcut rows are hidden. On the on-screen pad,
  give a [touch button](#touch-buttons) **Hold Turbo** or a **Toggle Turbo**
  action instead.

Every console and game uses this page, unless its own Turbo page changes
it: in the game's [Options → Controls → Turbo](in-game-menu.md#turbo), or
in [Emulator Settings](emulator-settings.md#turbo) for a whole emulator or
one game.

??? info "More detail"
    - A game may miss presses that come too fast. If turbo seems to do
      nothing, raise **Turbo Period**.
    - A **Turbo Duty Cycle** as long as the period or longer keeps the button
      pressed the whole time.
    - Turbo is off during a [netplay](netplay.md) match and a link session,
      so the players stay in step.
    - Game Boy, Game Boy Color, Super Game Boy, Game Boy Advance, NES and
      Famicom Disk System already have turbo buttons of their own. To fire
      those at your **Turbo Period** and **Turbo Duty Cycle**, use **TA / TB
      Turbo** on the console's Turbo page. See
      [Game Boy & Game Boy Advance](emulators/game-boy.md#turbo) and
      [NES and Famicom Disk System](emulators/other-systems.md#nes-and-famicom-disk-system).

## System buttons

Which buttons on your controller are `SELECT`, `START` and `MENU`. Most
controllers need nothing here: where a controller has no `SELECT`, `START`
or mode button, the app already reads its Back or Menu key as the missing
one (see [Controller buttons](controls.md#controller-buttons)). Use this
page when a button still does nothing or does the wrong thing. Pick the
button to use for each, and it then acts only as that, in the menu and in
games.

The page shows the controller you pressed last, with a row for each
button:

| Row | Value |
| --- | --- |
| **SELECT**, **START**, **MENU** | **Standard** (the controller's own button), or the button you picked |
| **Reset to defaults** | Puts this controller's three buttons back to **Standard**. It asks first |

Select a row and press `A`, then press the button to use. `B` cancels. A
button another row already had swaps with this one. Each controller model
keeps its own buttons. With no controller connected, the page says to
connect one.

While a row waits, it also takes a button from a device that isn't a
gamepad, such as a handheld's own buttons that sit beside its pad. Volume
and power are never bound.

`MENU` is optional: without one, `SELECT` + `START` opens the menu.

??? info "More detail"

    - A controller's Back key can be bound like any button.
    - A button Android has no key code for is kept by its scan code and
      shows as **Button** and a number.
    - A button you bind wins over the Back and Menu stand-ins, and a role
      you bind to another button no longer takes its stand-in.
    - A second device that also reports itself as a gamepad counts as
      another controller, so its buttons aren't taken while the first one's
      row waits.
    - Some handhelds' own apps catch a button before any game does. On the
      AYANEO Pocket Air Mini, remove AYASpace's Custom Keys action for the
      button first, or NX Redux never receives it.

## Reset to defaults

Puts **Pad vibration** and **Game rumble** back to their defaults. It asks
first: `A` resets, `B` keeps everything. Your [shortcuts](#shortcuts),
[turbo](#turbo), [system buttons](#system-buttons) and
[button layouts](#button-layout) stay: each has its own reset.
