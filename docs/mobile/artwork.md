# Artwork

**Tools → Artwork & Metadata** fetches box art and screenshots for your games, and
each game's [info](#game-info): its synopsis, genre, year and publisher. It
works through your whole library in the background, and you can keep playing
while it runs.

![Tools → Artwork & Metadata: a small Artwork & Metadata label with Fetch missing details (lit), Fetch by console and Settings as large words at the bottom left](../assets/screenshots/mobile/artwork.webp){ .nx-wide }

The page opens with the actions as large words at the bottom left, under a
small **Artwork & Metadata** label. While a fetch runs or is paused, a line at the top
of the page shows how far it is. `A` opens
a word and `B` goes back to Tools. The words are:

| Row | What it does |
| --- | --- |
| **Fetch missing details** | Fetches art and info for every game that lacks some. Reads **Fetch all details** when **Replace existing art** is on. |
| **Fetch by console** | Fetches art for one console. |
| **Progress** | Shows the current or last fetch, and resumes a paused one. Only shown while there is a fetch, until you choose **Done** there. |
| **Settings** | What to fetch, your ScreenScraper login and SteamGridDB key, **Clear unused images**, **Optimize images** and **Reset artwork**. See [Settings](#settings). |

??? info "More detail"

    - A source that stopped gets a note at the top of the page.
    - Unassigned games, and folders whose tag no art source knows, are left
      out of the counts and are never fetched.

## Where the art comes from

The app asks three sources in turn, each only for what a game still lacks.

- **ScreenScraper** and **libretro-thumbnails** work with nothing from you.
  A free ScreenScraper account goes much further.
- **SteamGridDB** is only used with your own free API key. It adds
  [square, landscape, portrait and hero art](#steamgriddb-art) for the Grid
  and Carousel, and logos when ScreenScraper has no wheel. See
  [Accounts and keys](#accounts-and-keys).

While no key is set, the Artwork page shows a card, **Better art for Grid
and Carousel**. **Add key** opens [Settings](#settings) with the key prompt
open, and **Not now** hides the card for good. On touch, its
**steamgriddb.com** link opens the page where you get a key.

??? info "More detail: the order of sources"

    | Art | Sources, in order |
    | --- | --- |
    | **Box art** (3D box) | ScreenScraper 3D box |
    | **2D box art** | ScreenScraper, then libretro-thumbnails |
    | **Screenshot** | ScreenScraper, then libretro-thumbnails |
    | **Wheel** | ScreenScraper, then SteamGridDB logos |
    | **Mix** | ScreenScraper, else the app builds one |
    | **Square**, **landscape**, **portrait** and **hero art** | SteamGridDB |

    - A game with its box art and a screenshot is skipped, unless **Replace
      existing art** is on.
    - Without a 3D box, a 2D box is used as the game's box.
    - Without a screenshot, landscape art stands in for it.
    - The 2D box, wheel, mix and SteamGridDB's kinds are only fetched while
      their switches are on in [Settings](#settings).
    - A kind SteamGridDB has none of for a game is remembered and not asked
      for again, unless **Replace existing art** is on or you reset that
      kind.
    - When a source runs out of requests or stops answering, the fetch carries
      on with the others. The Artwork page shows a note for the source that
      stopped.

## Fetching art

### The whole library or one console

Choose **Fetch missing details** for everything, or **Fetch by console** to pick
one. Fetch by console lists each console with how many of its games lack
art, such as **Dreamcast 6 missing**. Press `A` **Fetch** on one.

![Artwork → Fetch by console beside the Artwork page, listing each console with its missing count, such as Doom 2 missing](../assets/screenshots/mobile/artwork-fetch-by-console.webp){ .nx-wide }

First-run setup can start the same fetch for you. See
[Getting Started](getting-started.md).

??? info "More detail"

    - If there is nothing to fetch, the app says **Every game has its
      details**, or **Every *console* game has its details** for one console.
    - In first-run setup, the **Fetch artwork** step's **Fetch now** starts
      **Fetch missing details** in the background, or **Fetch all details** with
      **Replace existing art** on.

### Progress

Starting a fetch opens **Progress**. It shows how far it is and the time
left, such as **1 / 2 · ~1 min left**, and each game's status, such as
**Done**, **Partial** or **Not found**.

![Artwork → Progress during a Doom fetch: Fetching 0 / 2 … at the top left, 0 / 2 · ~1 min left, freedoom1 Searching and freedoom2 Waiting](../assets/screenshots/mobile/artwork-progress.webp){ .nx-wide }

| Button | What it does |
| --- | --- |
| `Y` **Pause** / **Resume** | Pauses the fetch, or carries it on |
| `X` **Cancel** | Asks **Cancel art fetch?** Games already fetched keep their art. **Stop** ends the fetch. |
| `A` **Done** | Once the fetch has ended: clears it, and the **Progress** row with it |
| `B` **Back** | Leaves the page. The fetch keeps running. |

On touch, **Pause**, **Cancel** and **Done** are buttons above the list.

??? info "More detail: what each status means"

    The first line can also read **paused**, **done** or **cancelled**. The
    second line counts what the games came to so far, such as **12 fetched ·
    2 partial · 3 not found**.

    | Status | Meaning |
    | --- | --- |
    | **Waiting** | Queued |
    | **Searching** / **Downloading** | Being fetched now |
    | **Done** | Box art and a screenshot were found, followed by the sources used. It adds **no screenshot** when landscape art stands in for the screenshot |
    | **Partial** | Only part was found, followed by **no box**, **no screenshot** or, with **Mix** on, **no mix** |
    | **Not found** | No source had art for it |
    | **Skipped** | It already has art, or no source covers its console |
    | **Error** | Something went wrong, followed by the reason |

    Once a fetch has ended, the list keeps only the games to look at: those
    **Not found** and those with an **Error**. The second line counts the
    rest, and with a cancelled fetch, the games **not fetched**.

### In the background

A fetch keeps running when you leave the page, start a game or switch to
another app, with a **Fetching game details** notification. Art shows up in the
menus as each game finishes. There is no need to rescan.

A paused fetch is kept, even after the app closes. Open **Progress** and
press `Y` **Resume** to carry on from where it stopped.

??? info "More detail"

    - The notification has **Pause** and **Cancel** buttons.
    - Android asks once whether the app may show notifications. If you say no,
      the fetch still runs, just without the notification.
    - A fetch pauses by itself when the connection drops, or when it cannot
      write to your home folder.

### On a wide screen

In landscape on a wide screen, such as an unfolded Fold, Artwork works like
[Settings](settings.md): the page of the highlighted word shows on the right.
With a [pad skin](controls.md#pad-skins) on the menu, the skin's screen
decides, not the whole window.
**Fetch missing details** has no page, so it shows nothing. See
[Foldables & Large Screens](foldables.md#two-pane-screens).

??? info "More detail"

    - A tap on a row of the preview opens that page on the row.
    - With a page open, the Artwork words stay on the left. A tap on one
      opens its page instead.
    - **Reset artwork** opens in the right frame with **Settings ›** lit on
      the left.

### One game

Open a game's context menu with `MENU` in a game list, and choose **Fetch
art**. A panel opens over the list and the app fetches that game straight
away, then shows the pictures it found. `B` closes the panel. See
[Context menus](main-menu.md#context-menus) for the rest of the menu.

A game that already has art shows **Change art** there instead. See
[Change art](#change-art).

??? info "More detail"

    - While a tab has no pictures yet, it shows a box with a spinner:
      **Fetching 3D box…**, then **Searching for 3D box…**. Pictures show as
      each source answers. While a source is still answering, a tile with a
      spinner, **Looking…**, follows the pictures found so far.
    - A tab nothing was found for says **No 3D box found**, with **Wrong
      game?** and **Search again** in its box. See
      [Which game is this?](#which-game-is-this).
    - **Fetch art** and **Change art** are only offered for games in a console
      an art source knows.
    - You don't have to fetch a game by hand: resting on a game fetches its
      missing art too. See [Game info](#game-info).

## Change art

**Fetch art** picks one picture for each kind of art and stops. **Change art**
lets you look at what every source has for a game and choose the pictures you
like. It is in a game's context menu (`MENU`), in the same place as **Fetch
art**: a game with no art yet shows **Fetch art**, and a game that has art
shows **Change art**.

Both open a panel over the game list. **Fetch art** fetches the game first,
then shows what it found. **Change art** opens straight on the pictures the
app already knows about.

The panel has one tab for each kind of art, the current one in the accent
colour. Each tab shows the picture in use large, then the pictures you can
choose from under it.

![Mario Kart 7's Change art panel on the 3D box tab: the box in use large with ScreenScraper · us beside it, five 3D box choices under it with the one in use marked, and the hints Delete, Scroll, Wrong game?, Search again and Use](../assets/screenshots/mobile/artwork-change-art.webp){ .nx-wide }

| Tab | Saved to | Pictures come from | Shown when |
| --- | --- | --- | --- |
| **Screenshot** | `.media/screenshot/` | ScreenScraper, libretro-thumbnails | Always |
| **3D box** | `.media/boxart/` | ScreenScraper | Always |
| **2D box** | `.media/boxart2d/` | ScreenScraper, libretro-thumbnails | **2D box art** is on (an Android game: always) |
| **Wheel** | `.media/wheel/` | ScreenScraper, SteamGridDB logos | **Wheel** is on |
| **Mix** | `.media/mix/` | ScreenScraper, or the one the app built | **Mix** is on |
| **Square**, **Landscape**, **Portrait**, **Hero** | `.media/square/` and so on | SteamGridDB | A SteamGridDB key is set and that kind's switch is on |

The switches are in [Settings](#settings). Choose a picture to use it. It
replaces the file in that kind's folder, and you can pick in several tabs
at once.

| Button | What it does |
| --- | --- |
| `L1` / `R1` | Switch tabs |
| D-pad | Move over the pictures |
| `A` | Use the highlighted picture |
| `X` | **Search again**: ask every source for more pictures |
| `Y` | **Wrong game?**: pick the right game. See [Which game is this?](#which-game-is-this) |
| `MENU` | **Delete** the picture in use |
| `B` | Close the panel |

On touch, tap a tab to show it, tap a picture to use it, and tap beside the
panel to close it.

**Delete** asks first, such as **Delete the 3D box?** Once deleted, a fetch
leaves that kind empty until you pick a picture for it here.

??? info "More detail: small previews, and picks that stay"

    - The panel shows small previews. The full picture is only downloaded
      when you pick it. libretro-thumbnails has no small version, so its
      preview is the full picture.
    - The app remembers the links, so opening **Change art** again does not
      ask the sources again. **Clear unused images** deletes the previews.
    - ScreenScraper offers each picture for every region, and they all show.
    - A picture you pick is kept. Later fetches leave it alone, even with
      **Replace existing art** on, until you pick another one or use
      **Reset artwork**.
    - The panel uses **Replace existing art** for the pictures you did not
      pick.
    - A picture whose link no longer works leaves the list. A preview that
      would not load reads **Couldn't load**.

### Which game is this? { #which-game-is-this }

When the pictures are of another game, `Y` **Wrong game?** opens **Which game
is this?**. It lists the games a source finds under the game's name, the one
the game is matched to now marked **MATCHED**. Pick the right one: the app
saves it and fills each tab with that game's first picture. Tabs where you
picked a picture yourself keep it.

There are two sources, switched with `L1` / `R1` or a tap on their name:

- **SteamGridDB**, when a SteamGridDB key is set.
- **ScreenScraper**, for any game in a console it knows, Android games too.

**Search another name…**, the last row (or `Y`), opens the
[NX keyboard](about.md#keyboard). On SteamGridDB, the name you type is
searched straight away. On ScreenScraper, **Which console?** follows: pick
the console to search that name on. It lists every console the app runs,
plus **Android**, **PC (Windows)**, **Sony PlayStation 3**, **4** and **5**,
**Sony PlayStation Vita**, **Microsoft Xbox**, **Xbox 360** and **Xbox One**,
and **Nintendo Switch** and **Switch 2**, from A to Z, and starts on the
game's own console. A line under the sources shows the console searched, such as **On
Sony PlayStation 4**.

| Button | What it does |
| --- | --- |
| D-pad | Move over the games, then to **Search another name…** |
| `A` | Pick the highlighted game, or search another name |
| `Y` | Search another name |
| `L1` / `R1` | Switch source |
| `B` | Back to the tabs |

??? info "More detail"

    - With a SteamGridDB key, **Change art** matches a console game by name on
      SteamGridDB as it opens. When no game matches, it opens on **Which game
      is this?**.
    - A game picked on another console is kept with that console: every later
      fetch asks ScreenScraper for that game there. That is how an Android
      game that is a port of a console game gets the console version's box.
    - The pick is kept in the game's [info](#game-info) file, and
      [Reset artwork](#reset-artwork) keeps it.

### Which layout shows it

Picking a 2D box, 3D box or wheel can leave the layout showing a different
kind of box. The panel then asks **Show this picture?**, such as **Layouts →
Backdrop art is set to 3D box art. Switch it to 2D box art?** Choose
**Switch** to change that setting, or **Keep** to leave it.

??? info "More detail"

    - It asks about [Backdrop art](layouts.md#backdrop-art). When Backdrop art
      already matches but [List art](layouts.md#list-art) is a different box
      kind, it asks about List art instead. When both differ, one answer
      switches both.
    - It does not ask when the setting already matches, or when List art is
      Screenshot, Mix or None.
    - Picking a mix asks about List art only: when List art isn't Mix, it
      asks to switch List art to Mix.

### Android games

Games in the Android console have the same menu item and panel, with the same
tabs; the **2D box** tab is always there, as an app's box is most often a 2D
one. ScreenScraper looks the app up by its name on its Android platform, and
SteamGridDB by its name. A game you [renamed](launcher.md#android-games) is
looked up by its new name.

When the pictures are of another game, or ScreenScraper has none for the app,
use **Wrong game?**, switch to **ScreenScraper**, and choose **Search another
name…**. Type the game's name and pick the console it came out on, such as
PlayStation 4 for a port, to use that release's box art.

??? info "More detail"

    A picked picture is kept in the app's own storage, with the game's
    screenshot. Until a game has a box, its screenshot is used wherever a box
    is shown.

    With **Mix** on, an Android game also gets a mix the app builds from its
    screenshot, box and wheel (never from a SteamGridDB hero). It is kept
    with the game's other pictures, shown by
    [List art](layouts.md#list-art) → **Mix**, and deleted by
    [Reset artwork](#reset-artwork).

## Game info { #game-info }

Beside the pictures, the app keeps a few facts about each game: its
**synopsis**, **genre**, **year** and **publisher**. They come from
ScreenScraper, in the same answer as the art, so they cost no extra
requests.

- **With the art:** every fetch on this page, and a game's **Fetch art**,
  store the info of the games they look up.
- **When browsing:** rest on a game in a list for a moment and the app
  fetches its info in the background, along with any art it lacks. This is
  **Fetch while browsing** in [Settings](#settings), on by
  default.

The genre, year and publisher show under a game's play time in the menus,
or the game's achievements where it has some, as
[Layouts → Game info](layouts.md#game-info) picks (achievements by
default). On two screens, the top screen shows them with the synopsis.
See [Dual Screens](dual-screen.md).

![Astro Boy - Omega Factor's caption in Backdrop: its play time and a Platform pill, then 2003 · THQ](../assets/screenshots/mobile/game-info-caption.webp){ .nx-wide }

??? info "More detail"

    - The info is kept next to the art, in `.media/info/<game>.json`.
      [Reset artwork](#reset-artwork) deletes it with the art, and
      [Device Sync](device-sync.md) carries it with the art.
    - The browsing fetch is quiet: no notification, no progress and no
      message. It looks up one game at a time, only the game you rest on,
      and never while a fetch from this page runs.
    - When ScreenScraper's daily allowance runs out, the browsing fetch
      stops until the next day. When ScreenScraper can't be reached, it
      tries again a few minutes later.
    - A game that already has all its art is skipped by **Fetch missing
      art**, so its info comes from the browsing fetch, or from a fetch with
      **Replace existing art** on.
    - A game ScreenScraper has no info for is remembered and not asked for
      again while browsing. A fetch with **Replace existing art** on asks
      again.
    - Android games and unassigned games have no info. An Android game shows
      **Game** as its genre.

## Settings

**Artwork → Settings** holds what to fetch, your accounts, and the stored
images, in groups: **Art to fetch**, **ScreenScraper account**, **SteamGridDB
account** and **Storage**. Its rows work like
[Settings](settings.md#buttons): the On/Off rows are switches, and the ?
icon or `X` **Info** shows a row's full description.

![Artwork & Metadata → Settings beside the Artwork words: the Art to fetch group with Replace existing art off and 2D box art, Wheel, Mix, Square art and Landscape art on](../assets/screenshots/mobile/artwork-settings.webp){ .nx-wide }

| Row | Default | What it does |
| --- | --- | --- |
| **Replace existing art** | Off | Fetch art again for games that already have it. **Fetch missing details** then reads **Fetch all details**. |
| **2D box art** | On | Also fetch the flat 2D cover, beside the 3D box. |
| **Wheel** | On | Also fetch the game's logo. |
| **Mix** | On | Also fetch the handheld's mix picture, or make it on the phone. See [Wheel and mix](#wheel-and-mix). |
| **Square art** | On | Also fetch SteamGridDB's square art, for square tiles. |
| **Landscape art** | On | Also fetch SteamGridDB's landscape art. It stands in for a missing screenshot. |
| **Portrait art** | On | Also fetch SteamGridDB's portrait art. |
| **Hero art** | On | Also fetch SteamGridDB's hero art, the wide banner behind a game list. |
| **Fetch while browsing** | On | Fetch a game's missing art and its info when you rest on it in a list. See [Game info](#game-info). |
| **ScreenScraper login** / **ScreenScraper logout** | — | Log in to ScreenScraper, or log out. |
| **Create an account** | — | Opens screenscraper.fr in the browser. Shown while you are logged out. |
| **SteamGridDB API key** | Not set | `A` asks for the key. Once a key is set, the row is replaced by **Remove SteamGridDB key**. |
| **Get a key** | — | Opens steamgriddb.com in the browser. Shown while no key is set. |
| **Clear unused images** | — | Delete the small previews kept for Change art. Shows how much space they take. |
| **Optimize images** | — | Resize your art and save it as WebP. See [Optimize images](#optimize-images). |
| **Reset artwork** | — | Delete art the app fetched. See [Reset artwork](#reset-artwork). |

??? info "More detail"

    - `A`, `LEFT` / `RIGHT` or a tap on the row switch the On/Off rows.
    - Without a SteamGridDB key, **Square art**, **Landscape art**,
      **Portrait art** and **Hero art** are dimmed, with **Needs a
      SteamGridDB key** under them.
    - Once logged in, the ScreenScraper row shows today's requests under its
      name, such as `312 / 20,000 today`.
    - **Remove SteamGridDB key** removes it straight away.

### Accounts and keys

| Source | What you need |
| --- | --- |
| **ScreenScraper** | Works without an account, on a shared allowance. A free [ScreenScraper](https://www.screenscraper.fr/) account gives you your own daily allowance, which goes much further. |
| **SteamGridDB** | Only used with your own free key from [SteamGridDB](https://www.steamgriddb.com/). Recommended: it adds square, landscape, portrait and hero art, and logos. |

Choose **ScreenScraper login** to sign in, or **SteamGridDB API key** to
enter the key. You type them on the [NX keyboard](about.md#keyboard), which
a controller can drive.

??? info "More detail"

    - **ScreenScraper login** opens **Sign in to ScreenScraper**, with a
      **Username** and a **Password** field. Once you are in, the row reads
      **ScreenScraper logout** with your requests used today. Logout asks
      **Log out of ScreenScraper?** first: fetches then use the anonymous
      allowance again.
    - A key is checked before it is saved. If SteamGridDB turns it down, the
      app says **SteamGridDB rejected this key** and does not save it.
    - Login, logout and **Remove SteamGridDB key** are dimmed while art is
      downloading.

### Reset artwork

**Reset artwork** lists each kind of art with how much space the app's
fetched files of that kind take: **Screenshots**, **3D boxes**, **2D boxes**,
**Wheels**, **Mixes**, **Square art**, **Landscape art**, **Portrait art** and
**Hero art**, then **All art**. Pick one, and the app asks, such as **Delete
fetched screenshots?** **Delete** removes that kind for every console and
says how many files went.

Only art the app fetched itself is deleted. Images you put in the folders
yourself stay.

??? info "More detail"

    - When that kind is still on in **Art to fetch**, the question says the
      next fetch brings it back.
    - A kind with nothing to delete is dimmed. While a fetch runs, every row
      is dimmed: pause or finish it first.
    - One kind: only its files go, and the pictures you picked for it in
      Change art are forgotten, so a fetch can fill it again.
    - **All art** also deletes the games' [info](#game-info) files and
      forgets every pick, saved link and preview from Change art. A game you
      matched in [Which game is this?](#which-game-is-this) keeps that match.
    - Square, landscape, portrait and hero art are listed without a
      SteamGridDB key only while some game still has them.
    - Android games' stored pictures of that kind are deleted too.

### Clear unused images

**Clear unused images** deletes the small previews that Change art keeps,
except the pictures in use. It asks **Clear unused images?** first, and
**Delete** removes them. Nothing you see in the menus is lost: the previews
download again the next time you open **Change art**.

### Optimize images

**Optimize images** resizes the pictures in your home folder's `.media`
folders and saves them as WebP, which takes much less space. The row shows
how much it would save. It asks **Optimize images?** first, and
**Optimize** starts it.

??? info "More detail"

    - It covers every PNG and JPEG picture there, your own art included. A
      picture is only replaced when the WebP is smaller.
    - Screenshots are converted only where the phone can save them without
      losing detail.
    - A mix loses its clear edges. When only mixes would change, the row and
      the question say how many.
    - It keeps running when you leave Settings. Press `A` on the row again to
      stop after the current picture.
    - When it ends, the app says how many pictures it optimized and the space
      saved.
    - It is dimmed while art is downloading, or when nothing would change.

### Wheel and mix

The NX Redux handheld shows a game's **wheel** (its logo) and a **mix**: one
picture of the screenshot, the box and the wheel. The app can fetch both, so
a card shared with a handheld has them ready. The app shows them too:
[List art](layouts.md#list-art) can be **Mix** or **Wheel**, and
[Backdrop art](layouts.md#backdrop-art) can be **Wheel**.

??? info "More detail"

    - The mix is 384 × 288.
    - With **Mix** on, ScreenScraper's mix is fetched first and placed on the
      same canvas size as the mixes the app makes. Only when ScreenScraper
      has none does the app build one from the screenshot, box and wheel, the
      way the handheld's
      [Artwork Manager](../handheld/apps/artwork-manager.md) does.
    - A game missing only its mix costs one ScreenScraper request. While
      ScreenScraper is paused or out of quota, it waits.
    - A game needs a screenshot or a box for a built mix. A wheel alone makes
      none. **Wheel** is never locked: it stays your own choice.
    - **Mix** and **Wheel** are separate switches: turning **Mix** on does
      not turn **Wheel** on.
    - With **Mix** on, a game counts as missing art until it has its mix. A
      downloaded or picked mix is never rebuilt. When a later fetch brings a
      new screenshot, box or wheel, an app-made mix is made again, and
      **Replace existing art** may swap it for ScreenScraper's.

## Where art is kept

Fetched art goes in the `.media` folder next to the games, one folder per
kind of image, named after the game's file:

```
Roms/Game Boy Advance (GBA)/Golden Sun.gba
Roms/Game Boy Advance (GBA)/.media/boxart/Golden Sun.png
Roms/Game Boy Advance (GBA)/.media/screenshot/Golden Sun.png
```

- **Your own art:** put images in the same folders by hand. The app picks
  them up when you come back to it or open **Artwork**, and notices art you
  delete the same way.
- **Art from the handheld:** the `.media/` folders made by the handheld's
  [Artwork Manager](../handheld/apps/artwork-manager.md) work here too.

??? info "More detail: folders and special cases"

    | Folder | Image |
    | --- | --- |
    | `.media/boxart/` | 3D box art |
    | `.media/boxart2d/` | Flat 2D cover. An older `.media/box2d/` folder is still read. |
    | `.media/screenshot/` | In-game screenshot |
    | `.media/wheel/` | The game's logo, with **Wheel** on |
    | `.media/mix/` | The mix, with **Mix** on |
    | `.media/square/` | SteamGridDB square art |
    | `.media/landscape/` | SteamGridDB landscape art |
    | `.media/portrait/` | SteamGridDB portrait art |
    | `.media/hero/` | SteamGridDB hero art |

    - In the home folder, an older `grid/` folder is moved into `boxart2d/`
      once, the first time the library is scanned; a file is left where it is
      when `boxart2d/` already has one of that name you placed yourself. In
      an extra folder it is read where it is, and nothing is moved.
    - A SteamGridDB hero that an older version saved as the screenshot is
      still treated as a hero.
    - Each image is named after the game's file without its extension, as a
      `.png` or `.jpg`. The app uses your own images like fetched art.
    - The handheld's old untyped mix image (`.media/<game>.png`) is ignored.
    - `.media/info/` holds each game's [info](#game-info) as a `.json` file,
      not a picture.
    - **Multi-disc games** kept in their own folder: the art goes in the
      `.media` of the folder above it, named after the game's folder.
    - **Extra ROM folders:** the app writes only inside your home folder. Art
      it fetches for a game in an extra folder goes in
      `Roms/.sources/<id>/<folder>/.media/` in your home folder. A `.media`
      folder you keep next to the games in the extra folder is still read,
      and its images win.

## Where each image shows

Backgrounds and tiles show the screenshot, or the SteamGridDB art their
layout's **Art type** picks. Boxes show the box art that
[Backdrop art](layouts.md#backdrop-art) picks. The app falls back to
another kind when one is missing.

??? info "More detail: every place and its fallbacks"

    **Backgrounds:** a game list's background in List shows the hero, then the
    screenshot. Backdrop and Carousel backgrounds show the hero, then the
    screenshot, then landscape art. Without any they show the generated
    [abstract art](#abstract-art). Wide art on a tall screen is drawn full
    height.

    **Tiles and cards** follow their layout's **Art type** (see
    [SteamGridDB art](#steamgriddb-art)). Home's pinned games and shelves do
    the same. Without SteamGridDB art they show the screenshot, where
    landscape art comes first on wide tiles.

    **Boxes** follow **Layouts → Backdrop art** (3D box art, 2D box art or
    Wheel), then fall back through 3D box, 2D box, then wheel. They are:

    | Place | What it shows |
    | --- | --- |
    | **The box** in Backdrop | The box, drawn in a case. A wheel keeps its own shape. Without any, an empty case. |
    | **List art**, with a boxed kind | The same chain, starting from the picture List art names |
    | **The game panel** header | The same chain. Without any, the console's logo. |
    | **The [Game Switcher](game-switcher.md)**, when a game has no resume screenshot | The same chain. Without any, **No Preview**. |

    Portrait art comes after the boxes in each chain.

    Other places:

    | Place | What it shows |
    | --- | --- |
    | **Home's Continue card** | The game's last frame, then the screenshot |
    | **[RetroAchievements](retroachievements.md)** game list | The screenshot, then the 3D box art, then the 2D cover |
    | **[Game Tracker](game-tracker.md)** | The 3D box art, then the 2D cover, then the screenshot |

    - Android games keep their screenshot as the last fallback for a box and
      the game panel header.

### SteamGridDB art { #steamgriddb-art }

With a SteamGridDB key, the app also fetches four kinds of art made for game
launchers. Each has a switch in [Settings](#settings), on by default.

| Art | Shape | Shown by |
| --- | --- | --- |
| **Square art** | Square | The Grid's square tiles (its **Art type** **Square art**, the default), and Carousel cards with **Art type** **Square art** |
| **Landscape art** | Wide | The Grid's wide tiles (**Landscape art**) and landscape Carousel cards. It also stands in for a missing screenshot. |
| **Portrait art** | Tall | Portrait Carousel cards, and boxes as the last fallback |
| **Hero art** | Very wide banner | The background behind a game list |

The **Art type** rows are in [Layouts](layouts.md#game-lists), for game
lists and for Home in Grid and Carousel.

??? info "More detail"

    - A card or tile whose game lacks that art falls back: square to the
      screenshot; landscape to the hero, then the screenshot; portrait to the
      2D box. Then the generated [abstract art](#abstract-art).
    - **Art type** offers only the kinds that are fetched, plus the one in
      use.
    - A game counts as missing art while a switched-on kind is missing and
      SteamGridDB may still have it. A kind SteamGridDB has none of is
      remembered.
    - Landscape art counts as the game's screenshot, so a game that has it is
      not fetched again just for a screenshot.
    - Saved sizes: square 512 × 512, landscape 920 × 430, portrait 400 × 600,
      hero 1920 × 620, as WebP.

### Abstract art

A game with nothing to show gets generated abstract art: a soft gradient
with a few large shapes. It does not count as art, so the game still shows as
missing and is still fetched.

??? info "More detail"

    It is the same for the same game every time, and fills any place above
    that has no real image.

### Android games

Games in the Android console get their art here too, through **Fetch
missing art** or **Fetch by console → Android**: the screenshot, box and
wheel from ScreenScraper, and with a SteamGridDB key its square, landscape,
portrait and hero art and its logo, each kind as [Settings](#settings) has
it on. Pick other pictures in [Change art](#android-games). See
[Android games](launcher.md#android-games) for adding them.

??? info "More detail"

    - The fetched screenshot comes from ScreenScraper only.
    - With **Mix** on, the app also builds a mix from the screenshot. See
      [Change art](#android-games).
    - It is kept inside the app's own storage, not in your home folder.
    - Until it has one, an Android game shows abstract art in its icon's
      colours, with the icon in the middle.

## Credits

Art comes from these sources.

- [ScreenScraper](https://www.screenscraper.fr/): box art, screenshots and
  wheels
- [libretro-thumbnails](https://github.com/libretro-thumbnails/libretro-thumbnails):
  box art and screenshots, from the libretro project
- [SteamGridDB](https://www.steamgriddb.com/): square, landscape, portrait
  and hero art, and logos
