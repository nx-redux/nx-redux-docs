# Menu Layouts

**Tools → Settings → Layouts** sets each main menu tab's and the game lists'
style, hides tabs, picks the art behind consoles and beside games, sets the
Game Switcher's layout, hides the page title, the button hints and the
game stats, and picks what shows under a game. For what each style looks like, see
[Main Menu](main-menu.md).

## The Layouts page

The Layouts page lists its groups, each with what it is set to now. Press `A`
on a group to open its page, and `B` to come back.

![Settings with Layouts highlighted in the sections: its groups Home, Games, Consoles, Collections, Tools, Game lists and Title and hints, each with what it is set to, fading at the bottom at Game Switcher](../assets/screenshots/mobile/settings-layouts.webp){ .nx-wide }

| Row | Shows |
| --- | --- |
| [**Home**](#home) | Home's layout, or **Hidden** |
| [**Games**](#games-tab) | The game lists' layout, or **Hidden** |
| [**Consoles**](#consoles) | The Consoles tab's layout, or **Hidden** |
| [**Collections**](#collections) | The Collections tab's layout, or **Hidden** |
| [**Tools**](#tools) | The Tools tab's layout, or **Hidden** |
| [**Game lists**](#game-lists) | The game lists' layout |
| [**Title and hints**](#title-and-hints) | **Show**, **Title only**, **Hints only** or **Hide** |
| [**Game Switcher**](#game-switcher) | **Full screen** or **List** |
| [**Extra info**](#extra-info) | Show, Hide (default Show) |
| [**Game info**](#game-info) | Details, Achievements (default Achievements) |
| [**Reset to defaults**](#reset-to-defaults) | |

### Group pages

A group's page has its rows at the top and a picture of how they look below
(beside the rows on a wide landscape screen, such as a phone turned
sideways). The picture changes as you change a row.

- `Left` / `Right` step the highlighted row's value. `A` flips a switch,
  steps a row of choices, or opens the list of values on a row with `›`.
- By touch, tap a switch row to flip it, tap a choice, or tap a row with `›`
  to pick from its list. See [Settings](settings.md#touch).
- Some rows only show when they apply.

??? info "More detail"
    - A hidden tab's page has no picture.
    - When a change adds or removes rows, the highlight stays on the row you
      changed.

## Home

![Layouts → Home beside the Settings sections: Layout with List selected, and a picture of List Home below](../assets/screenshots/mobile/settings-layouts-home.webp){ .nx-wide }

| Row | Values | Default | Shows |
| --- | --- | --- | --- |
| [**Visible**](#showing-and-hiding-tabs) | Show, Hide | Show | Always |
| [**New shelf**](foldables.md#shelves) | Show, Hide | Show | While Home is visible |
| [**Not started shelf**](foldables.md#shelves) | Show, Hide | Show | While Home is visible |
| [**Most played shelf**](foldables.md#shelves) | Show, Hide | Show | While Home is visible |
| [**Stats**](#home-stats) | Show, Hide | Show | While Home is visible |
| **Layout** | List, Grid, Carousel, Minimal | Minimal | While Home is visible |

### Stats { #home-stats }

**Stats** set to **Hide** removes Home's stats strip (**This month**,
**Most played**) in every Home layout. The cards keep their play time and
achievements; [Extra info](#extra-info) hides those.

??? info "More detail"
    The strip's room stays, empty: nothing on Home moves or changes size.
    The group's picture shows Home without the strip.

## Games { #games-tab }

| Row | Values | Default |
| --- | --- | --- |
| [**Visible**](#showing-and-hiding-tabs) | Show, Hide | Show |

The [Games](main-menu.md#games-tab) tab has no layout of its own: it is
drawn as the [Game lists](#game-lists) are, and its page shows their
picture.

![Layouts → Games beside the Settings sections: Visible on, with a picture of the game lists' Backdrop below](../assets/screenshots/mobile/settings-layouts-games.webp){ .nx-wide }

## Consoles

![Layouts → Consoles beside the Settings sections: Visible on and Layout Minimal selected, with a picture of the Consoles tab in Minimal below](../assets/screenshots/mobile/settings-layouts-consoles.webp){ .nx-wide }

| Row | Values | Default | Shows |
| --- | --- | --- | --- |
| [**Visible**](#showing-and-hiding-tabs) | Show, Hide | Show | Always |
| **Layout** | List, Grid, Carousel, Minimal | Carousel | While Consoles is visible |
| [**Orientation**](main-menu.md#orientation) | Horizontal, Vertical | Horizontal | While Consoles is visible and Layout is Carousel |
| [**Background**](#consoles-background) | Controller, Background, None | Controller | While Consoles is visible and Layout is List or Carousel |

### Background { #consoles-background }

What shows with the consoles in the List and Carousel styles. The row hides
while **Layout** is **Grid**.

- **Controller** (default): each console's controller, beside the list or
  behind its logo in the Carousel.
- **Background**: no controller. The selected console's own background
  picture fills the screen: as a game list's screenshot in the List style,
  dimmed as a Backdrop game list's picture in the Carousel.
- **None**: no controller and no background: plain black.

??? info "More detail"
    - The Background picture is `Roms/<console>/.media/bg.png`. A console
      without one shows plain black.
    - The Grid style shows each console's logo only.

## Collections

![Layouts → Collections beside the Settings sections: Visible on, Layout Carousel and Orientation Vertical, with a picture of the vertical collections carousel below](../assets/screenshots/mobile/settings-layouts-collections.webp){ .nx-wide }

| Row | Values | Default | Shows |
| --- | --- | --- | --- |
| [**Visible**](#showing-and-hiding-tabs) | Show, Hide | Show | Always |
| **Layout** | List, Grid, Carousel, Minimal | Minimal | While Collections is visible |
| [**Orientation**](main-menu.md#orientation) | Horizontal, Vertical | Horizontal | While Collections is visible and Layout is Carousel |

## Tools

![Layouts → Tools beside the Settings sections: Visible on and Layout Minimal selected, with a picture of the Tools tab in Minimal below](../assets/screenshots/mobile/settings-layouts-tools.webp){ .nx-wide }

| Row | Values | Default | Shows |
| --- | --- | --- | --- |
| [**Visible**](#showing-and-hiding-tabs) | Show, Hide | Show | Always |
| **Layout** | List, Grid, Carousel, Minimal | Grid | While Tools is visible |
| [**Orientation**](main-menu.md#orientation) | Horizontal, Vertical | Horizontal | While Tools is visible and Layout is Carousel |
| [**App icons**](launcher.md#app-icons) | Original, Minimal | Original | Always |

## Game lists

![Layouts → Game lists beside the Settings sections: Backdrop art 3D box art, Layout options and Achievements panel on, Layout with Backdrop selected and Orientation Horizontal](../assets/screenshots/mobile/settings-layouts-game-lists.webp){ .nx-wide }

| Row | Values | Default | Shows |
| --- | --- | --- | --- |
| [**List art**](#list-art) | Screenshot, Mix, 3D box art, 2D box art, Wheel, None | Screenshot | When Layout is List |
| [**Backdrop art**](#backdrop-art) | 3D box art, 2D box art, Wheel | 3D box art | Always |
| [**Layout options**](#layout-options-and-details-panel) | Show, Hide | Show | Always |
| [**Details panel**](#layout-options-and-details-panel) | Show, Hide | Show | Always |
| [**Alignment**](main-menu.md#game-lists-alignment) | Left, Right | Left | When Orientation is Vertical |
| **Layout** | List, Grid, Carousel, Backdrop, Minimal | Backdrop | Always |
| [**Orientation**](main-menu.md#orientation) | Horizontal, Vertical | Horizontal | When Layout is Carousel or Backdrop |

??? info "More detail"
    - These rows also set how the [Games](main-menu.md#games-tab) tab is
      drawn.
    - On two screens the top screen shows the selected game's details, so
      there is no **Orientation** row, and a vertical Carousel or Backdrop
      is drawn as its horizontal one. Your setting is kept for a single
      screen. See [Dual Screens](dual-screen.md).

### List art

The picture a game list shows in the List style:

- **Screenshot** (default): the game's screenshot fills the background.
- **Mix**, **3D box art**, **2D box art** or **Wheel**: that picture, whole,
  in a box on the right.
- **None**: no picture and no background.

A game without the picture you picked shows its screenshot full-screen
instead. Mix, 2D box art and Wheel come from [Artwork](artwork.md), and
[Change art](artwork.md#change-art) can pick them one game at a time.

??? info "More detail"
    - With a box, the game names always stop short of it.
    - **None** applies to every List-style list below the tabs, game lists
      and collections alike.
    - A boxed kind falls back like the Backdrop box does: see
      [Which picture shows where](#which-picture-shows-where).

### Backdrop art

The box in a Backdrop row: **3D box art** (default), **2D box art** or
**Wheel**. The background stays the screenshot.

Backdrop art also sets the box in the game panel and the
[Game Switcher](game-switcher.md#the-picture), in every layout, so the row
shows whatever the Layout is.

When you pick a 2D box, 3D box or wheel in
[Change art](artwork.md#which-layout-shows-it), the app asks **Show this
picture?** and can switch this row, and **List art**, to match.

??? info "More detail"
    - A wheel keeps its own shape instead of being cut into a case.
    - A game without the picture you picked shows its 3D box art, then its 2D
      box art, then its wheel, else a placeholder box.

### Which picture shows where

- **Backgrounds, Carousel, Grid and Home tiles:** the screenshot, or the
  SteamGridDB art the layout's Art type picks. A game without any shows
  generated abstract art. See
  [SteamGridDB art](artwork.md#steamgriddb-art).
- **Boxes, the game panel and the Game Switcher:** the kind **Backdrop art**
  names, then 3D box art, then 2D box art, then the wheel. **List art**'s
  boxed kinds fall back the same way.
- **SteamGridDB hero art** shows behind a game list, before the screenshot.

See [Artwork](artwork.md#where-each-image-shows) for every place.

### Layout options and Details panel { #layout-options-and-details-panel }

On a device with a touchscreen, a game list's title has
[icons](main-menu.md#title-icons) at its right: **Recent**, **Search**,
**Layout** and an info icon for the
[Details panel](main-menu.md#details-panel). These two rows hide the last
two.

- **Layout options** set to **Hide** removes the **Layout** icon. That icon
  opens a grid of every game list layout, and picking one sets the
  [Game lists](#game-lists) rows for every game list. Hidden, change the
  layout here instead.
- **Details panel** set to **Hide** removes the info icon and the `X`
  **Details** hint. `X` still opens the panel, and the game's `MENU`
  menu gains a **Details** item.

??? info "More detail"
    - The Layout grid shows a glyph for List, Grid, Carousel, Carousel
      vertical left and right, Backdrop, Backdrop vertical left and right,
      and Minimal. The layout in use is bright, the others dim. On two
      screens it leaves out the vertical ones.
    - The info icon, the hint and the **Details** item show for a game that
      has details, or achievements while you are signed in to
      [RetroAchievements](retroachievements.md). Android games have neither.

## Title and hints

![Layouts → Title and hints beside the Settings sections: Page title, Button hints and Netplay hint all on, with a picture of a game list with its title below](../assets/screenshots/mobile/settings-layouts-title-hints.webp){ .nx-wide }

| Row | Values | Default | Shows |
| --- | --- | --- | --- |
| [**Page title**](#page-title-and-button-hints) | Show, Hide | Show | Always |
| [**Button hints**](#page-title-and-button-hints) | Show, Hide | Show | Always |
| [**Netplay hint**](#netplay-hint) | Show, Hide | Show | When Button hints is Show, on a phone with netplay |

### Page title and button hints

- **Page title** set to **Hide** empties the title row: a game list's
  title and info line, Home's stats strip, and the console's name and count
  above a Grid. The main menu's tabs always show.
- **Button hints** set to **Hide** removes the hints along the bottom of
  the game lists, Recent, search results and the tools. The main menu's
  tabs have no hint bar: with the hints shown, up to three sit at the right
  of the tab row instead, where there is room.

Neither moves anything: a row whose content is hidden keeps its room, so
every layout shows the same rows, tiles and cards whatever these are set
to. Other screens, such as Settings and the in-game menu, keep both. The
**Title and hints** row on the Layouts page sums up the two: **Show**,
**Title only**, **Hints only** or **Hide**.

When a bar has more hints than fit, `A` **Select** and `B` **Back** are
dropped first, since those buttons do what you'd expect.

!!! note
    Hints only show while a controller is connected or the menu's
    [pad skin](controls.md#pad-skins) shows. With touch alone there are
    none, and a game list still keeps the hint bar's row, so connecting a
    controller moves nothing.

??? info "More detail"
    - The same goes for [Stats](#home-stats), [Extra info](#extra-info),
      signing in to or out of RetroAchievements, and one or two screens:
      none of them moves or resizes a layout.
    - Every List tab starts its rows at the same height and shows the same
      number of rows as Home and Games.
    - With the title hidden a game list shows no info line at all, not in
      the hint bar's row either. A Carousel's or Backdrop's caption keeps
      its info.
    - In the full-screen
      [Game Switcher](game-switcher.md#play-time-and-achievements) with the
      hints hidden, the selected game's info moves down into the hint
      bar's row.
    - A game list's icons stay at the top right.

#### Netplay hint { #netplay-hint }

**Netplay hint** set to **Hide** takes `Y` **Netplay** out of the hint bar
and leaves the rest of it. `Y` still works, and **Netplay** leads a game's
`MENU` menu, after **Play from start**, in game lists. With **Button
hints** hidden, Netplay is handled this way too, and on Home and the Games
tab it always leads the menu.

**Recent** and **Search** are never hints in a game list: they are icons
at the right of its title. On the main menu they are icons at the top
right, and while Button hints is on they can also be hints at the right of
the tab row. `SELECT` and `START` open them too.

## Game Switcher

![Layouts → Game Switcher beside the Settings sections: Layout Full screen, with a picture of the full-screen Game Switcher on Advance Wars below](../assets/screenshots/mobile/settings-layouts-game-switcher.webp){ .nx-wide }

| Row | Values | Default |
| --- | --- | --- |
| [**Layout**](#game-switcher-layout) | Full screen, List | Full screen |

### Layout { #game-switcher-layout }

How the [Game Switcher](game-switcher.md) draws your recent games:

- **Full screen** (default): one game at a time, its picture filling the
  screen. `LEFT` / `RIGHT` move between games.
- **List**: the games as a List-style game list titled **Recent**, the
  selected game's picture behind the rows. `UP` / `DOWN` move between games.

## Extra info

**Extra info** set to **Hide** removes the info under a game (its play
time, its genre, year and publisher, and its achievements) from the main
menu, the game lists and the Game Switcher, for a cleaner look. Unlike the page
title and hints, it works in every mode: touch alone, with a controller,
portrait or landscape.

??? info "More detail: what it hides"
    - **Home** leaves the play time and achievements off the Continue card,
      pinned games and the [shelves](foldables.md#shelves). Its stats strip
      follows [Stats](#home-stats) instead.
    - A **List**, **Grid** or **Minimal** game list leaves the selected
      game's info line out from under its title. The line's room stays.
    - **Carousel** and **Backdrop** captions show only the name, horizontal
      and vertical alike.
    - The [Game Switcher](game-switcher.md#play-time-and-achievements)
      leaves out its info line, in both layouts.
    - A console's or collection's game count stays, and the
      [in-game menu](in-game-menu.md), the [Game Tracker](game-tracker.md)
      and [RetroAchievements](retroachievements.md) keep all their info.

## Game info { #game-info }

**Game info** picks what a game shows besides its play time, in the game
lists, on Carousel Home and in the Game Switcher:

- **Details**: the game's genre, then its year and publisher.
- **Achievements** (default): your
  [RetroAchievements](retroachievements.md) progress and the next
  achievement to go for, when you are signed in and the game has
  achievements. Any other game shows its details.

![Astro Boy - Omega Factor in Backdrop with Game info on Details: its play time and a Platform pill, then 2003 · THQ](../assets/screenshots/mobile/game-info-achievements.webp){ .nx-wide }

??? info "More detail"
    - A **List**, **Grid** or **Minimal** game list has one info line under
      its title. A game you have played shows its play time there. A game
      you have not shows what this row picks; when it has none of that,
      the other kind; and when it has neither, a **Game** tag.
    - A Carousel's or Backdrop's caption has room for the play time and
      what this row picks. Achievements come before the play time.
    - The selected Grid tile shows the game's name only.
    - The genre shows as solid white pills, and **Game** when the game has
      none stored, as Android games do.
    - The details come from ScreenScraper, with the art or in the
      background for the game you rest on. See
      [Game info](artwork.md#game-info).
    - [Extra info](#extra-info) set to **Hide** removes both.

## Showing and hiding tabs

Set a tab's row to **Hide** to take it out of the tab row. Hide all of them
for a Home-only menu.

A hidden tab is still one press away, and so is Settings, which lives in
Tools:

- Press `MENU` on any item of the main menu. After the item's own options,
  the menu offers **Games**, **Consoles**, **Collections** and **Tools**
  for each tab that is hidden and has something in it.
- Or touch and hold the tab row (or the **NX Redux** title).

The tab opens over the current one. `B` **Back** returns to the tab
underneath, where you left it.

??? info "More detail"
    - With only one tab left, the tab row is replaced by an **NX Redux**
      title, `L1` / `R1` have nothing to switch to, and `Up` never moves onto
      the title.
    - A `MENU` menu that holds only the hidden tabs is captioned **NX Redux**.
    - The opened tab uses its own layout, with its name as the title. `A`
      opens items as usual and `MENU` gives their options.
    - In it, `L1` / `R1` and `Left` / `Right` past the ends do not switch
      tabs; a Grid wraps around instead, and `Up` never moves onto the title.
    - A game you start from it brings you back to the main menu's own tab
      afterwards.
    - It drops back to the tab underneath by itself when you show its tab
      again, or when it is emptied.
    - Home's **Pick a game** opens a hidden Consoles tab the same way.
      While that tab is hidden, a long press on **Pick a game** also opens
      the hidden-tab menu, which is how touch reaches it when the tab row is
      hidden.

## Reset to defaults

**Reset to defaults** puts every row on the Layouts group pages back to its
default. It asks first: `A` resets, `B` keeps everything.

??? info "More detail: what it resets"
    Every tab shown (Games too), each tab's layout and orientation, the
    shelves and Home's **Stats**, the game lists' layout, orientation and
    alignment,
    the Consoles **Background**, **List art**, **Backdrop art**, **Layout
    options**, **Details panel**, **Page title**, **Button hints** and
    **Netplay hint**, the Game Switcher's **Layout**, **Extra info** and
    **Game info**.

??? info "Games without artwork"
    A game with no screenshot or box art gets a generated abstract picture,
    the same one every time. To fetch real art, press `MENU` on a game and
    choose **Fetch art**, or use [Artwork](artwork.md) for many games at
    once.
