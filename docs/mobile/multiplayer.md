# Local Multiplayer

Two to four people can play one game on one phone or tablet, each on their
own controller. Any Android controller works, over Bluetooth or USB. There
is nothing to set up first:

- **Everyone on a controller:** stand the phone up or connect it to a TV,
  and give each player a pad.
- **A handheld plus a pad:** on an Android handheld, such as a Retroid, play
  on its built-in controls while a friend uses a Bluetooth pad.

The on-screen pad always controls Player 1. Each extra player needs a
controller.

Playing on two devices instead, such as two phones or a phone and an NX
Redux handheld? See [Netplay](netplay.md), or
[Local Wireless](local-wireless.md) for Nintendo DS, Nintendo 3DS and PSP
games, or [Local Online](emulators/wii-u.md#local-online) for Wii U games'
online modes.

??? info "More detail"

    The on-screen pad is never a player of its own. Connecting a controller
    removes the on-screen pad and gives the game the whole screen, unless
    it is a clip-on controller such as the GameSir Pocket Taco. See
    [Controls](controls.md#with-a-controller).

## Which systems

Each system has as many players as the console had controller ports.

| Players | Systems |
| --- | --- |
| Up to 4 | Nintendo 64, Nintendo Wii, Nintendo GameCube, Nintendo Wii U, Sega Dreamcast, Arcade (FBNeo), TurboGrafx-16 |
| 2 | NES and Famicom Disk System, Super Nintendo, Sega Genesis, Master System, SG-1000, Sega CD, 32X, Sega Saturn, PlayStation, PlayStation 2, Atari 2600, Atari 7800, Atari 5200, ColecoVision |
| 1 | Every other system, such as Game Gear, the Game Boys, Nintendo DS, Nintendo 3DS, PSP and PICO-8 |

??? info "More detail"

    - The TurboGrafx-16 is the exception: its multitap is always plugged in,
      so it has four. Other multitap adapters aren't supported.
    - On Arcade, each game uses as many players as the cabinet had.

## Joining a game

1. Start the game.
2. Press any button on a controller. It takes the next free player:
   Player 1 first, then Player 2, and so on.
3. A notice names the player and the controller, such as
   **Player 2: Xbox Wireless Controller**.

![Super Mario Kart with two controllers joined: the notices Player 1: GameSir-Pocket 1 and Player 2: 8BitDo Ultimate 2 Wireless](../assets/screenshots/mobile/multiplayer-join.webp){ .nx-wide }

Close the [in-game menu](in-game-menu.md) first: a press while it is open
never joins. Players are kept until you quit the game.

??? info "More detail"

    - Moving the left stick or the d-pad joins too. Moving only the right
      stick doesn't.
    - Each launch starts with every player free again. Save states don't
      store who is which player.

## The in-game menu

- Only Player 1 opens the in-game menu with `SELECT` + `START`. For Players
  2 to 4, `SELECT` and `START` go to the game.
- The Home or Guide button (`MENU`) opens the menu from any controller.
- Any controller can move around the open menu.

## The Players tab { #the-players-page }

With more than one controller connected (the built-in controls count as
one), the in-game menu's [tab row](in-game-menu.md#the-game-panel) has a
**Players** tab. It appears and goes as pads connect and disconnect. On a handheld's
[second screen](dual-screen.md#players) it is in the game panel while you
play.

![The Players tab in Dragon Ball Z: Budokai Tenkaichi 3's in-game menu: Player 1 and Player 2 both Empty](../assets/screenshots/mobile/in-game-players.webp){ .nx-wide }

| Row | Value | Change it to |
| --- | --- | --- |
| **Player 1** to **Player 4** | The controller's name, **Empty**, or the name with **(disconnected)** | Another connected controller, or **Empty**. Picking a controller another player has swaps the two players. |

- **With a controller:** press `A` on a row to start changing it, step
  through the choices with `LEFT` / `RIGHT`, then press `A` or `B` to stop.
- **By touch:** each tap on a row steps it to the next choice.

??? info "More detail"

    - The tab is hidden in a [netplay](netplay.md) match, where each device
      is one player.
    - Under the rows, the in-game menu's tab reads **Close the menu, then
      press a button on a new controller to join.**
    - Two controllers with the same name are numbered, such as **Xbox
      Wireless Controller (2)**.

### Benching a controller

Set a player to **Empty** and the controller that was there sits out: its
presses no longer join the game. To bring it back, pick it for a player
again; benched controllers are in the list too. A bench lasts until you quit
the game.

!!! tip "Bench a handheld's built-in controls"
    Playing on an Android handheld with an external pad? Set the built-in
    controls' player to **Empty**, then press a button on your pad: it takes
    that player.

## When a controller disconnects

If a controller drops out, its player stays reserved, and its row reads, for
example, **Xbox Wireless Controller (disconnected)**. Reconnect the same
controller and it gets the same player back. The other players carry on.

??? info "More detail"

    - A drop-out can be a flat battery or a lost Bluetooth connection.
    - Any buttons the dropped player was holding are let go.

## Rumble

Each player's rumble goes to their own controller. **Game rumble** in
[**Apps → Settings → Controls**](controls-settings.md) sets the strength for
everyone.

??? info "More detail"

    - **Player 1** falls back to the phone's vibration motor when their
      controller has no motor Android can use, or when they play on the
      on-screen pad.
    - **Players 2 to 4** never vibrate the phone.
    - Some controllers' motors aren't available to Android over Bluetooth. An
      8BitDo Ultimate 2 over Bluetooth on a Galaxy Fold is one we tried. That
      player then gets no rumble.
    - Which games rumble: see [Controls → Game rumble](controls.md#game-rumble).

## System notes

| System | Note |
| --- | --- |
| [Sega Dreamcast](emulators/dreamcast.md#multiplayer) | Players 2 to 4 have the Vibration Pack but no memory card. Games save to Player 1's card. |
| [PlayStation](emulators/playstation.md#controls) | Player 2 gets the same DualShock pad as Player 1. |
| [PlayStation 2](emulators/playstation-2.md#multiplayer) | Player 2 gets a DualShock 2 like Player 1: both sticks, `L3` and `R3`. Games save to the one memory card in slot 1. |
| [Sega Genesis, Sega CD, 32X](emulators/sega.md#controller-type) | **Controller Type** applies to Player 2 too. |
| [Nintendo 64](emulators/nintendo-64.md#rumble) | Each player's Rumble Pak is set in Core Options, from **Player 1 Pak** to **Player 4 Pak**. |
| [Nintendo Wii U](emulators/wii-u.md#multiplayer) | Player 1 is the GamePad; Players 2 to 4 are Wii U Pro Controllers. A player set to **Empty** is unplugged from the game. |
| [Nintendo Wii, GameCube](emulators/wii-gamecube.md#multiplayer) | Every player gets Player 1's controller. On Wii, each player shakes with `R2`, and only Player 1 can point or use the phone's motion. |

## Limits

- A controller that Android sees as two devices, such as a pair of
  Joy-Cons, becomes two players.
- No multitap adapters yet, such as the NES Four Score, the Super Nintendo
  or PlayStation and PlayStation 2 multitaps, or the Sega Team Player.
- No link-cable play between players on one phone. Game Boy and Game Boy
  Advance link play works between two devices with [Netplay](netplay.md),
  and Nintendo DS, 3DS and PSP wireless play with
  [Local Wireless](local-wireless.md).
