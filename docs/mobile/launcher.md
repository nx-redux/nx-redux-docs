# Launcher Mode & Android Games

NX Redux can be your phone's home screen, show your Android apps in its
Apps tab, and list your Android games as a console. Your retro games can
have icons on the phone's own home screen too:

| Where | What it does |
| --- | --- |
| **Apps → Settings → System → Use as home screen** | Make the app your Android home screen. See [Use as home screen](#use-as-home-screen). |
| **Apps → App Drawer** | Every app on the phone. Open one, add it to the Apps tab or to your Android games, hide it or uninstall it. See [App Drawer](#android-apps). |
| A game's menu → **Add home screen icon** | Start the game straight from the phone's home screen. See [Games on the phone's home screen](#home-screen-icons). |

![Settings, with System open beside the sections: Use as home screen, off, between Screen care and Keyboard](../assets/screenshots/mobile/settings-launcher.webp){ .nx-wide }

## Use as home screen

Turn **Use as home screen** On in [System](about.md), and Android asks
whether to make NX Redux your home app. Say yes, and the phone opens to the
main menu.

While the app is the home screen, **Home** (the button or the gesture)
brings you back to the main menu's Home tab.

To stop using it, turn the row Off. Android's home settings open, so you can
pick your old launcher again.

You can also choose NX Redux in Android's own settings, under **Default
apps → Home app**. On Android 10 and later it is listed there as soon as the
app is installed. On Android 8 and 9 it is listed once you turn the row On.

[Kids Mode](kids-mode.md) needs NX Redux as the home screen: its setup asks
for it, and it warns you in **Settings → Kids Mode** when another launcher
has taken over.

??? info "More detail"
    - **Back** on the main menu stays where it is, since there is nothing
      under a home screen.
    - The screen sleeps as usual on the main menu. A game keeps it on only
      while it runs: a paused game sleeps on the phone's timeout.
    - A game opens straight from the menu and quits straight back to the
      tab and list you left, with no slide between them.
    - If you turn Android's question down, the row stays Off and a notice
      says where to set it by hand: **Set NX Redux as the home app in Android
      settings → Default apps**.

## App Drawer { #android-apps }

**Apps → App Drawer** opens a grid of your installed apps. Press `A`, or tap the
selected app, to open it.

![Apps → App Drawer: a grid of app icons in their own colours, Calendar selected, the palette and eye icons at the top right, and the Options, Icons, Show hidden and Open hints](../assets/screenshots/mobile/android-apps-drawer.webp)

Press `MENU`, or long-press an app, for its menu:

- **Add to Apps** puts the app in the [Apps tab](main-menu.md#tools), after
  **App Drawer**. **Remove from Apps** takes it out again; it stays in the
  drawer.
- **Pin to Home** pins it to Home, as with the built-in tools. **Unpin from
  Home** takes it off.
- **Add to Android games** moves the app to the
  [Android console](#android-games), with your games.
- **Hide app** takes the app out of the grid, and out of the Apps tab and
  Home too.
- **App info** opens Android's page for the app.
- **Uninstall** removes the app from the phone, after Android asks. It shows
  only for apps you installed yourself.

### Hiding apps

Hide the apps you never open, so the grid shows only the ones you use.

If the app is in the Apps tab or pinned to Home, a message asks first and says
where else it leaves. Tick **Don't show this again** (press `X`, or tap it)
to skip the question next time. An app in neither place hides straight
away.

![Hide Chrome? It also leaves the Tools tab. Press X in the drawer to see hidden apps. A Don't show this again checkbox, then Hide and Cancel](../assets/screenshots/mobile/android-apps-hide.webp)

To see hidden apps, press `X`, or tap the eye icon at the top right. They
show faded; open one's menu and pick **Unhide app** to bring it back to
the grid. It doesn't go back into the Apps tab or Home: add it again from
its menu. The hidden apps go out of view again when you leave the grid.

### App icons

Press `Y`, or tap the palette icon, to switch the icons between
**Original** (each app's own colours, the default) and **Minimal** (a white
outline, like the built-in tools). It's the same setting as
[**Layouts → Apps → App icons**](layouts.md#tools), so the Apps tab
changes too.

An app in the Apps tab opens like a built-in tool, and its own `MENU` offers
**Pin to Home** or **Unpin from Home**, and **Remove from Apps**.

On [two screens](dual-screen.md#apps-on-the-picture-screen), an app opens
on the top screen, and the next one on the bottom screen while the first
still runs.

??? info "More detail"
    - Apps you put in the Android console aren't listed here.
    - A hidden app's menu has **Unhide app**, **App info** and, for an app
      you installed, **Uninstall**.
    - There is no **Pin to Home** while [Kids Mode](kids-mode.md) is on or
      the Home tab is hidden.
    - A hidden app also leaves Kids Mode's apps, even one you allowed.
    - If every app is hidden, the grid says **Every app is hidden** and offers
      **Show hidden**.

## Android games

The **Android** console on the Consoles tab holds the Android games you
choose. To add one, open **Apps → App Drawer**, press `MENU` on it, or
long-press it, and pick **Add to Android games**. Any app can be added, not
only games. It leaves the drawer and the Apps tab, and joins the console.

To take one out, press `MENU` on it in the Android console or on the Games
tab and pick **Remove from Android games**. It is back in the drawer.

First-run setup also offers to add the games it finds (**Add N Android games
to Consoles?**). It asks only once.

??? info "More detail"
    - An app pinned to Home stays pinned, as a game once you add it to
      Android games and as an app once you remove it.
    - In setup, choose **Yes** to add them all, or **Not now**. On an install
      that was set up before, the question may show once over the main menu
      instead.

## The Android console

![The Android console in Carousel, Minecraft in the middle](../assets/screenshots/mobile/android-console.webp)

`A` **Open** starts the game's app. Android games differ from the other
consoles:

- **Not tracked:** an Android game never shows on the Continue card or in the
  [Game Switcher](game-switcher.md), and it has no play time in the
  [Game Tracker](game-tracker.md).
- **Context menu:** only **Pin to Home** or **Unpin from Home**, **Rename**,
  **Fetch art** or **Change art**, and **Remove from Android games**.

**Rename** changes the name a game shows under: its tile, its place in the
A to Z order, and the name its art is searched by all follow it. Clear the
name, or type the app's own name, to go back to the app's name.

Android games also show on the [Games tab](main-menu.md#games-tab), with the
games of every other console.

??? info "More detail"
    - Each game shows its screenshot fetched with [Artwork](artwork.md).
      Until it has one, it gets abstract art made from its icon's colours.
    - [Change art](artwork.md#android-games) offers the same kinds of art as
      for any other game. When it finds the wrong game, or none, search the
      game's name on the console it came out on there.
    - A renamed game keeps its pin on Home. Renaming does not change the app
      itself or its name in Android.
    - Under its name a game shows a **Game** pill only: Android games have
      no genre, year or publisher.
    - A pinned Android game sits on Home with your other pinned games.

## Games on the phone's home screen { #home-screen-icons }

A retro game can have its own icon on your phone's home screen, so one tap
starts it. Press `MENU` on the game, or long-press it, and pick **Add home
screen icon**. Your launcher asks to place it. The icon is the game's box
art, or the NX Redux icon when it has none.

A tap on the icon starts the game as `A` does in the menu. While it loads,
the screen is black with the game's logo or name and a spinner; `B` gives up.
Quitting the game takes you back to the phone's home screen.

Long-press the NX Redux icon itself for the last four games you played.

??? info "More detail"
    - Android games, unassigned games and the Download Play rows have no
      **Add home screen icon**. It is also left out while NX Redux is your
      home screen, in [Kids Mode](kids-mode.md), and with a launcher that
      can't add icons.
    - When a game is gone from your library, its icon turns grey, and a tap
      says **Game not found**. It works again once the game is back and the
      library is scanned.
    - In Kids Mode the NX Redux icon lists no games.

## Back to a running game

With a game open, tap the NX Redux icon to come back to it. The app brings
the running game forward instead of starting over at the menu.
