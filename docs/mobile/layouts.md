# Menu Layouts

**Apps → Settings → Layouts** sets each main menu tab's layout and its
options, hides tabs, shelves and parts of the page title, picks what shows
about a game, and sets the top row, the button hints and the Game
Switcher. For what each layout looks like, see [Main Menu](main-menu.md).

## The Layouts page

The Layouts page lists its groups, each with what it is set to now. Press `A`
on a group to open its page, and `B` to come back.

![Settings with Layouts open: under Tabs, Home Minimal, Games Backdrop, Consoles Carousel, Collections Minimal and Tools Grid, then Every page with Top row fading at the bottom](../assets/screenshots/mobile/settings-layouts.webp){ .nx-wide }

| Row | Shows |
| --- | --- |
| **Tabs** | |
| [**Home**](#home) | Home's layout, or **Hidden** |
| [**Games**](#games-tab) | The game lists' layout (**Backdrop** for a Carousel with Backdrop on), or **Hidden** |
| [**Consoles**](#consoles) | The Consoles tab's layout, or **Hidden** |
| [**Collections**](#collections) | The Collections tab's layout, or **Hidden** |
| [**Apps**](#tools) | The Apps tab's layout, or **Hidden** |
| [**Widgets**](#widgets) | **Shown**, **Locked** or **Hidden** |
| **Every page** | |
| [**Top row**](#top-row) | **Show**, **Hide** or **Custom** |
| [**Button hints**](#page-title-and-button-hints) | **Show** or **Hide** |
| [**Game Switcher**](#game-switcher) | **Full screen** or **List** |
| [**Reset to defaults**](#reset-to-defaults) | |

### Group pages

Every tab's page has the same order: **Visible**, **Layout**, the layout's
own options under its name, then the tab's own groups (**Shelves**,
**Page title**, **Info**).

- `Left` / `Right` step the highlighted row's value. `A` flips a switch,
  steps a row of choices, or opens the list of values on a row with `›`.
- By touch, tap a switch row to flip it, tap a choice, or tap a row with `›`
  to pick from its list. See [Settings](settings.md#touch).
- Some rows only show when they apply. A hidden tab's page keeps only
  **Visible**.

??? info "More detail"
    - When a change adds or removes rows, the highlight stays on the row you
      changed.
    - First setup shows a picture of each layout; Settings doesn't.
    - On a narrow screen a group page's first line names its whole path,
      such as **Settings / Layouts / Home**.
    - On every page, `SELECT` + `Left` / `Right` steps to the previous or
      next layout without opening Settings. See
      [Main Menu](main-menu.md#switching-layouts).

## Home

![Layouts → Home: Visible on, Layout Minimal, then the Shelves group with New, Not started, Most played and Pick up again all on](../assets/screenshots/mobile/settings-layouts-home.webp){ .nx-wide }

| Row | Values | Default | Shows |
| --- | --- | --- | --- |
| [**Visible**](#showing-and-hiding-tabs) | Show, Hide | Show | Always |
| **Layout** | List, Grid, Carousel, Minimal | Minimal | While Home is visible |
| [**List art**](#list-art) | Screenshot, Mix, 3D box art, 2D box art, Wheel, None | Screenshot | Layout List |
| **Art type** | Grid: Square art, Landscape art. Carousel: see [Art type](#backdrop-art) | Square art, 3D box art | Layout Grid or Carousel |
| [**Orientation**](main-menu.md#orientation) | Horizontal, Vertical left, Vertical right | Horizontal | Layout Carousel |
| [**Backdrop**](#backdrop-art) | On, Off | On | Layout Carousel |
| **Shelves**: [**New**, **Not started**, **Most played**, **Pick up again**](foldables.md#shelves) | Show, Hide | Show | While Home is visible |
| [**Page title**](#page-title-and-button-hints): **Console**, **Name** | Show, Hide | Show | While Home is visible |
| [**Info**](#game-info): **Details**, **Description**, **Achievements**, **Play time** | Show, Hide | Show | On a phone's single screen |
| **Info**: [**Stats**](#home-stats) | Show, Hide | Show | While Home is visible |

Home's art rows are its own: changing them leaves the game lists alone.

### Stats { #home-stats }

**Stats** set to **Hide** removes Home's **This month** and **Most played**
cards in every Home layout (on a tablet, the chips in the bottom panel).
The games keep their play time and achievements; Home's
[Info](#game-info) rows hide those.

## Games { #games-tab }

<a id="game-lists"></a>

The Games page sets the [Games](main-menu.md#games-tab) tab and every game
list: a console's, a collection's, search results and Recent.

![Layouts → Games: Visible on, Layout Carousel, then under Carousel Orientation Vertical right, Art type 3D box art and Backdrop on, with Page title below](../assets/screenshots/mobile/settings-layouts-games.webp){ .nx-wide }

| Row | Values | Default | Shows |
| --- | --- | --- | --- |
| [**Visible**](#showing-and-hiding-tabs) | Show, Hide | Show | Always (hides the Games tab only) |
| **Layout** | List, Grid, Carousel, Minimal | Carousel | Always |
| [**Orientation**](main-menu.md#orientation) | Horizontal, Vertical left, Vertical right | Horizontal | Layout Carousel, one screen |
| [**Art type**](#backdrop-art) | 3D box art, 2D box art, Wheel, Mix, Square art, Landscape art, Portrait art | 3D box art | Layout Carousel |
| [**Backdrop**](#backdrop-art) | On, Off | On | Layout Carousel |
| **Art type** | Square art, Landscape art | Square art | Layout Grid |
| [**List art**](#list-art) | Screenshot, Mix, 3D box art, 2D box art, Wheel, None | Screenshot | Layout List |
| [**Page title**](#page-title-and-button-hints): **Console**, **Name**, **Count** | Show, Hide | **Console** and **Name** Show, **Count** Hide | Always |
| [**Info**](#game-info): **Details**, **Description**, **Achievements**, **Play time** | Show, Hide | Show | On a phone's single screen |

??? info "More detail"
    - On two screens the top screen shows the selected game's details, so
      there is no **Orientation** row, and a vertical Carousel is drawn
      horizontally. Your setting is kept for a single screen. See
      [Dual Screens](dual-screen.md).
    - A Grid with Landscape art draws tiles two squares wide, at least two
      across.

### Art type and Backdrop { #backdrop-art }

A Carousel's **Art type** picks what each game is drawn as:

- **3D box art** (default), **2D box art**, **Wheel** or **Mix**: cut-outs,
  spaced by each picture's own width.
- **Square art**, **Landscape art** or **Portrait art**: cards in that
  shape, from [SteamGridDB](artwork.md#steamgriddb-art).

A game without the chosen art falls back to art of the same shape.

**Backdrop** set to **On** (default) shows the selected game's picture
behind the row: its SteamGridDB hero, else its screenshot, else its
landscape art. Switching it never moves the row. A Carousel with a cut-out
Art type and Backdrop on is the old Backdrop layout.

??? info "More detail"
    - When Art type is a box kind (3D box, 2D box, Wheel or Mix), the game
      panel, the [Game Switcher](game-switcher.md#the-picture) and the top
      screen show that box too. With a card kind they keep the box kind
      you used before, 3D box art if none.
    - A box falls back to the game's 3D box art, then its 2D box art, then
      its wheel, else a placeholder.

### List art

The picture a List shows:

- **Screenshot** (default): the game's screenshot fills the background.
- **Mix**, **3D box art**, **2D box art** or **Wheel**: that picture, whole,
  in a box on the right.
- **None**: no picture and no background.

A game without the picture you picked shows its screenshot full-screen
instead. Mix, 2D box art and Wheel come from [Artwork](artwork.md), and
[Change art](artwork.md#change-art) can pick them one game at a time.

??? info "More detail"
    - With a box, the game names always stop short of it.
    - **None** applies to every List below the tabs, game lists and
      collections alike.

### Which picture shows where

- **Backgrounds:** the SteamGridDB hero, then the screenshot, then
  landscape art. A game without any shows generated abstract art.
- **Carousel and Grid:** the kind **Art type** picks. See
  [SteamGridDB art](artwork.md#steamgriddb-art).
- **Boxes, the game panel and the Game Switcher:** as
  [Art type and Backdrop](#backdrop-art) says.

See [Artwork](artwork.md#where-each-image-shows) for every place.

## Consoles

| Row | Values | Default | Shows |
| --- | --- | --- | --- |
| [**Visible**](#showing-and-hiding-tabs) | Show, Hide | Show | Always |
| **Layout** | List, Grid, Carousel, Minimal | Carousel | While Consoles is visible |
| [**Orientation**](main-menu.md#orientation) | Horizontal, Vertical | Horizontal | Layout Carousel |
| [**Background**](#consoles-background) | Controller, Background, None | Controller | Layout List or Carousel |
| [**Page title**](#page-title-and-button-hints): **Name**, **Count** | Show, Hide | **Name** Show, **Count** Hide | While Consoles is visible |

### Background { #consoles-background }

What shows with the consoles in the List and Carousel layouts:

- **Controller** (default): each console's controller, beside the list or
  behind its logo in the Carousel.
- **Background**: no controller. The selected console's own background
  picture fills the screen, dimmed in the Carousel.
- **None**: no controller and no background: plain black.

??? info "More detail"
    - The Background picture is `Roms/<console>/.media/bg.png`. A console
      without one shows plain black.
    - The Grid shows each console's logo only.

## Collections

| Row | Values | Default | Shows |
| --- | --- | --- | --- |
| [**Visible**](#showing-and-hiding-tabs) | Show, Hide | Show | Always |
| **Layout** | List, Grid, Carousel, Minimal | Minimal | While Collections is visible |
| [**Page title**](#page-title-and-button-hints): **Name**, **Count** | Show, Hide | **Name** Show, **Count** Hide | While Collections is visible |

## Apps { #tools }

| Row | Values | Default | Shows |
| --- | --- | --- | --- |
| [**Visible**](#showing-and-hiding-tabs) | Show, Hide | Show | Always |
| **Layout** | List, Grid, Carousel, Minimal | Grid | While Apps is visible |
| [**Page title**](#page-title-and-button-hints): **Name**, **Count** | Show, Hide | **Name** Show, **Count** Hide | While Apps is visible |
| [**App icons**](launcher.md#app-icons) | Original, Minimal | Original | Always |

## Widgets

The Widgets page holds Android widgets from the apps on your device, such as
a clock, a calendar or your music player. It sits to the left of Home, and
is off until you turn it on here.

| Row | Values | Default |
| --- | --- | --- |
| **Visible** | Show, Hide | Hide |
| **Lock** | On, Off | Off |

- **Lock** set to **On** keeps your widgets as they are: a long press and
  `Y` don't open Edit, so nothing is moved, resized or removed by
  accident. An empty page can still get its first widget.
- **Open the page** with `L1`, `Left` or a swipe from Home, as for any
  [tab](main-menu.md#tabs), or go right past the last tab. It has no top row
  and no word among the tabs. The app never opens on it.

### Adding widgets

An empty page reads **Add widgets from the apps installed on this device.**

1. Press `A`, or tap **Add widget**.
2. Pick an app. Each one shows how many widgets it has, and opens to a
   picture of each with its name and its size, such as **2 × 1**.
3. Pick a widget. Android may ask to allow it first, and some widgets open
   a setup page of their own.

The page is then in Edit, with the new widget selected. To add more, press
`Y` **Edit**, then `X` **Add widget**.

### With a controller or the pad

| Button | What it does |
| --- | --- |
| D-pad | Move between the widgets |
| `A` **Open** | Open the widget's app |
| `Y` **Edit** | Change the page |

In Edit, `A` **Select** opens the widget's menu, `X` **Add widget** adds one
and `B` **Done** ends Edit. The menu has:

- **Move**: `Left` / `Up` move the widget earlier on the page, `Right` /
  `Down` later. `A` ends the move.
- **Size**: `Left` / `Right` change its width, `Up` / `Down` its height. `A`
  ends it.
- **Remove** takes it off the page.

The buttons inside a widget work by touch only.

### By touch

- Tap a widget to select it. Your next taps go to the widget itself.
- Long-press anywhere on the page to edit. Drag a widget to move it, or drag
  a handle on the left, right or bottom edge to resize it. The cross at its
  corner removes it, and the floating **+** adds one.
- Tap outside the widgets to end Edit.

??? info "More detail"
    - The **Widgets** row is left out on a device without Android widgets.
    - The page is hidden in [Kids Mode](kids-mode.md), and while the menu is
      on a [second screen](dual-screen.md).
    - Hiding the page keeps its widgets for when you show it again.
    - Uninstall an app and its widgets leave the page.
    - Your widgets stay on this device: Android's backup doesn't bring them
      to another one.

## Page title and button hints

Each tab's **Page title** group shows or hides the parts of the line under the
top row: the selected game's **Console**, the page's **Name** and its
**Count**. **Count** is hidden by default. It is the selected game's place in
a list and on the Apps tab, such as **3 / 15**, and the number of games on
Consoles and Collections. A hidden part is left out and the rest closes up;
the line goes only when all of it is hidden.

In a console's game list the console's name stands in the top row. It
follows the Games tab's **Console**, not [Tab name](#top-row); a
collection's name follows **Tab name**.

**Button hints** (on the Layouts page) set to **Hide** removes the hints
from the main menu's bottom row and the game lists. Hints share that row
with Home's pinned tools, and the row is dropped when it has nothing to
show. The Game Switcher and the Widgets page follow it too. The apps,
Settings and the in-game menu always keep their hints.

When a bar has more hints than fit, `A` **Select** and `B` **Back** are
dropped first, since those buttons do what you'd expect.

!!! note
    Hints only show while a controller is connected or the menu's
    [pad skin](controls.md#pad-skins) shows. With touch alone there are
    none.

??? info "More detail"
    No on/off setting moves a layout: hiding a title part, the stats, an
    info line or the hints, signing in to or out of RetroAchievements, and
    one screen or two all leave every layout's rows, tiles and cards where
    they were.

### Netplay hint { #netplay-hint }

With **Button hints** on, on a phone with netplay, the Button hints page
has a **Netplay hint** row. Set to **Hide**, it takes `Y` **Netplay** out of
the hint bar and leaves the rest. `Y` still works, and **Netplay** leads a
game's `MENU` menu, after **Play from start**. With **Button hints**
hidden, Netplay is handled this way too.

## Info { #game-info }

<a id="extra-info"></a>

Home's and Games' **Info** group, and the Game Switcher's, pick what shows
about the selected game:

- **Details**: its genre, year and publisher.
- **Description**: its synopsis (Home and the game lists).
- **Achievements**: your [RetroAchievements](retroachievements.md)
  progress, when you are signed in and the game has achievements.
  Achievements come before the play time.
- **Play time**: how long you've played it and when you last did.

All are shown by default. The Info rows apply on a phone's single screen
only: a tablet and two screens always show everything.

??? info "More detail"
    - The details come from ScreenScraper, with the art or in the
      background for the game you rest on. See
      [Game info](artwork.md#game-info).
    - The genre shows as pills, and **Game** when the game has none
      stored, as Android games do.
    - The [in-game menu](in-game-menu.md), the
      [Game Tracker](game-tracker.md) and
      [RetroAchievements](retroachievements.md) keep all their info.

## Top row

<a id="layout-options-and-details-panel"></a>

The top row holds the tab names and the icons at its right. Its page shows
or hides each, all **Show** by default:

![Layouts → Top row: Tabs, Tab name, Recent icon, Search icon, Layout icon and Details icon, all on](../assets/screenshots/mobile/settings-layouts-top-row.webp){ .nx-wide }

| Row | Hidden |
| --- | --- |
| **Tabs** | The tab names leave the top row; the row and its icons stay. |
| **Tab name** | With **Tabs** hidden, the current tab's name no longer stands in their place. A collection's game list loses its name too. |
| **Recent icon** | `SELECT` still opens Recent. |
| **Search icon** | `START` still opens Search. |
| **Layout icon** | The layout changes here, or with `SELECT` + `Left` / `Right`. |
| **Details icon** | `X` still opens the [Details panel](main-menu.md#details-panel), and a game's `MENU` menu offers **Details**. |

With nothing left in it, the top row is dropped and the page takes its
room. The Layouts page sums it up as **Show**, **Hide** or **Custom**.

## Game Switcher

| Row | Values | Default |
| --- | --- | --- |
| [**Layout**](#game-switcher-layout) | Full screen, List | Full screen |
| [**Info**](#game-info): **Details**, **Achievements**, **Play time** | Show, Hide | Show |

### Layout { #game-switcher-layout }

How the [Game Switcher](game-switcher.md) draws your recent games:

- **Full screen** (default): one game at a time, its picture filling the
  screen. `LEFT` / `RIGHT` move between games.
- **List**: the games as a List titled **Recent**, the selected game's
  picture behind the rows. `UP` / `DOWN` move between games.

## Showing and hiding tabs

Set a tab's row to **Hide** to take it out of the tab row. Hide all of them
for a Home-only menu.

A hidden tab is still one press away, and so is Settings, which lives in
Apps:

- Press `MENU` on any item of the main menu. After the item's own options,
  the menu offers **Games**, **Consoles**, **Collections** and **Apps**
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
    Every tab shown (Games too), the [Widgets](#widgets) page hidden with its
    **Lock** off (your widgets are kept), each tab's layout, orientation and
    art rows, the shelves, **Stats**, the Consoles **Background**, every
    **Page title**, **Info** and **Top row** row, **Button hints**, **Netplay
    hint** and the Game Switcher's **Layout**.

??? info "Games without artwork"
    A game with no screenshot or box art gets a generated abstract picture,
    the same one every time. To fetch real art, press `MENU` on a game and
    choose **Fetch art**, or use [Artwork](artwork.md) for many games at
    once.
