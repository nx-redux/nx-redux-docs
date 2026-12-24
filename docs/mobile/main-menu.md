# Main Menu & Home

The main menu is split into five tabs: **Home**, **Games**, **Consoles**,
**Collections** and **Apps**. The app opens on Home, or on the first tab you
have not hidden. A page of [Android widgets](layouts.md#widgets) can sit to
the left of Home.

![Home in Minimal on a first run: the Home, Games, Consoles, Collections and Tools tabs along the top with the Recent, Search and Layout icons at the right, Pick a game selected in the accent, and New and Not started games below as outlined names](../assets/screenshots/mobile/home.webp)

Each tab and the game lists can be drawn in different styles, picked in
[Menu Layouts](layouts.md): see [Home](#home), [Games](#games-tab),
[Consoles](#consoles), [Collections](#collections), [Apps](#tools) and
[Game lists](#game-lists).

You can drive every screen with the on-screen pad, a controller or touch.
See [Controls](controls.md).

The tabs sit along the top of the screen, with the **Recent**, **Search**
and **Layout** icons at the right. Every page (Home, the other tabs and the
game lists) is laid out on the same frame: the top row, the page, and a
bottom row for the button hints and Home's pinned tools. The bottom row is
dropped when it has nothing to show.

??? info "More detail"
    - Home, Consoles, Collections, Apps and the game lists can each be a
      List, a Grid, a Carousel or Minimal (just the names).
    - While [Button hints](layouts.md#page-title-and-button-hints) is on,
      the hints start at the left of the bottom row. Beside Home's pinned
      tools they sit at the right instead.
    - A black frame with rounded corners goes round every page: 12 dp on a
      touch screen, 5 dp with a controller or a pad skin.
    - With a controller or a pad skin the top and bottom rows are lower too
      (35 dp instead of 44 dp), giving the page more room, and Home's
      pinned tools are a little smaller to fit.
    - The on-screen pad is a [pad skin](controls.md#pad-skins) drawn round
      the menu. While a controller is connected the menu has no pad and
      fills the screen.
    - On two screens the main menu stays on the bottom screen, and the top
      one shows the highlighted game's details. See
      [Dual Screens](dual-screen.md).
    - In [Kids Mode](kids-mode.md) the menu is cut down: during play
      time the **Apps** tab holds only the allowed apps, there are no pinned
      tools on Home, and a lock icon after **Search** opens the parent's PIN.

## Tabs

| Tab | What it holds |
| --- | --- |
| [**Home**](#home) | Your last game, play stats, and the games and tools you pinned |
| [**Games**](#games-tab) | Every game from every console, A to Z |
| [**Consoles**](#consoles) | One entry per system that has games in it |
| [**Collections**](#collections) | Your own lists of games |
| [**Apps**](#tools) | The built-in tools, Settings included, the App Drawer and the Android apps you added |

- **Switch tabs** with `L1` / `R1`, tap a tab, or swipe the page sideways.
  `Left` / `Right` switch tabs too.
- An empty tab, such as Collections before you make one, is left out.
  Games and Consoles show once the library has games.
- You can hide any tab in [Layouts](layouts.md#showing-and-hiding-tabs).
  `MENU` on any item still opens a hidden tab, so Settings is always
  reachable.

??? info "More detail"
    - The tab order wraps around.
    - `Left` / `Right` switch tabs:
        - in List and Minimal, and in a Vertical Carousel, always;
        - in a Grid, from the first or last column of a row (the d-pad
          moves along the row first);
        - in a Horizontal Carousel, when you push past the first or last
          item;
        - on Home, when you push past the left or right edge.
    - Holding `Left` / `Right` never runs on through the tabs: each switch
      takes a fresh press.
    - Swiping sideways switches tabs in List, Minimal and Grid. The page
      slides with your finger while the tabs and the icons stay put, and
      the tab changes once you let go past a third of the way, or flick.
    - In a horizontal Carousel a swipe moves the row. Once the row rests on
      its last card, swipe on to go to the next tab, or on its first card,
      back to the previous one.
    - Touching and holding the tab row also opens a hidden tab. If a tab you
      are on goes away, the menu moves to the next tab.

### The tab row

<a id="switching-layouts"></a>

The tab words sit at the top, on the icons' line, the current tab's word
lit in your accent. The d-pad never moves onto them; `L1` / `R1`, a tap or
a swipe switch tabs.

| Button | What it does |
| --- | --- |
| `L1` / `R1` | Switch tabs |
| `SELECT` | Open the [Game Switcher](game-switcher.md) (the **Recent** icon) |
| `START` | [Search](#search) your games (the **Search** icon) |
| `SELECT` + `Left` / `Right` | Switch this page to its previous or next layout |

??? info "More detail"
    - [Top row](layouts.md#top-row) in Layouts can hide the tab words, the
      current tab's name and each icon. With nothing left in it, the row is
      dropped and the page takes its room.
    - `SELECT` + `Left` / `Right` shows a short notice naming the new
      layout. It works with the **Layout icon** hidden too.
    - On Home and the game lists it steps the Carousel across, then on end
      on the left, then on the right, before the next layout. Consoles has
      one vertical Carousel. On two screens or a tablet, where a Carousel
      only runs across, the vertical steps are skipped and the side you
      picked is kept for later.
    - With only one tab left, an **NX Redux** title stands in its place. The
      same goes for a tab opened over another.
    - `SELECT` and `START` act when you let go of them. Pressed together,
      `SELECT` + `START` opens the highlighted item's menu, as `MENU`
      does, for a controller without a `MENU` button.

### Tips

The first time the main menu shows after the app starts, a **Tips** dialog
sums up its buttons: `MENU` for the highlighted item's menu (or `SELECT` +
`START`, or a button you set in
[System buttons](controls-settings.md#system-buttons)), `START` to search
and `SELECT` for the Game Switcher. The first game list, or the
[Games](#games-tab) tab, shows **Game list tips**: `Y` for
[Netplay](netplay.md) and `X` for the game's achievements.

**Got it** (`A`, or `B`) closes a tip until the next time the app starts.
**Don't show again** closes it for good: press `Right` to select it, then
`A`.

![The Tips dialog over the Minimal Home: MENU for the highlighted item's menu, a line for a controller with no MENU button, START searches your games and SELECT opens the Game Switcher, with Got it selected and Don't show again](../assets/screenshots/mobile/main-menu-tips.webp){ .nx-wide }

## Home

Home is the starting point: your most recent game, this month's play, the
games you pinned and shelves of games to pick from. It comes in four
layouts, **List**, **Grid**, **Carousel** and **Minimal** (the default).
Pick one in [Settings → Layouts → Home](layouts.md#home), with the
**Layout** icon, or with `SELECT` + `Left` / `Right`.

- **Continue** is your most recent game (or **Pick a game** on a fresh
  install, which opens the Consoles tab). Then come your pinned games and
  the [shelves](foldables.md#shelves): **Most played**, **New**, **Not
  started** and **Pick up again**.
- **Pinned tools** sit as small icons at the left of the bottom row, in
  every layout. When they don't all fit, the last place shows **+N**, which
  opens the **Pinned tools** sheet. `Down` from the page moves onto them.
- **This month** and **Most played** cards (the [Stats](layouts.md#home-stats))
  sit right after Continue in Grid, and to its left in Carousel.
- **Play time** reads with when you last played, such as "3h 16m ·
  Yesterday".

In every layout the buttons are the same:

| Button | What it does |
| --- | --- |
| `A` **Play** / **Resume** / **Open** | Start the game, or open the tool. **Resume** continues from its auto-save |
| `Y` **Netplay** | Play the selected game with another device. Shown for games that have [netplay](netplay.md) |
| `X` **Details** | Open the [Details panel](#details-panel) for the selected game |
| `MENU` **Options** | **Pin to Home** / **Unpin from Home**, and **Play from start** when the game has an auto-save |
| `SELECT` **Recent** | Open the [Game Switcher](game-switcher.md) |
| `START` **Search** | [Search](#search) your games |

With touch, tap an item to select it, tap it again to play or open it, and
long-press for the menu.

??? info "More detail"
    - Home's [Info](layouts.md#game-info) rows in Layouts hide the details,
      description, achievements or play time.
    - **Netplay** also leads the game's `MENU` list on Home.
    - While [Kids Mode](kids-mode.md) is on, Home shows no pinned tools.
    - `A` shows **Play** when the game has no auto-save.
    - Games without art get a generated abstract picture, so every card looks
      different.
    - On a tablet the stats are chips in the bottom panel, next to the
      tools.

### List

Everything on Home in one list, with the selected game's picture behind it
or in a box on the right, as Home's own **List art** picks.

![Home in List on a first run: Pick a game on the accent pill, then New and Not started games as rows, each with its tag](../assets/screenshots/mobile/home-layout-list.webp)

- The selected game's console sits at the top.
- **Tags.** Each row's tag after its name, a thin outlined pill, says why
  it is there: **Continue**, **New**, **Not started**, a **Most played**
  game's play time, or when a **Pick up again** game was last played.
  Pinned games have none.

| Button | What it does |
| --- | --- |
| `Up` / `Down` | Move through the list. It wraps around at either end; a held button stops at the end |
| `Left` / `Right` | Switch tab |

### Grid

Squares on an even grid, the selected one ringed and in colour. Continue
takes a wide card, followed by the This month and Most played cards, then
your pinned games and the shelves.

![Home in Grid on a first run: the Pick a game card ringed in the accent, the name line "Welcome to NX Redux · 76 games ready" at the top, and the New and Not started games as square tiles, the others in grey](../assets/screenshots/mobile/home-layout-grid.webp)

- **The name line** at the top names the selected item and why it is on Home
  (on a small screen, on a second line under the name): "Continue playing",
  "Pinned", "Added 3 days ago", "Not started yet", "Last played 3 weeks ago".
- **Art type** (Layouts → Home): **Square art** (default) or **Landscape
  art**, which makes every game, and the stats cards, two squares wide. On a
  short screen the squares are smaller, so more fit in a row.
- [Unselected art](appearance.md) in Appearance picks whether the other
  tiles are greyed.

| Button | What it does |
| --- | --- |
| D-pad | Move between the tiles |

??? info "Touch on Home"
    - Tap a card to select it, then tap it again to play or open it. This
      goes for the Continue card, pinned games and pinned tools.
    - A long press opens the same menu as `MENU`.
    - Drag up and down to scroll without selecting anything. Let go mid-drag
      and the page glides on.
    - Swipe sideways to switch tabs.

### Carousel

The same games in one row, drawn as a game list's
[Carousel](#games-carousel), with Home's own **Art type**, **Backdrop** and
**Orientation** (Horizontal, Vertical left or Vertical right).

![Home in Carousel on a first run: the Pick a game card in the middle, New and Not started games beside it in grey, and its caption below](../assets/screenshots/mobile/home-layout-carousel.webp)

- Under the selection: its console in grey, its name in your accent, then
  why it is on Home.
- The **All games**, **Most played** and **This month** cards sit to the left
  of Continue. **All games** opens the [Games](#games-tab) tab. On a fresh install
  none of them show: the row starts with **Pick a game**, which gives the
  number of games itself.

| Button | What it does |
| --- | --- |
| `Left` / `Right` | Move along the carousel. Past either end, switch tab |
| `Up` / `Down` | In a vertical carousel, move along it; `Down` past its end goes to the pinned tools |

### Minimal

The default layout. Just the names, big, on plain black: no art, no cards.

![Home in Minimal on a first run: Pick a game solid in the accent, the New and Not started games as outlined names with their tags](../assets/screenshots/mobile/home-layout-minimal.webp)

- **The list** holds the same items as [List](#list), with the same tags.
- **The selected name** is solid in your accent colour; the other names are
  its outline, fading towards the edges.
- The selected game's console sits at the top.

| Button | What it does |
| --- | --- |
| `Up` / `Down` | Move through the names. It wraps around at either end; a held button stops at the end |
| `Left` / `Right` | Switch tab |

??? info "More detail"
    - A selected name too long for the screen scrolls sideways.
    - With touch, drag the names up and down; let go and they settle on the
      name you threw them to.
    - While the pinned tools have the selection, List and Minimal keep the
      list in place but unlit, and the top names the selected tool.

## Pinning games and tools

- **Pin a game:** press `MENU` on it in a game list and choose **Pin to Home**.
  **Unpin from Home** removes it again. On Home, `MENU` on the Continue card or a
  shelf game offers **Pin to Home**, and on a pinned game **Unpin from Home**.
- **Pin a tool or an app:** press `MENU` on it in the Apps tab and choose
  **Pin to Home**. **Unpin from Home** removes it. An app can also be pinned
  from the [App Drawer](launcher.md#android-apps).
- You can pin up to **12** games. At the limit the app says
  "Pins are full (12). Unpin one first."
- While [Kids Mode](kids-mode.md) is on, a tool's menu has no **Pin**, and
  Home leaves out the pinned tools.

## Games { #games-tab }

Every game you can play, from every console and your
[Android games](launcher.md), in one list from A to Z. Hidden games are
left out. Each game opens with its own console's emulator.

The tab is an ordinary [game list](#game-lists), drawn in the game lists'
layout from [Layouts → Games](layouts.md#games-tab), under the tab row. Its
title names the selected game's console, such as **Game Boy Advance**, and
it has a game list's [title icons](#title-icons).

| Button | What it does |
| --- | --- |
| `L1` / `R1` | Switch tabs |
| `L2` / `R2` | Jump to the first game of the previous or next letter. Hold it to keep going |
| `Left` / `Right` | Switch tabs, as on the other tabs |
| `A` **Resume** / **Open** | Launch the game |
| `X` **Details** | Open the [Details panel](#details-panel) |
| `Y` **Netplay** | Play the game with another device, for games that have [netplay](netplay.md) |
| `MENU` **Options** | The game's [context menu](#context-menus) |
| `SELECT` | Open the [Game Switcher](game-switcher.md) |
| `START` | [Search](#search) all your games |

Hide the tab with **Visible** in
[Layouts → Games](layouts.md#games-tab); hidden, it still opens from `MENU`
like the other [hidden tabs](#hidden-tabs).

??? info "More detail"
    - The tab is left out while the library has no games.
    - The rows leave out the console tag: the title names the selected
      game's console.
    - The **Search** icon and `START` search every game here, not only this
      list, since the list already holds them all.
    - A ROM's `MENU` has the items of a [search result](#context-menus); an
      Android game's has the items of the
      [Android console](launcher.md#the-android-console).
    - With Button hints on, the hints sit in the bottom row: **Options**,
      **Netplay**, **Details**, then `R2` **Jump**.
    - `Left` / `Right` switch tabs as on any tab: always in List, Minimal
      and a vertical Carousel, past the ends of a row in a
      horizontal one, and from the first or last column in a Grid.
    - The highlight follows the game through a rescan, a hide or a newly
      added Android game.

## Consoles

One entry per system that has games in it, each with its logo. **Count** in
[Layouts](layouts.md#consoles) also shows how many games it holds. The tab is
drawn in its style from [Layouts](layouts.md#consoles): **List**, **Grid**,
**Carousel** (the default) or **Minimal**.

| Button | What it does |
| --- | --- |
| `A` **Open** | Open the console's [game list](#game-lists) |
| `L2` / `R2` | Jump to the previous or next letter. Hold it to keep going |
| `SELECT` **Recent** | Open the [Game Switcher](game-switcher.md) |
| `START` **Search** | [Search](#search) your games |

Collections and Apps take the same buttons, and `MENU` adds their options.
`SELECT` + `Left` / `Right` switches the tab's layout, as on Home.

??? info "More detail"
    In the List and Carousel styles the selected console's controller shows
    too, unless you set Layouts → Consoles → **Background** to **Background** or **None**
    in [Layouts](layouts.md#consoles-background).

### List { #consoles-list }

A plain list, with the selected console's controller beside it.

![Consoles tab in List style, Nintendo ES selected on the accent pill with its controller dimmed on the right](../assets/screenshots/mobile/consoles-list.webp)

`Up` on the first row wraps to the last, and `Down` on the last row wraps to
the first.

??? info "More detail"
    - Only a fresh press wraps: holding the button stops at the end.
    - Where more rows scroll in, the list fades out at that edge, with no
      scroll arrows. The highlight stays a row clear of the fade.
    - Collections and Apps lists work the same way.

### Grid { #consoles-grid }

Rows of console logos that scroll up and down, each in its own tile. The
selected one is lit, with a ring round its tile; its name sits at the top.

![Consoles tab in Grid style: console logos on tiles, Arcade selected with a ring and "Arcade · 1 game" at the top, the others in grey](../assets/screenshots/mobile/consoles-grid.webp)

- `Up` / `Down` move a row, `Left` / `Right` along it. From the first or
  last column, `Left` / `Right` switch tab.
- Swipe up and down to scroll, sideways to switch tab.

??? info "More detail: rows and columns"
    - As many columns fit as the screen's width allows, each at least a set
      width (wider for game screenshots than for logos and icons), with
      12 dp between them. Turned sideways there are always at least three.
    - The rows fill the height (at least three), and the grid comes to rest
      on a whole row. A row cut by the top or bottom edge fades out, and the
      selection stays a row clear of the edge.
    - The logos are sized by how much of the tile they cover, so wide and
      tall logos look the same size.
    - Collections and Apps in Grid work the same way, with each
      collection's name and each tool's icon in place of a logo.

### Carousel { #consoles-carousel }

A single row with the selected console's logo large in the middle, over its
controller, and its neighbours to the sides.

### Orientation

The Consoles and Home Carousels, and a game list's Carousel, can also run
**down** the screen instead of across: set **Orientation** in
[Layouts](layouts.md) to **Vertical** (a game list's and Home's to
**Vertical left** or **Vertical right**). The Collections and Apps
Carousels always run across.

- `Up` / `Down` move through the items, wrapping as a [List](#consoles-list) does.
- `Left` / `Right` switch tabs on a tab, and move a page in a game list (see
  [Game lists](#game-lists)).

<div class="grid" markdown>

<figure markdown>

![Consoles tab in horizontal Carousel, Nintendo 3DS in the accent over its controller in the middle, its neighbours grey with their counts](../assets/screenshots/mobile/consoles-carousel.webp)

<figcaption>Consoles, Horizontal</figcaption>
</figure>

<figure markdown>

![Consoles tab in vertical Carousel, Nintendo 3DS selected between its neighbours](../assets/screenshots/mobile/consoles-carousel-vertical.webp)

<figcaption>Consoles, Vertical</figcaption>
</figure>

</div>

### Minimal { #consoles-minimal }

The consoles' names alone, big, as on [Minimal Home](#minimal): the selected
one solid in your accent, the others outlined and fading away from it. `Up`
and `Down` wrap as a [List](#consoles-list) does.

![Consoles tab in Minimal, Game Boy Advance selected in the accent, the other console names outlined and fading away from it](../assets/screenshots/mobile/consoles-minimal.webp)

??? info "More detail"
    - `A` fades the other names, then the console's name flies up into the
      game list's title as its games rise in, when the game lists are
      Minimal too. `B` drops the title back into its place.
    - Collections in Minimal work the same way. A tool opens at once.

## Collections

Your own lists of games, each with its name, and its game count with
**Count** on in [Layouts](layouts.md#collections). The tab appears
once you have a collection, and `A` **Open** opens its
[game list](#game-lists). By default it is Minimal; pick its style in
[Layouts](layouts.md#collections). The styles work as on
[Consoles](#consoles).

<div class="grid" markdown>

<figure markdown>

![Collections tab in Carousel, with Castlevania in the middle](../assets/screenshots/mobile/tab-collections.webp)

<figcaption>Carousel</figcaption>
</figure>

<figure markdown>

![Collections tab in Minimal, Castlevania selected in the accent among the outlined collection names](../assets/screenshots/mobile/collections-minimal.webp)

<figcaption>Minimal</figcaption>
</figure>

</div>

To build one from a game list:

1. Press `MENU` on a game.
2. Choose **Add to collection**.
3. Pick an existing collection, or **New collection…** to make one and name
   it.

![Ace Combat 5's menu in the PlayStation 2 list, with Add to collection selected](../assets/screenshots/mobile/add-to-collection.webp)

Press `MENU` on a collection, or long-press it, to **Rename** or **Delete**
it. Delete asks first, and removes only the list: the games stay in your
library.

??? info "More detail"
    - Collections are saved in the `Collections/` folder in your home folder.
    - In the Carousel each collection is only as wide as its name, and the
      space between neighbours stays the same, so short and long names sit
      evenly along the row.

## Apps { #tools }

The built-in tools and your Android apps, each with its icon, in this order:

1. **App Drawer**, with every Android app on the phone. See
   [App Drawer](launcher.md#android-apps).
2. The Android apps you added from the App Drawer, A to Z.
3. The built-in tools: **Artwork & Metadata**, **Cheats & Patches**,
   **Device Sync**, **Game Tracker** and **RetroAchievements**.
4. **NX Settings**, the app's own [settings](settings.md). These pages write
   it as **Apps → Settings**.

By default the tab is a Grid; pick its style in
[Layouts](layouts.md#tools). The styles work as on
[Consoles](#consoles), except that the Grid's tiles are icons alone, one
size on every screen: the selected tool's name sits in the name line at the
top. When every tool fits on the screen, the Grid uses the
fewest columns that fill the rows in view, and centres the rows. With more
tools than fit, every row is full and the rest scroll.

<div class="grid" markdown>

<figure markdown>

![Tools tab in Grid: seven icon tiles centred in rows of three, All Apps ringed in the accent and named "All Apps · 1 / 7" at the top](../assets/screenshots/mobile/tab-tools.webp)

<figcaption>Grid</figcaption>
</figure>

<figure markdown>

![Tools tab in Minimal, All Apps selected in the accent among the outlined tool names](../assets/screenshots/mobile/tools-minimal.webp)

<figcaption>Minimal</figcaption>
</figure>

</div>

`A` **Open** opens the tool. `MENU` on a tool, or a long press, offers **Pin
to Home** or **Unpin from Home**, which puts it in Home's
[bottom row](#pinning-games-and-tools). On an Android app you added it also
offers **Remove from Apps**.

![The RetroAchievements tool's menu with Pin to Home, over the Tools grid with RetroAchievements named at the top](../assets/screenshots/mobile/tool-menu.webp)

The tools have their own pages: [RetroAchievements](retroachievements.md),
[Game Tracker](game-tracker.md), [Artwork & Metadata](artwork.md),
[Cheats & Patches](cheats.md), [Device Sync](device-sync.md) and
[Settings](settings.md).

??? info "More detail"
    - In the Carousel each tool is only as wide as its icon, and the space
      between neighbours stays the same.
    - RetroAchievements, Artwork & Metadata, Cheats & Patches and Device Sync
      open in the same look as Settings: large words at the bottom left under
      a small title.
    - On two screens a tool opens on the bottom screen.
    - During [Kids Mode](kids-mode.md)'s play time this tab is hidden, and an
      **Apps** tab with only the allowed apps takes its place. In the
      parent's full menu this tab starts with **Lock Kids Mode**.

## Game lists

Opening a console or a collection shows its games. The page title names the
console or collection, e.g. **Sega Genesis**. With **Count** on in Layouts it
also gives the selected game's place, such as "20 / 28". The list is drawn in
the game lists' layout from [Layouts → Games](layouts.md#games-tab): **List**,
**Grid**, **Carousel** (the default) or **Minimal**. It is the same for every
game list. Game names leave out the region and version text in brackets.

The selected game's details (genre, year, publisher), achievements and
play time ("3h 16m · Yesterday") show in a Carousel's caption and in a
Grid's name line. Each page's [Info](layouts.md#game-info) rows in Layouts
hide any of them.

| Button | What it does |
| --- | --- |
| `MENU` **Options** | Open the game's context menu |
| `SELECT` | Open the [Game Switcher](game-switcher.md) |
| `START` | [Search](#searching-a-game-list) this list |
| `X` **Details** | Open the [Details panel](#details-panel) |
| `Y` **Netplay** | Play the game with another device. Shown for games that have [netplay](netplay.md) |
| `B` | Return to the tab |
| `A` **Resume** / **Open** | Launch the game. **Resume** continues from its auto-save; **Open** shows when it has none |
| `L1` / `R1` | Jump to the first game of the previous or next letter |
| `Left` / `Right` | Move a page up or down: in List, Minimal and a vertical Carousel |

A long press on a game opens the context menu too. To start a game with an
auto-save from the beginning, choose **Play from start** in its menu.

**Jumping through a long list.** `L1` / `R1` work in every layout. They step
through the games by first letter: names starting with a digit or a symbol
come first, then `A` to `Z`, then names starting with an accented letter.
Hold one to go on letter by letter; it stops at the first and the last
letter. `Left` / `Right` move by as many games as the screen shows, and stop
at the first and last game. Hold either one to keep going.

??? info "More detail"
    - The genre shows as pills, and **Game** for a game with none. The
      details come from ScreenScraper with the art; see
      [Game info](artwork.md#game-info).
    - Achievements need you signed in to
      [RetroAchievements](retroachievements.md), and come before the play
      time.
    - On two screens the top screen shows the game's details, and a
      vertical Carousel is drawn as its horizontal one. See
      [Dual Screens](dual-screen.md).
    - The hint bar shows `B` **Back**. When the hints don't fit, `A`
      **Select** and `B` **Back** are the first to go.
    - `L1` / `R1` jump only in a console's list. Recently Played, a
      collection, Hidden games and search results aren't in name order, so
      there they do nothing. On the main menu's tabs `L2` / `R2` jump
      instead.
    - In Grid and in a horizontal Carousel, `Left` / `Right` move one game.
    - `L1` from inside a letter goes to the start of the letter before it,
      as on the handheld.

### List { #games-list }

The games as rows, the selected one on an accent pill, with its picture
filling the background or in a box on the right (see
[List art](layouts.md#list-art)).

![Game Boy Advance list in List style: Advance Wars on the accent pill, its screenshot dimmed behind the rows](../assets/screenshots/mobile/game-list-list.webp)

`Up` and `Down` wrap at the ends, as on a [tab](#consoles-list).

### Grid { #games-grid }

Rows of square tiles (or two-square-wide tiles with **Art type** on
Landscape art), scrolling up and down as on [Consoles](#consoles-grid). The
selected tile is ringed and in colour; the others are grey. The name line at
the top gives the selected game's name in your accent, with its
details on a second line. **Count** in
[Layouts](layouts.md#games-tab) adds its place in the list.

![Game Boy Advance list in Grid style: Advance Wars ringed and in colour, its name in the accent with "1 / 22" and its details at the top, the other games in grey](../assets/screenshots/mobile/game-list-grid.webp)

### Carousel { #games-carousel }

<a id="games-backdrop"></a>

The selected game is large in the middle, its neighbours to the sides in
grey. Its caption below gives its name in your accent, then one line of
play time, achievements or details. **Art type** in
[Layouts → Games](layouts.md#backdrop-art) (or the Layout panel) picks the
art:

- **3D box art** (default), **2D box art**, **Wheel** or **Mix**:
  cut-outs, spaced by each picture's width.
- **Square art**, **Landscape art** or **Portrait art**: cards in that
  shape.

**Backdrop** (on by default) shows the selected game's picture behind the
row. A cut-out Carousel with Backdrop on is what the Backdrop layout was.

<div class="grid" markdown>

<figure markdown>

![Game Boy Advance list in Carousel with 3D box art: Mario Kart - Super Circuit's box in colour in the middle, its neighbours in grey, its name in the accent and its genre pills, year and publisher below](../assets/screenshots/mobile/game-list-carousel.webp)

<figcaption>3D box art</figcaption>
</figure>

<figure markdown>

![Game Boy Advance list in Carousel with Square art: Mario Kart - Super Circuit's square card in the middle, its neighbours in grey](../assets/screenshots/mobile/game-list-carousel-square.webp)

<figcaption>Square art</figcaption>
</figure>

</div>

??? info "More detail"
    - A game without the chosen art falls back to art of the same shape.
    - On a small screen (a 3.5" handheld) the selected card sits at the
      left, with its caption beside it and the next games under it.
    - In every carousel, games, consoles and Home alike, the selected card
      is never wider than 60% of the screen, so its neighbours show.

### Minimal { #games-minimal }

The games' names alone, big, as on [Minimal Home](#minimal): no art. `Up`
and `Down` wrap as a [List](#games-list) does.

![Game Boy Advance list in Minimal, Advance Wars selected in the accent, the other game names outlined and fading away from it](../assets/screenshots/mobile/game-list-minimal.webp)

??? info "More detail"
    `A` opens the game at once.

### Vertical game lists { #game-lists-alignment }

A Carousel game list can run down the screen (see
[Orientation](#orientation)): set **Orientation** to **Vertical left** or
**Vertical right**. The selected game is large, the previous and next ones
smaller and grey, with its caption beside it.

<div class="grid" markdown>

<figure markdown>

![Vertical Carousel on the left: Mario Kart - Super Circuit's box in colour between its grey neighbours, its caption on the right](../assets/screenshots/mobile/game-list-carousel-vertical-left.webp)

<figcaption>Vertical left</figcaption>
</figure>

<figure markdown>

![Vertical Carousel on the right: Mario Kart - Super Circuit's caption on the left, its box in colour on the right between its grey neighbours](../assets/screenshots/mobile/game-list-carousel-vertical-right.webp)

<figcaption>Vertical right</figcaption>
</figure>

</div>

### Title icons

Icons sit at the right of the top row:

| Icon | What it does |
| --- | --- |
| **Recent** | Open the [Game Switcher](game-switcher.md) |
| **Search** | [Search](#searching-a-game-list) this list |
| **Layout** | Open the **Layout** panel for this page. On a game list it applies to every game list. See [Menu Layouts](layouts.md) |
| Info | Open or close the [Details panel](#details-panel) (a game list, or a game on Home) |

??? info "More detail"
    - A game list's **Layout** panel has the four layouts (**List**,
      **Grid**, **Carousel**, **Minimal**), then the layout's own rows:
      **Orientation**, **Art type** and **Backdrop** for a Carousel, **Art
      type** for a Grid, **List art** for a List.
    - **Home**, **Consoles**, **Collections** and **Apps** have a
      **Layout** icon too, for that tab's own layout. Only Home's and
      Consoles' Carousels turn vertical.
    - On a small screen (a 3.5" handheld), and on any phone held upright, only
      the **Layout** icon shows, on the main menu too, so the words keep
      their room. `SELECT` and `START` still open Recent and Search, and `X`
      the Details panel.
    - [Top row](layouts.md#top-row) in Layouts hides any of the icons.
    - Without a touchscreen, `SELECT`, `START`, `X` and Layouts stand in
      for them.

### Searching a game list

`START`, or the **Search** icon, searches only the games of the list you are
in. The prompt is titled after the list, such as **Search Sega Genesis**,
and is typed like the main [Search](#search). From the results, `B` returns
to the list, on the game you had selected in the results.
Matching works as in [Search](#how-matching-works).

??? info "More detail"
    The results are titled with the list and your words, such as **Sega
    Genesis: sonic**.

### Details panel

`X`, or the info icon, opens a panel from the right for the selected game.
It has two tabs, **Details** and **Achievements**; `L1` / `R1` or a tap
switch between them.

- **Details**: the game's screenshot with its box on the corner, then its
  genre, year and publisher, and what the game is about.
- **Achievements**: the game's achievements, while you are signed in to
  [RetroAchievements](retroachievements.md). See
  [RetroAchievements on game lists](retroachievements.md#on-game-lists)
  for its buttons.

<div class="grid" markdown>

<figure markdown>

![The Details tab over the PlayStation 2 list: Dragon Ball Z - Budokai Tenkaichi 3's screenshot with its box on the corner, Fighting · 2007 · Bandai, and its description](../assets/screenshots/mobile/details-panel.webp)

<figcaption>Details</figcaption>
</figure>

<figure markdown>

![The Achievements tab over the PlayStation 2 list: Dragon Ball Z - Budokai Tenkaichi 3, 0 of 153, its achievements with their points and descriptions, Gotta Learn the Know-How selected](../assets/screenshots/mobile/achievements-panel.webp)

<figcaption>Achievements</figcaption>
</figure>

</div>

??? info "More detail"
    - The panel opens on **Details** when the game has details.
    - Signed out, there is no Achievements tab, and a game with details
      shows them alone. A game with neither has no panel.
    - Android games have no panel. On two screens the top screen already
      shows the details, so the panel is achievements only.
    - The box on the screenshot follows the game lists'
      [Art type](layouts.md#backdrop-art) when it is a box kind.
    - Tapping the selected game's name or info line opens the panel too.
    - The panel is at least 360 dp wide and never more than 90% of the
      screen it slides over. A long text fades at the edge where more
      scrolls in.
    - With the **Details icon** hidden in Layouts, `X` still opens it, and
      the game's menu gains a **Details** item.

## Context menus

Press `MENU` on a game to see what you can do with it. The menu slides in
from the right, and depends on where the game is listed.

A menu of five items or more has two tabs: **Quick**, with what you use most,
and **More**, with the rest. `Left` / `Right`, `L1` / `R1` or a tap switch
tabs, and `Up` / `Down` move through a tab's items. A shorter menu is one
list, with no tabs.

![Ace Combat 5's context menu in the PlayStation 2 list: Play from start under Play; Pin to Home, Add to collection, Hide game and Rename under Organise; Game Settings and Change art under Set up](../assets/screenshots/mobile/context-menu.webp)

| Tab | Item | What it does |
| --- | --- | --- |
| Quick | **Play from start** | Start the game from the beginning instead of its auto-save. Shown first when the game has one |
| Quick | **Netplay** | Play the game with another device. See [Netplay](netplay.md) |
| Quick | **Pin to Home** / **Unpin from Home** | Pin the game to Home, or take it off |
| Quick | **Game Settings** | This game's own emulator settings. See [Emulator Settings](emulator-settings.md) |
| Quick | **Fetch art** | Download art for this game. See [Artwork](artwork.md) |
| Quick | **Change art** | Pick this game's pictures from every source, in place of **Fetch art** once the game has art. See [Change art](artwork.md#change-art) |
| More | **Add home screen icon** | Put the game on your phone's own home screen. See [Games on the phone's home screen](launcher.md#home-screen-icons) |
| More | **Add to collection** | Add the game to a collection, or start a new one |
| More | **Hide game** | Hide the game from its list |
| More | **Rename** | Change the name the list shows |
| More | **Emulator** | Pick which emulator runs this game. See [Emulators](emulators/index.md) |
| More | **Details** | Open the [Details panel](#details-panel). Shown only while its icon is hidden |
| More | **Remove from collection** | Take the game out of the collection you are in |

- **Hidden games** are listed in **Apps → Settings → Library → Hidden
  games**. Press `A` **Unhide** there to bring one back.
- **Unassigned games** are files in an extra ROM folder that the app could
  not match to a system. Open them from **Apps → Settings → Library →
  Unassigned games**, and use **Console** to say which system a game belongs
  to. See [Library & ROM folders](library.md).

??? info "More detail: which items show where"
    | List | Items |
    | --- | --- |
    | A console | **Play from start** when the game has an auto-save, **Netplay**, **Pin to Home**, **Add home screen icon**, **Add to collection**, **Hide game**, **Rename**, **Game Settings**, **Fetch art** (or **Change art**), and **Emulator** on systems with more than one emulator |
    | A collection | The same, with **Remove from collection** at the end |
    | [Search](#search) results and the [Games](#games-tab) tab | The same as a console |
    | Unassigned games | **Hide game**, **Rename**, **Console** |
    | The Android console | **Pin to Home** / **Unpin from Home**, **Rename**, **Fetch art** or **Change art**, then **Remove from Android games** |

    - **Pin to Home** and **Unpin from Home** are offered only while the
      Home tab is shown.
    - **Emulator** picked from the Games tab, search results or a
      collection keeps you in that list, on the same game.
    - **Fetch art** shows only for systems the art sources know, and only
      for a game with no art yet. A game that has art shows **Change art**
      instead. The Android console's menu has them too.
    - **Netplay** shows only for systems that have [netplay](netplay.md).
      When the `Y` **Netplay** hint is not on screen (touch only, Button
      hints hidden, or **Netplay hint** hidden in
      [Layouts](layouts.md#page-title-and-button-hints)), **Netplay** leads
      the menu, right after **Play from start**.
    - **Quick** also takes **Add to collection** when it would hold fewer
      than four items without it.
    - **Add home screen icon** is left out in [Kids Mode](kids-mode.md), while
      NX Redux is the phone's home screen, and with a launcher that can't add
      icons.
    - `Up` / `Down` loop round the tab's items.
    - The menu scrolls only when the screen is too short for it.
    - The Android console holds the Android games you added. See
      [Launcher Mode & Android Games](launcher.md).
    - During [Kids Mode](kids-mode.md)'s play time a game's menu keeps only
      **Play from start**, **Netplay**, **Pin to Home** / **Unpin from
      Home** and **Details**.

### Hidden tabs

When you hide a tab in [Layouts](layouts.md#showing-and-hiding-tabs), `MENU`
on any item of the main menu ends with an entry for each hidden tab
(**Games**, **Consoles**, **Collections** or **Apps**). With **Quick** and
**More** tabs, they are at the end of **More**. Pick one to open that tab over
the current one; `B` returns.

![Home with the Collections tab hidden, only Home, Games, Consoles and Tools along the top: Dragon Ball Z - Budokai Tenkaichi 3's menu with Play from start, Pin to Home and Collections, Collections selected](../assets/screenshots/mobile/hidden-tabs-menu.webp)

??? info "More detail"
    - Only a hidden tab that has something in it is offered. Items that
      have no menu of their own, such as a console, get a menu with just
      these, captioned **NX Redux**.
    - On two screens, while an Android app holds the top screen, the menu
      ends with the actions that swap, move or close it. With touch, a
      floating **Top screen** button lists the same. See
      [Dual Screens](dual-screen.md#moving-apps).

## Search

Press `START` on the main menu, or tap the **Search** icon, to search all
your games. It works from any tab. In a game list, `START` searches only that
list: see [Searching a game list](#searching-a-game-list).

1. The **Search** prompt opens, with your last search filled in.
2. Type part of a name on the [NX keyboard](about.md#keyboard) and press
   `START`, or the keyboard's **Search** key.
3. The matches open as a game list titled **Search:** and your words, such
   as **Search: mario kart**.

![The Search prompt over Home with “castlevania” typed, the NX keyboard below it with its Search key, and START Search first in the hints](../assets/screenshots/mobile/search-prompt.webp)

`B`, or a tap outside the prompt, closes it without searching.

The results list games from every console, in your game list style. In
List each row carries its console's tag, such as `GBA`. The list reads **No
results** when nothing matches.

![Search results for castlevania in Carousel style, 1 / 3: Castlevania - Aria of Sorrow's box in colour over its picture, its name in the accent with Platform, 2003 · Konami and 0 of 66 · Next: Old Bones](../assets/screenshots/mobile/search-results.webp)

| Button | What it does |
| --- | --- |
| `MENU` **Options** | The game's context menu |
| `X` **Details** | Open the [Details panel](#details-panel) |
| `Y` **Netplay** | Play the game with another device, for games that have [netplay](netplay.md) |
| `B` | Return to the tab and the item you searched from |
| `A` **Resume** / **Open** | Launch the game, from its auto-save when it has one |

??? info "More detail"
    - The **Search** icon shows once you have games.
    - On the keyboard the d-pad moves, `A` types, `X` deletes and `Y` adds a
      space. With **Settings → System → Keyboard** set to **Android**, the
      prompt has its own buttons instead, and `A` or the keyboard's Done
      searches.

### How matching works

The search looks in each game's name, its file name and its console tag.

- **Case, accents and punctuation don't matter.** `pokemon` finds
  *Pokémon*, and `pac man` finds *Pac-Man*.
- **Words can come in any order**, and each can be part of a word.
  `kart mario` finds *Mario Kart: Super Circuit*.
- **No typos.** Each word you type has to be there.

??? info "More detail"
    - **Roman numerals and digits match.** `final fantasy 6` finds *Final
      Fantasy VI*, and `vi` still finds *Virtua Fighter*.
    - **Words can be glued together.** `pacman` finds *Pac-Man*.
    - Names that start with your search come first, then names where every
      word starts a word, then the rest. Each group is A to Z.
    - Unassigned games, games without an emulator and Android games are not
      searched.
