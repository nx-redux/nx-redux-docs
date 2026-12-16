---
title: Mobile Release Notes
---

# Mobile Release Notes

What changed in each release of NX Redux for Android phones, tablets and
Android handhelds. Download the APK from the
[releases page](https://github.com/nx-redux/nx-mobile/releases).

## v0.9.0

*16 December 2026*

A new look for the main menu: **tabs on top**, every page on Home's
frame, four redone **Home layouts** and layouts of their own for two
screens and tablets. Game lists get a **Carousel** with a choice of art
and an optional backdrop, art fetching keeps the **right match** and adds
SteamGridDB's Square, Landscape, Portrait and Hero art, and loose
multi-disc sets get their own `.m3u`. A new console, the **Sharp
X68000**, joins, along with **turbo fire**, **Shader Input** and updated
emulators across the board.

!!! warning "Save states from earlier versions"
    **3DS save states** made before v0.9.0 no longer load: the new Azahar
    changed their format. **Some arcade states** (Neo Geo at least) no
    longer load either. In both cases the game itself starts fine, and
    in-game saves and high scores are not affected. Save in game before
    updating if you rely on a state.

### New features

- **Sharp X68000** on PX68K, in `Roms/Sharp X68000 (X68000)/`. It needs
  `iplrom.dat` (or `iplrom30.dat`, `iplromco.dat`, `iplromxv.dat`) and
  `cgrom.dat` in `Bios/X68000/`. Floppy and hard disk images, `.m3u` and
  `.zip`. `L2` opens the PX68K menu and `R2` the on-screen keyboard. No
  achievements: RetroAchievements doesn't support the X68000. See
  [Other Systems](../../mobile/emulators/other-systems.md).
- **Tabs on top.** The tab words sit at the top, and every page
  (Home, Consoles, Collections, Tools, the Games tab and console lists)
  is laid out on Home's frame, with hints and pinned tools sharing one
  bottom row; with a controller or a pad skin the top and bottom rows are
  lower. Two screens and tablets get layouts of their own. See
  [Main Menu](../../mobile/main-menu.md).
- **Home layouts redone:** Calm grid with a ring on the selection,
  Minimal and List with the game's console and stats at the top, and
  Carousel with its own art type and backdrop. Play time says when you
  last played. `SELECT` + `LEFT` / `RIGHT` switches layout, the
  Carousel on end on either side too. See
  [Layouts](../../mobile/layouts.md).
- **Game list Carousel** with an **Art type** (3D box, 2D box, Wheel,
  Mix, Square, Landscape, Portrait) and a **Backdrop** switch, which
  replaces the Backdrop layout. Grid can show Landscape art. Every
  layout option is in one **Layout** panel.
- **Layouts settings** have one page per tab, with **Info** (Details,
  Description, Achievements, Play time), **Page title** and **Top row**
  groups. First setup asks less.
- **Artwork and metadata:** a game's match is saved and asked first;
  **Which game is this?** picks another. **Change art** is a full-screen
  panel with a tab per kind. New SteamGridDB kinds (free key): Square,
  Landscape, Portrait and Hero. **Optimize images** turns art into WebP
  to save space. **Fetch missing details** also fills in games that have
  art but no info. See [Artwork](../../mobile/artwork.md).
- **Turbo fire.** **Toggle Turbo** and **Hold Turbo** shortcuts, with
  Turbo Button, Turbo Period and Turbo Duty Cycle, on a **Turbo** page in
  **Settings → Controls** and in game under **Options → Controls**. The
  arcade skin's `TA` / `TB` buttons fire. On Game Boy and Game Boy
  Advance, **TA / TB Turbo** picks whether the emulator or the app fires
  them. See [Controls](../../mobile/controls.md).
- **Shader Input.** A shader with `native` in its file name gets the
  console's own picture (CRT, scanline and LCD shaders); others get the
  full upscaled picture. **Auto / Native / Full** on the in-game Shaders
  page overrides it. 3D Resolution Auto drops to 1x only for a native
  shader.
- **Multi-disc sets.** Loose discs named `(Disc 1)`, `(Disc 2)` get a
  `<Game>.m3u` written beside them, list once and swap discs. Disc 1's
  saves, states and play time move to the playlist. Disc sheets may also
  name files in subfolders, such as `.disk/`, as the handheld lays them
  out.
- **Two apps on two screens.** With NX Redux as the home app on a
  two-screen device, the next app opens on the bottom while the top one
  keeps running. **Swap screens**, **Move** and **Close** are in the main
  menu. See [Dual Screen](../../mobile/dual-screen.md).
- **Details panel.** X on a game opens **Details** (screenshot, box,
  genre, year, publisher and synopsis) beside **Achievements**.
- **Android games:** **Rename**, and Change art searches ScreenScraper
  for any console. The app drawer can **hide apps** (**Show hidden** on
  X, icon style on Y). See [Launcher](../../mobile/launcher.md).
- **Mic button** per game in **Game Settings → Audio** for DS and 3DS.
- **Download Play:** a DS or 3DS console with no games but its Download
  Play row asks once whether to keep it. **Settings → Emulation** has a
  switch for each.

### Improvements

- **Emulators updated:** Azahar 2127.1.1 (3DS: faster, lower input
  latency, game fixes), ARMSX2 3.0.3 (PS2: Vulkan batching, game fixes),
  PPSSPP 2.0 (PSP), Dolphin (whole save states, an Adreno shader fix),
  FinalBurn Neo (527 new sets, among them Sega Model 2 and Namco System 22
  games), Genesis Plus GX, PCSX ReARMed (faster GPU on arm64), PicoDrive,
  Flycast, FCEUmm (faster), Snes9x, mGBA, SwanStation, Beetle VB,
  YabaSanshiro and Gearcoleco 1.8.2.
- **FinalBurn Neo sets:** about 30 fan-hack sets (Street Fighter
  Alpha/Zero, Final Fight EX, Darkstalkers…) moved to new versions, and a
  few were renamed or folded (`4in1` is now `4funin1`; the Killer
  Instinct versions are inside `kinst` / `kinst2`), so those old zips no
  longer match.
- **3DS defaults:** Disable Right Eye Render is on (turn it off for a
  game that flickers), Accurate Multiplication is off, and Graphics API
  Auto is Vulkan on Adreno. Smoother Mario Kart 7, Super Mario 3D Land
  and New Super Mario Bros. 2.
- **Wii U:** the TV is the big screen by default, and the layout default
  follows the window.
- **Faster and lighter menus:** a faster start, a smoother Grid and much
  less memory held while a game runs.
- **One text size.** **Appearance → Text size** is gone; Android's own
  font size still applies. First setup is one step shorter.
- **Art to fetch:** 2D box, Wheel and Mix are on by default, for
  existing installs too, so the next missing-art fetch also gets them.
- **Extra folders' art** lives in the home console folder's `.media`,
  shared by every copy of a game. Art in `Roms/.sources/` moves there on
  a rescan or an art fetch.
- **In-game menu:** Shaders moved to **Options → Display**, Shortcuts to
  **Options → Controls**, and the pages under Options open full width.
  Achievements and Players work inside their tabs.
- **Hint bars** start at the left everywhere, and **B Back** shows
  wherever B goes back.
- **Notifications** sit on the panel colour with more padding.
- **Arcade** shows an ARCADE wordmark in place of the FinalBurn Neo logo.
- **Android 16:** the app targets Android 16 (API 36).

### Fixes

- **DS:** sprites draw correctly in OpenGL on Adreno 6xx (Retroid Pocket
  5).
- **Shaders:** scanline shaders draw even lines on vertical arcade
  games.
- **Release builds:** the menu no longer takes a running or suspended
  game for gone, which could drop it or close its play time early.
- **Held buttons:** a key held by two presses (a touch button, a pad key,
  Hold Turbo) stays held until both let go.
- **Small screens:** the Carousel no longer jumps when a controller is
  plugged in or hints hide; the Settings root starts near the top on
  short screens; framed screens keep the frame off the top and bottom
  rows.

## v0.8.0

*29 November 2026 · v0.8.1 on 29 November*

Two new consoles: the **Wii U** on Cemu, with the GamePad as its own
screen and up to four players, and the **Sega Saturn** on YabaSanshiro.
Wii U **Local Online** races Mario Kart 8 online between phones on the
same Wi-Fi, with no account or internet. **DS and 3DS Download Play**
let a friend join a hosted game without owning it, and **Wii, GameCube
and Dreamcast** join netplay. PS2, GameCube and Wii get a **Patches**
tab for 60 FPS and widescreen, six more consoles get **3D Resolution**,
and **Button Mapping** sets each console's buttons by letter.

### New features

- **Wii U.** A built-in console on Cemu. The GamePad is its own screen:
  on one display the TV shows alone by default, and a second display
  shows the TV and the GamePad, one each. Up to four players: the
  GamePad and three Pro Controllers, each joining when its pad takes a
  slot. Motion takes the way you hold the device when the game starts as
  the GamePad upright. Your **Player name** reaches the console account
  and its Mii, **Import BIOS** takes the Mii and font system files, and
  your own graphic packs go in `Bios/WIIU/customGraphicPacks/`. See
  [Nintendo Wii U](../../mobile/emulators/wii-u.md).
- **Wii U Local Online.** A game's own online mode (Mario Kart 8's
  Worldwide, Regional and Friends races) between NX Redux devices on the
  same Wi-Fi or one device's hotspot. One device serves, the others
  connect; no Nintendo Network, account or internet. Off by default:
  turn it on in **Game Settings → Multiplayer → Local Online**. See
  [Local Online](../../mobile/emulators/wii-u.md#local-online).
- **Sega Saturn.** On YabaSanshiro, with its own console list. With
  `Bios/SATURN/saturn_bios.bin` the real BIOS boots; without it the game
  starts on the built-in BIOS and says so once. Saves, save states, 3D
  Resolution (live in game), disc swap through `.m3u`, cheats and
  achievements all work. See [Sega Saturn](../../mobile/emulators/saturn.md).
- **DS Download Play.** A **DS Download Play** row at the top of the DS
  list joins a game hosted nearby, such as Mario Party DS, with nothing
  of your own: no game, BIOS or firmware. It lists the hosts, downloads
  the game and starts it. See
  [DS Download Play](../../mobile/local-wireless.md#ds-download-play).
- **3DS Download Play.** The same for the 3DS: a friend without the game
  joins one hosted with Download Play, such as Mario Kart 7. See
  [3DS Download Play](../../mobile/local-wireless.md#3ds-download-play).
- **Wii and GameCube netplay.** Two phones on the same Wi-Fi or a hotspot
  race Mario Kart Wii or Double Dash as players 1 and 2, started from the
  Netplay menu. Both play at the lower of their two 3D resolutions, and
  the host's save is the one played and kept. See
  [Wii and GameCube netplay](../../mobile/emulators/wii-gamecube.md#netplay).
- **Dreamcast netplay** on Flycast's rollback, also against an NX Redux
  handheld. Both sides use the real BIOS when theirs match and the
  built-in one otherwise. See
  [Dreamcast netplay](../../mobile/emulators/dreamcast.md#netplay).
- **Patches tab** for PS2, GameCube and Wii. The in-game panel lists the
  running game's patches (60 FPS, widescreen, fixes), each with a switch.
  PS2 reads PCSX2's patches from `Cheats/PS2/Patches`; GameCube and Wii
  list Dolphin's own patches and the built-in 60 FPS and widescreen
  codes. See [Patches](../../mobile/in-game-menu.md#patches).
- **3D Resolution** for PSP, GameCube, Wii, PlayStation, Dreamcast and
  Nintendo 64: Auto, Quality or Performance, and a Max Scale, set by the
  app and live in game where the emulator allows. Auto follows the
  picture's size on screen. On a modest GPU (Mali, PowerVR, mid-range
  Adreno) PSP starts at 2x and PS2, GameCube and Wii at 1x. A resolution
  you picked before carries over as Max Scale.
- **Button Mapping** in **Settings → Emulation → Default Settings** and
  in game under **Options → Controls**: select a row and press a key to
  bind it, for a console or a game. Face buttons now go by the letter on
  the key, so a pad's layout is never guessed from its maker; on
  PlayStation, Sega and arcade, `A` is ✕. **Controller Layout** is
  removed; a Nintendo layout you saved carries over as the swap. See
  [Button Mapping](../../mobile/controls.md#button-mapping).
- **Badges** from file-name tags: Hack, Translated, Proto, Beta, Demo and
  Homebrew, beside MSU-1 and MSU-MD. **Game Settings → Badge** picks one
  by hand, or none.
- **Shortcuts** can be bound to `MENU` + a D-pad direction. See
  [Shortcuts](../../mobile/in-game-menu.md#shortcuts).
- **Layout on every tab.** The top-right Layout icon opens a quick layout
  list on Home, Consoles, Collections and Tools too.
- **Dreamcast without a BIOS.** A disc with no `dc_boot.bin` boots on
  Flycast's built-in BIOS instead of being refused, and says so once.
  NAOMI and Atomiswave still need their BIOS. See
  [Dreamcast BIOS](../../mobile/emulators/dreamcast.md#bios).
- **PS2 achievements** on RetroAchievements.

### Improvements

- **Local Wireless is off by default** for DS, 3DS and PSP. Turn it on
  in **Options → Multiplayer** (PSP: **Game Settings → Multiplayer**);
  start-of-game tips say where. DS and 3DS
  switch it live in game, and a game alone in a room (Pokémon Ultra
  Sun's Festival Plaza) no longer counts as a session, so save states
  and fast forward stay open. The row shows how many devices you're
  linked with. See [Local Wireless](../../mobile/local-wireless.md).
- **3DS rooms on a phone's own hotspot**, as the DS link already did.
- **PSP ad hoc over the phone-to-phone USB cable**, on its own or from
  the Netplay menu. A pulled cable moves both phones back to the Wi-Fi.
  See [PSP over the cable](../../mobile/local-wireless.md#psp-over-the-cable).
- **Netplay session card.** With two screens the Shortcuts page shows
  your player, the connection, and who you're playing with: phones now
  trade player names.
- **Sega netplay:** both players use the host's Controller Type, so
  player 2 gets 6 buttons too. Genesis Plus GX and PCSX ReARMed sessions
  no longer drift apart.
- **3DS on Mali:** OpenGL ES went from about 22 to 60 fps on a Mali-G76.
  On 2 GB devices 3DS games no longer close from low memory, on Vulkan or
  when saving a state. Graphics API Auto uses Vulkan only with a custom
  GPU driver, since the stock Mali driver crashes Mario Kart 7. After a
  crash on the stock Vulkan driver, the notice suggests a custom driver
  or OpenGL ES.
- **Samsung Xclipse GPUs** (Galaxy Tab S10 FE, Z Flip 8): Graphics API
  Auto is Vulkan for 3DS, PS2, GameCube, PSP, PlayStation on SwanStation
  and Dreamcast, which draw wrong or slower on OpenGL ES there.
- **PS2 on Adreno:** with a custom GPU driver picked, Auto uses Vulkan
  (Need for Speed Underground 2 from about 40 to 60 fps on the Nova). A
  driver that fails as a game starts is set aside for that game, like
  one that crashes it.
- **Smoother frame pacing** where the screen's refresh rate doesn't fit
  the game's: a game asks the display for its frame rate, so a 90 Hz
  tablet switches to 60 Hz instead of dropping frames.
- **Mario Kart DS** is back to 60 fps on the AYANEO Pocket Air Mini.
- **BIOS check.** A BIOS file that is there but wrong (another console's
  file, the wrong region, a bad size) is refused with its own message;
  one with an unknown checksum warns and the game still starts.
- **Faster first launch after an update:** only system files that
  changed are copied (about 12 seconds down to 5 on the AYANEO).
- **Device Sync** between phones leaves each phone's emulator settings
  and identity alone (Dolphin's config, the 3DS console identity,
  caches); real saves still sync. A peer that disappears is given up on
  after 5 minutes, and a cancel says so.
- **Save state thumbnails** come from the game's own frame, so they're
  never black with the picture on a second screen; DS and 3DS show one
  screen. The resume cover shows where its screen will be, on the top
  display for a split DS or 3DS game.
- **Second screen:** a whole picture there takes touch for every console
  (the Wii pointer, a DS game drawn as one picture), and a shader picked
  in game reaches it.
- **In-game menu:** rows read only when the game starts (Graphics API,
  Audio Buffer, PSP Local Wireless, Wii U Local Online and others) show
  greyed out with their value and where to change them.
- **Players tab** shows only with more than one controller, and its rows
  update when a pad joins.
- **Appearance** hides Pad skin, Pad theme and Button layout while a
  controller is connected, and **Reset to defaults** then resets only
  what the page shows.
- **Pad skins:** on DS and 3DS, SWAP moves into the touch shortcut strip.
  Every device shape's layouts are reviewed, flat and half-folded, and a
  near-square inner screen held sideways gets the fold board. The GBA
  phone layout puts SELECT and START beside MENU. The skin packs are
  redrawn with 3D hinges and boards.
- **Main menu:** quieter button hints aligned to the right, the current
  tab in the accent colour, smoother tab swipes with fixed headers, and
  pinned tools as full cards in the Home Carousel and after pinned games
  in the Home Grid.
- **Shaders:** crt-geom and other presets with 2D tables run on OpenGL
  ES 3.0, and **LCD3x Classic** brings back the handheld's older LCD3x
  look.
- **Cheat database:** a cancelled install or Remove shows its progress
  until the files are gone; your own cheat files stay.
- **RetroAchievements:** a WBFS game RetroAchievements doesn't know
  suggests RVZ or ISO, which it matches.
- **Wii:** Auto 3D Resolution starts at 2x.

### Fixes

- **PS2:** quitting soon after a game starts no longer crashes.
- **GameCube:** Super Mario Sunshine no longer flickers on Vulkan, and a
  state saved at 1x no longer crashes OpenGL ES at a cold launch on a
  dual-screen device.
- **DS:** a game saved before its firmware was added no longer stays on
  the built-in firmware (its states hung on load).
- **PC Engine CD:** the BIOS check asks for the System Card the CD BIOS
  option picks, and the cards are no longer listed as HuCard games.
- **Quitting:** a quit the system cuts short while it is still saving (a
  Wii or PS2 state) still saves and ends the game. A game killed mid-play
  shows the right play time on Home at once.
- **Controls:** the d-pad keeps moving the in-game menu after a tap on
  the screen, and the first d-pad press after a touch in the main menu
  is no longer lost.
- **Button layout editor:** on a screen that won't rotate, only the
  orientation it can show is offered, and an editor the screen won't
  turn for closes with a message instead of staying black.
- **Game Switcher** and **Continue** bring a running game back when its
  resume point is on a manual slot, instead of restarting it.
- **GPU driver:** adding a driver no longer closes the app on Android 12
  and older. (v0.8.1)
- **Folder paths** with an emoji or some CJK characters next to an
  escaped character no longer show `?`.
- **Cable Link over Wi-Fi:** a game file that was moved or deleted says
  so.
- **RetroAchievements:** an unreadable achievements folder shows its
  error instead of an empty list, and the Progress page sits inside the
  screen's margins.
- The Graphics API info's ParaLLEl-RDP line shows on N64 only.

## v0.7.0

*21 November 2026*

RetroArch's **slang shaders** now run in the app, with 50 bundled and a
picker to choose them by effect. Vulkan games can run on a **GPU driver**
you pick, such as Turnip on Adreno. **MSU-1** and **MSU-MD** games play
their CD-quality music, and **Import BIOS** puts BIOS files where each
emulator looks for them. PS2 runs much faster on Mali GPUs. Every pad
skin is rebuilt so the pad stays put going from the main menu into a
game, and the Galaxy Z Fold 8 Ultra gets its own board. Two new switches
decide whether games are saved on quit and whether `A` resumes them.

### New features

- **Slang shaders.** RetroArch `.slangp` presets run on the app's own
  renderer: multi-pass, lookup textures, frame history and parameters. A
  folder copied from RetroArch into the home's `Shaders/` works as it is.
  50 presets are bundled; the GLSL shaders that have a slang version are
  replaced by it, and a game or console that used one switches over by
  itself. See [Shaders](../../mobile/in-game-menu.md#shaders).
- **Shader picker.** **Options → Shaders → Shader** opens a list: None,
  the bundled presets in groups (CRT, Handheld, Smoothing, NTSC, Effects)
  with a line on what each group does, and **Personal**, your own
  `Shaders/` folder. `A` uses a preset and shows its live preview;
  `Left` / `Right` step through that group. The second screen's Settings
  tab opens the same picker.
- **GPU driver.** Add a driver package (the adrenotools `.zip` format,
  such as Mesa Turnip) in **Settings → Emulation → GPU driver**, and pick
  it for the whole app, a console or a game while Graphics API is Vulkan.
  A package that can't be used is refused with the reason. A driver that
  fails to start falls back to the system driver for that launch, and one
  that crashes a game is set aside for it, with a note in the menu.
  Drivers that can't share a frame directly, such as malisx2 on Mali, run
  too. Android 9 or later, 64-bit. See
  [GPU driver](../../mobile/emulators/index.md#gpu-driver).
- **MSU-1 and MSU-MD.** SNES MSU-1 and Mega Drive MSU-MD games play their
  CD-quality music, and show an **MSU-1** / **MSU-MD** badge by their
  name. A pack in its own folder lists as one game named after the
  folder; loose sets work too. MSU-MD needs no BIOS on PicoDrive; on
  Genesis Plus GX it needs the Sega CD BIOS of the cartridge's region.
  See [MSU-1](../../mobile/emulators/other-systems.md#msu-1) and
  [MSU-MD](../../mobile/emulators/sega.md#msu-md).
- **Import BIOS.** **Settings → Library → Import BIOS** copies BIOS from a
  folder, some files, a zip or RetroArch's `system` folder into the home's
  `Bios/<CONSOLE>/`, under the name each emulator reads. Files are
  identified by checksum whatever they are called, then by name and size
  (marked **not verified**). A file you already have is never replaced by
  an unverified one. A results page lists what was imported, already
  there, kept or skipped. See
  [Import BIOS](../../mobile/library.md#import-bios).
- **Save on quit** and **A resumes** in **Settings → Emulation**, both on
  by default. With Save on quit off, quitting just quits: no hidden save
  state is written and games start fresh, unless you load a slot. With A
  resumes off, `A` starts a game fresh and **MENU → Resume** continues it;
  the Game Switcher follows the same rule. See
  [Save on quit and A resumes](../../mobile/emulator-settings.md#save-on-quit-and-a-resumes).
- **Shader Screens** (Display, DS and 3DS): shade the top screen only (the
  default) or both screens. See
  [Nintendo DS](../../mobile/emulators/nintendo-ds.md#shaders).

### Improvements

- **PS2** is updated to a newer ARMSX2 build, compiled the way upstream
  builds its own app. On Mali GPUs Vulkan now works: Budokai Tenkaichi 3
  went from about 25 fps on OpenGL ES to 55–58 fps on a Mali-G76 handheld,
  and close to 60 at 2x on the malisx2 driver. Save states from v0.6 load.
- **Pad skins** are rebuilt from fixed-size control boxes for every
  console, matched to the main menu's pad, so the pad no longer jumps
  going into a game. Screens have one slim bezel and the top screens are
  larger. Skin packs move to format 2; a broken pack is skipped instead of
  losing its layout.
- **Galaxy Z Fold 8 Ultra.** The inner screen gets the fold board, drawn
  smaller where it is dense, upright and sideways. The hinge is drawn
  only half-folded; flat, the board is one piece. See
  [Foldables](../../mobile/foldables.md).
- **DS and 3DS shaders** get the console's own pixels, so scanline shaders
  draw one line per real row at any 3D Resolution. Auto 3D Resolution
  draws at 1x while a shader is on.
- **DS / 3DS mic button.** The panel's Mic tile shows or hides the pad's
  mic button, hidden by default; the button row closes up without it.
- **In-game panel on small screens.** The header shrinks with the panel,
  values show side by side only where they fit, the volume is a bar, and
  fast forward shows its speed.
- **Panel over the touch screen.** With the panel open on the touch
  screen's display, the other display keeps its game screen at full size.
- **Sega CD** asks for the disc's own region BIOS by name ("This game is
  a US disc: put bios_CD_U.bin in Bios/SEGACD/") instead of failing inside
  the emulator, and accepts the redump BIOS names.
- **Sega CD and MSU-MD** discs are read in place on PicoDrive, no longer
  copied to the cache first.
- **`A` before `Left` / `Right`** on every layout: on a value row, `A`
  starts a change, `Left` / `Right` step it, and `A` or `B` end it. One-page
  layouts (phone portrait, the Fold cover) used to change values at once.
- **Folder picker** buttons name the folder they take: **Use NovaBlack**,
  **Save in Exports**.
- **Extra ROM folders are only read.** First setup no longer offers to
  move games out of an added folder, and nothing inside one is renamed or
  moved. See [Library](../../mobile/library.md).
- **Kids Mode** hides game settings in game (the menu's Options and the
  second screen's Settings tab) until Parent mode is on. Kids setup and
  the PIN screen fit the Fold cover better.

### Fixes

- **PS2:** quitting a game no longer aborts now and then, and resuming no
  longer sometimes boots from the disc instead of the save state.
- **Controllers:** a phone's built-in input with no gamepad buttons (seen
  on a Redmi Note 12 Pro) no longer counts as a controller, which hid the
  pad skin.
- **BIOS:** a BIOS you delete or rename from `Bios/` no longer keeps
  loading from an old copy.
- **Vulkan → OpenGL ES fallback** now happens when a Vulkan game can't
  start; before, every start failure showed a generic error.
- **Settings:** choosing **None** for a touch button did nothing; a value
  change no longer jumps to another row when rows above it appear or go.

## v0.6.0

*13 November 2026 · v0.6.1 and v0.6.2 on 14 November*

The on-screen pad is now a rendered **pad skin**, with layouts of its own
for every console and a freer button editor. DS, 3DS and PSP games find
each other over Wi-Fi for local wireless play with nothing to set up, GBA
cable games link between two phones with **Cable Link over Wi-Fi**, and
N64 joins netplay. **Kids Mode** opens games only in the play times a
parent sets. Text is typed on NX Redux's own keyboard, which a controller
can drive. The main menu gains a **Games** tab, games show their genre,
year and publisher, and on two screens the bottom one acts while the top
one informs. Most bundled emulators are updated, and three rounds of
review fixed crashes, lost play time and lost achievement unlocks.

### New features

- **Pad skins.** The drawn pad is replaced by rendered skins in seven
  packs: **NX Carbon** (the default), Onyx, Obsidian, Plasma, Ember, Volt
  and Tide. Every console has its own layouts, for phone portrait and
  landscape, the folded and unfolded Fold, and tablets. The in-game menu
  sits in the skin's screen glass. **Appearance → Pad skin** Off draws the
  skin's buttons see-through over a full-screen game. The Charcoal, Retro
  and Black pad themes, Menu pad, Flex mode and Portrait Pad are gone. The
  main menu's skin hides while a controller is connected.
- **Button layout editor.** Move and resize button groups per console,
  from **Settings → Appearance → Button layout** or the in-game menu's
  **Options → Controls → Adjust buttons**. A group goes anywhere in the
  window and may reach a little into the screen; touch areas never stack.
  With Pad skin off, the see-through buttons have a layout of their own.
- **DS, 3DS and PSP local wireless.** Devices on the same Wi-Fi meet in a
  game's own wireless or ad hoc menu, as real consoles side by side do:
  start the game on each device and use its multiplayer mode. Nothing goes
  on the network until the game turns its wireless on. Up to 8 players on
  DS, 2 to 4 on PSP. DS and 3DS also use a USB cable between two phones
  when one is plugged in. Each console has a **Local Wireless** option, on
  by default, and DS, 3DS and PSP games can also host or join from the
  Netplay menu. While a game's wireless is on, the in-game menu is
  **Continue · Disconnect · Quit**, and save states, rewind, fast forward
  and reset are off.
- **Player name.** A new first row in **Settings → System**, up to 10
  characters, defaulting to the device's name. It is the name other
  players see on DS, 3DS and PSP.
- **Cable Link over Wi-Fi.** A third connection in the Netplay menu for
  GBA games: real link-cable play between two phones, for any two-player
  Multi-Pak cable game, such as Mario Kart Super Circuit, Zelda Four
  Swords and Pokémon Ruby ↔ Sapphire trades. A missing ROM is sent to the
  other phone for the session, and saves are only written from moments
  both phones agreed on. Phones only; the handheld can't join. Its
  settings (**Input delay**, **Delay overlay**, **Clear link ROM cache**)
  are on mGBA's page in **Settings → Emulation → Default settings**.
- **mGBA over Wi-Fi.** mGBA links over Wi-Fi for games that use the
  Wireless Adapter (Pokémon FireRed, LeafGreen and Emerald's Union Room)
  or the Pokémon and Advance Wars cable protocols, and an mGBA player can
  link with a gpSP player. See
  [Game Boy Advance link](../../mobile/netplay.md#game-boy-advance-link).
- **N64 netplay.** Two players, phone to phone or phone to an NX Redux
  handheld. See [Netplay](../../mobile/netplay.md).
- **Kids Mode.** A PIN-guarded play schedule for a device a young child
  uses with NX Redux as the home screen. Set a play time per day; outside
  it the child sees large tiles of the apps you allowed, and any other app
  is sent back to the tiles. Ten minutes before the time ends a warning
  shows, then a running game quits with its save written. A parent's PIN
  gives a timed unlock or the full menu. Turn it on in **Settings → Kids
  Mode**, or at the end of setup under **Who's this for?**
- **NX keyboard.** Every text prompt (search, rename, new collection, new
  folder, sign-ins, API keys) uses NX Redux's own keyboard, for touch or a
  controller: the d-pad moves, `A` types, `X` deletes, `Y` is space, `L` /
  `R` move the cursor, `SELECT` goes to the next field, `START` confirms
  and `B` cancels. It has Paste and a Show / Hide for passwords. On two
  screens it types on the bottom screen for a prompt on the top one.
  **Settings → System → Keyboard** switches back to Android's keyboard,
  for password managers and swipe typing.
- **Games tab.** A new main-menu tab between Home and Consoles with every
  game from every console and your Android games, A to Z. `L2` / `R2` jump
  by letter. Hide it in Layouts or in setup.
- **Game details.** Genre, year, publisher and a synopsis come from
  ScreenScraper with the art, and are fetched in the background for the
  game you rest on (**Artwork → Fetch art and info when browsing**, on by
  default). Games show their genre and "year · publisher" under the play
  time; **Layouts → Game info** switches that line back to achievements.
- **Change art.** A game's menu has **Fetch art** or **Change art**: pick
  any picture ScreenScraper, TheGamesDB, SteamGridDB and libretro
  thumbnails offer, per kind (Screenshot, 2D box, 3D box, Wheel, Mix). A
  picked picture stays until you pick another or reset it. With **Mix**
  on, fetches download ScreenScraper's own mix where it has one. See
  [Change art](../../mobile/artwork.md#change-art).
- **Screen care.** For OLED screens, on by default in **Settings →
  System**: everything on screen shifts by a tiny step every 2 minutes, a
  game left alone dims after 5 minutes without input and lets the screen
  sleep after 10. Netplay dims but never sleeps.
- **RetroAchievements profile.** A new page sums your unlocks, games
  played and mastered, the latest unlocks and the games nearest mastery.
  New **Unlock sound** (on) and **Screenshot on unlock** (off) rows;
  screenshots go to `Pictures/NX Redux/Achievements`.
- **Fill Audio Gaps and Audio Buffer.** When a game runs below full speed
  its sound is stretched at the same pitch instead of crackling. **Audio
  Buffer** is Auto by default, longer on Wii, GameCube and PS2.
- **Frame Skip for Wii and GameCube.** **Off**, the new default, shows
  every frame and lets heavy scenes slow down a little; **Auto** holds the
  game's speed by dropping frames, as before.
- **Debug log file.** With **Settings → System → Debug log** on, the menu
  and each game write a log file to `Logs/` in the home folder, so a
  report needs no computer. The newest 20 sessions are kept. See
  [Debug log](../../mobile/about.md#debug-log).

- **First-launch tips.** The main menu shows a tips dialog at launch:
  `MENU` opens the highlighted item's menu, a pad with no `MENU` button can
  set one in **Settings → Controls → System buttons** or press `SELECT` +
  `START`, `START` searches your games and `SELECT` opens the Game
  Switcher. The first game list adds `Y` for Netplay and `X` for
  achievements. **Got it** closes a tip until the next launch, **Don't show
  again** for good. (v0.6.1)
- **Two-screen board on foldables and tablets.** With a pad skin on the
  unfolded Fold, a tablet or a half-folded Flip, the in-game menu opens in
  the bottom screen, as on a dual-screen handheld, and the paused game on
  the top screen gets the pause cover. DS and 3DS games get a **Panel**
  pill that flips the game panel over the touch screen, and a **Game** pill
  that flips it back, both at the window's bottom-right. (v0.6.1)

### Improvements

- **Two screens: the bottom acts, the top informs.** Tools, game lists,
  Settings, prompts and the in-game menu open on the bottom screen. The
  top screen shows the highlighted game's details (synopsis, play time,
  achievements and a picture) or a console's or collection's stats. See
  [Dual Screens](../../mobile/dual-screen.md).
- **Second-screen game panel.** Shortcuts is a grid of tiles, your touch
  buttons first, over a strip of save-state slots with their screenshots.
  A new Settings tab has volume, Screen Scaling, Screen Sharpness and
  Shader, applied live.
- **Apps on the top screen.** Home takes the top screen back from an app.
  A one-screen game leaves the app there so you can watch while playing,
  and **Use top screen** in the in-game menu moves the game up anyway.
  The Apps tile no longer fills the top screen with its list.
- **Options by group.** Console Settings and Frontend become **Display**,
  **Controls**, **Gameplay**, **Audio** and **Multiplayer**, and Core
  Options is now **Emulator**. In two panes, `Left` / `Right` only move
  between the panes; press `A` on a row to change its value.
- **In-game menu.** A tab row runs across the menu: **Menu**,
  **Achievements**, **Cheats** and **Players**. **Reset** is a row on the
  first page, and the shortcut tiles are gone.
- **Launch and quit.** A game opens straight from the menu and quits
  straight back: no app-icon splash, no system slide in launcher mode, and
  no launch sequence in Minimal.
- **Netplay menu.** One card with **Connection** tabs (Wi-Fi · USB Cable ·
  Cable Link) and **Emulator** tabs, and **Host Game** and **Join Game**
  side by side. Every pop-up shares its look. A linked session (GB / GBA
  cable, DS wireless) offers **Continue · Disconnect · Quit**, and
  Disconnect lets the game play on from its own save.
- **DS and 3DS shortcuts match.** `L3` or `SELECT` + `L1` swaps the
  screens and `SELECT` + `R1` toggles stylus mode on both; in stylus mode
  the right stick, left stick or d-pad moves the pen and `R3` or `A` taps.
  On 3DS, `SELECT` + `L1` and `SELECT` + `R1` traded places.
- **System buttons.** Setup no longer asks for your controller's buttons.
  A pad's Back and Menu keys stand in for the `SELECT`, `START` or `MENU`
  it lacks, and the small button beside an AYANEO's logo button is `MENU`.
  **Controls → System buttons** binds a button from any device, such as a
  handheld's own buttons beside its pad. See
  [System buttons](../../mobile/controls-settings.md#system-buttons).
- **Button hints** show by default again, unless you set them yourself.
- **Home.** Most played is back on List and Minimal Home. Grid Home in
  landscape puts pinned tools in a row under Continue. Pinned tools and
  the Tools tab use one fixed tile on every screen.
- **Game lists.** The horizontal Carousel draws the selected game's
  details under its title, and Grid shows them on the selected tile.
- **Tools.** RetroAchievements, Cheats & Patches, Device Sync and Artwork
  use the Settings look. **Sync now** shows how many unlocks are waiting.
- **Device Sync asks before it syncs.** After pairing it shows the other
  device's address and your own; press `A` to sync. A search with no
  answer gives up after 5 minutes. See
  [Device Sync](../../mobile/device-sync.md).
- **Updates.** An in-app update only downloads from GitHub and installs
  only when its checksum matches.
- **Screen sleep.** The menu never keeps the screen on, and a game does
  only while it runs: a paused game sleeps on the device's timeout.
- **GBA sound.** gpSP sounds like mGBA: clearer highs in sampled music,
  such as Pokémon FireRed's, and the same volume.
- **Wii and GameCube.** Each game's own fixes stay on after an option
  change, frames are paced more evenly, and the emulator is updated with
  an ARM64 texture decoder. **Wii Screen → Auto** picks 16:9 only on a
  wide screen in landscape, and the touch pointer follows the shape a
  resumed game really has.
- **Nintendo DS.** melonDS DS 1.4.0 with its new OpenGL renderer: screen
  captures and scaled 2D are drawn at the 3D Resolution. Shaders apply to
  the top screen only, as a whole picture, on DS and 3DS.
- **Nintendo 3DS.** Azahar 2126.2. Save states keep loading after an
  emulator update, the OpenGL ES shader cache is kept between runs, and
  Vulkan compiles new shaders in the background.
- **PlayStation 2.** ARMSX2 2.9.2. With the picture on a second display,
  3D Resolution measures that display instead of falling to 1x.
- **Emulator updates.** FBNeo (8,510 sets), PPSSPP, Flycast,
  Mupen64Plus-Next, PCSX ReARMed, SwanStation, PicoDrive, PrBoom (Heretic
  and Hexen), Gearcoleco, Stella 2014, Beetle PCE Fast, Beetle VB, RACE,
  ProSystem, A5200, PokeMini, FCEUmm, Supafaust, Gambatte, Genesis Plus
  GX, Handy and Fake-08 move to their latest versions. Save states from
  v0.5.1 still load, except DS states made before melonDS DS 1.4.0 and
  FBNeo states whose size changed, such as Neo Geo games'. Those are
  refused, and the game starts fresh from its in-game save. 89 FBNeo sets
  changed their ROMs and need updated zips, and a few were renamed (`alienaru` →
  `alienar`, `gradiusb` → `bs_gradius`, `sailormnj` → `sailormn`).
- **Vertical arcade and WonderSwan games** are turned correctly on a
  second display and stay there.
- **Speed and battery.** Pausing a game or pressing Home no longer waits
  on the save, the menu rebuilds less while you move, art fetches make
  fewer requests, and a paused game or a picture hidden behind the panel
  costs less to draw.

- **Screen Scaling Auto fills the screen.** Every console now fits the
  space it has at any size; **Native** keeps whole-number scales. A picture
  at an in-between size is drawn sharp bilinear while Screen Sharpness is
  Nearest. (v0.6.1)
- **DS and 3DS full width in portrait.** With Auto, a DS **Large screen**
  puts the top screen across the full width with the touch screen under it,
  and **Stacked** makes both screens full width. The 3DS opens in Large
  screen by default with the on-screen pad (Stacked with a controller).
  A two-screen stack starts under the camera cutout. (v0.6.1)
- **Game lists.** New installs use **Backdrop**, and **Game info** shows
  achievements by default. On two screens Backdrop is offered again; only
  the vertical Carousel and Backdrop run across. The Layout dropdown is as
  wide as its choices. (v0.6.1)
- **Tools grid** uses the fewest columns that fill the rows in view and is
  centred, so 7 tools on a 6 × 3 screen sit 3, 3 and 1. (v0.6.1)
- **Small screens.** On a pad skin's touch screen, Settings pages scroll
  with the next row peeking under a thin fade, the Carousel's selected item
  takes at most 60% of the width, and the game panel and in-game menu show
  a one-line header (name, clock, battery). (v0.6.1)
- **Notifications** sit at the top centre in portrait, never on a DS or 3DS
  touch screen. (v0.6.1)
- **Button layout editor.** Buttons that only touched at a corner are no
  longer one group, the large layouts' touch shortcuts can be moved, and
  the buttons show at full opacity while editing. (v0.6.1)
- **Setup buttons** look like a pop-up's: the page's main action, such as
  **Continue**, is always in your accent, the others are outlined, and a
  ring shows where the controller is. A page whose only button is **Skip**
  shows it in the accent. (v0.6.2)
- **Folder picker.** **Use this folder** and **New folder** sit side by
  side, the first in your accent. `Left` / `Right` move between them and
  back to the folders. See
  [The folder picker](../../mobile/library.md#the-folder-picker). (v0.6.2)

### Fixes

- **Play time** is no longer cut short when the menu reads game time while
  a game is running, and merging split ROM folders moves their play time
  too.
- **RetroAchievements** unlocks are no longer lost when the menu and a
  game write at once, or when the server refuses the sign-in mid-game.
  Refresh and Cancel no longer crash when storage can't be read.
- **Save slots:** a slot saved over shows its new screenshot.
- **Second display:** Wii and GameCube games no longer show half-drawn
  frames and flicker there.
- **DS:** some scenes drew warped textures with OpenGL, such as Mario Kart
  DS's start-line flyover.
- **3DS:** stylus mode moves its pointer again.
- **Dreamcast:** the memory card is written out after every save.
- **Disc games** whose `.cue`, `.m3u` or `.gdi` sheet uses an older text
  encoding, a byte-order mark or different letter case now move, merge and
  open.
- **Artwork:** Replace no longer deletes the picture it just wrote on
  storage that ignores letter case, and Pause, Cancel and Reset can't
  hang a fetch.
- **Device Sync** never sends the temporary files of an interrupted
  write.
- **Cheats & Patches** only removes files it installed itself.
- **Half-folded launch:** a game started on a half-folded phone opens in
  the hinge layout.
- **Settings changed while a game is in the background** apply when it
  comes back.
- **Two-pane Settings:** holding `Left` or `Right` moves one level, not
  page after page.
- **Pause when unfocused:** the screen can sleep while it holds a game.
- **`SELECT` + `START`** opens the context menu on the main menu; before,
  `SELECT` or `START` acted the moment it was pressed. (v0.6.1)
- **DS:** `L2` swaps the screens and `R2` toggles the stylus, as `L3` /
  `R3` and `SELECT` + `L1` / `R1` do. (v0.6.1)
- **Pad Opacity** applies again to on-screen buttons moved over the
  picture. (v0.6.1)
- **3DS:** the top screen no longer stops short of full width after the
  touch screen's size changes. (v0.6.1)
- **In-game menu:** the Options column shows that more rows are below.
  (v0.6.1)
- **Pad skins:** the touch shortcuts no longer show under the game panel,
  and the DS touch screen takes taps beside the on-screen buttons. (v0.6.1)
- **Device Sync** opens again. Since v0.6.1 it closed the app, from
  **Tools** and as setup's Device Sync step. (v0.6.2)

## v0.5.0

*31 October 2026 · v0.5.1 on 2 November*

The picture and the on-screen pad are now laid out together. In landscape the
pad sits beside the game instead of over its edges, and pixel-art consoles
get the largest whole-number size that fits. DS and 3DS games get new
layouts, a half-folded layout on foldables, and a **Mic** for games that ask
you to blow or shout. The main menu moves its tabs to the bottom, colour now
marks the selected game in every layout, and Settings is rebuilt as a quiet
block of words; the in-game menu and every pop-up follow its look. The
PlayStation 2 joins the bundled consoles, N64 games take high-resolution
texture packs, and your own shaders go in the home folder. Games now run
in a process of their own, so quitting one frees everything it used.

### New features

- **PlayStation 2.** PS2 games run on the new **ARMSX2** core, with a full
  DualShock 2 on screen: the d-pad and both sticks always there, and `L3` /
  `R3` buttons under the sticks. Put a BIOS (any `.bin` dump) in `Bios/PS2/`
  and games in `Roms/Sony PlayStation 2 (PS2)/`; both folders appear on the
  first start after updating. Each game gets its own memory card in
  `Saves/PS2/<game>/`, and save states, resume and the Game Switcher work as
  on the other consoles. Two controllers give two players. **3D Resolution**
  (Auto up to **Max Scale**, 2x by default; Quality; Performance at native)
  and **Graphics API** (OpenGL ES or Vulkan) apply as on the 3DS. ISO, CHD and ZSO games open in place,
  never copied. See [PlayStation 2](../../mobile/emulators/playstation-2.md).
- **Cheats & Patches.** The cheat download also fetches PCSX2's patches for
  PS2: widescreen and no-interlacing patches for many games, turned on in
  **Core Options** in Game Settings or Emulator Settings. Your own `.pnach` cheats go in `Cheats/PS2/`. See
  [Cheats & Patches](../../mobile/emulators/playstation-2.md#cheats-patches).
- **Microphone for DS and 3DS.** Games that listen, such as Fossil Fighters,
  Zelda Spirit Tracks or Nintendogs, hear your phone's microphone while their
  **Mic** is on. Turn it on with the round mic button on the pad (bottom
  left in portrait, right of `L` in landscape), the **Mic** tile in the game panel, or a **Toggle mic**
  shortcut. Android asks for the microphone the first time; without it, the
  game hears a made-up blow so mic puzzles can still be passed. The Mic is
  off each time a game starts. See
  [Nintendo DS](../../mobile/emulators/nintendo-ds.md#microphone) and
  [Microphone access](../../mobile/library.md#microphone-access).
- **Pad beside the picture.** In landscape the pad's two halves sit either
  side of the game, solid where they clear it and see-through only where
  they overlap. DS and 3DS **STYLUS** and **SWAP**, and your touch buttons,
  get a second row under `MENU` and `START`. See
  [Landscape](../../mobile/controls.md#landscape).
- **Screen Scaling → Auto**, the new default. Arcade and 2D home consoles
  take the largest whole-number size that fits, 2D handhelds play at Native,
  and 3D consoles fill their space at their own shape. A Screen Scaling you
  picked yourself is kept. See
  [Display](../../mobile/in-game-menu.md#display).
- **New DS and 3DS layouts.** Large screen, Stacked, Single screen, Picture
  in picture and Side by side, at whole-number sizes, with a default that
  suits your screen. Your old pick carries over. See
  [Screen layouts](../../mobile/emulators/nintendo-ds.md#screen-layouts).
- **Half-folded DS and 3DS.** Fold a Galaxy Z Fold partway and the game
  lays itself out like a DS: the top screen above the hinge, the touch
  screen below it with the pad either side. See
  [Foldables](../../mobile/foldables.md#nintendo-ds-and-3ds-half-folded).
- **Black pad theme.** A pure black portrait pad, with **Pad buttons** Grey
  or Outline. See [Pad theme](../../mobile/appearance.md#pad-theme).
- **Tabs at the bottom.** The main menu's tabs sit along the bottom, with
  Home's stats and the **Recent** and **Search** icons at the top. Swipe
  sideways to switch tabs: the page slides while the tabs and icons stay put.
  The main menu has no hint bar any more. See [Tabs](../../mobile/main-menu.md#tabs).
- **Colour marks the selection.** In Grid, Carousel and Backdrop, the
  selected game is in full colour with its name in your accent, and the
  others are grey and dimmed. No ring goes round the selection. See
  [Main Menu & Home](../../mobile/main-menu.md#home).
- **N64 high-resolution texture packs.** GLideN64's ready-made cache,
  `<NAME>_HIRESTEXTURES.hts`, loads from `Textures/N64/` in the home folder
  or from `.cache/` beside the game; `Textures/N64/` wins when both have it,
  so a pack can sit on internal storage while the games stay on an SD card.
  Turn on **Use High-Res textures** in the game's Core Options. Packs load
  with OpenGL ES only, and PNG packs aren't supported. **Max High-Res VRAM
  Limit** has a new **Auto** default, picked by the phone's memory. See
  [High-resolution texture packs](../../mobile/emulators/nintendo-64.md#high-resolution-texture-packs).
- **Your own shaders.** Put RetroArch GLSL shaders (`.glslp` presets, or a
  bare `.glsl` in `Shaders/` or `Shaders/glsl/`) in a `Shaders/` folder in
  the home folder, and they appear at the end of **Shaders → Shader** as
  `User/…`. Updates never touch that folder. Prefer a shader's `.glslp`: it
  can ask for sharp pixels, while a bare `.glsl` follows **Screen
  Sharpness**. See [Your own shaders](../../mobile/in-game-menu.md#your-own-shaders).
- **System buttons.** Tell NX Redux which buttons on your controller are
  `SELECT`, `START` and `MENU`, for handhelds whose menu button sends a code
  Android doesn't name. Setup asks when a controller is connected, a new
  controller model is asked once, and **Tools → Settings → Controls →
  System buttons** rebinds them. Without a `MENU`, `SELECT` + `START` opens
  the menu. See [System buttons](../../mobile/controls-settings.md#system-buttons).
- **Audio Resampling Quality.** A Console Settings row for every console,
  **Low**, **Medium**, **High** (the default) or **Max**, as on the
  handheld. Sound is now converted to the phone's rate with libsamplerate,
  so it's cleaner than before, with no seam between buffers. See
  [Audio](../../mobile/in-game-menu.md#audio).
- **Most played shelf.** Home's first shelf under your pinned games holds
  up to four games with the most play time, each showing its time. Hide it
  in **Layouts → Home → Most played shelf**. See
  [Shelves](../../mobile/foldables.md#shelves).

### Improvements

- **DS 3D Resolution.** A new Console Settings row for DS games: **Auto**
  draws 3D at the size the screen is shown (up to **Max Scale**),
  **Quality** has no cap, and **Performance** uses a fixed **Scale**.
  melonDS's own Internal Resolution and unused screen options are gone. See
  [3D rendering](../../mobile/emulators/nintendo-ds.md#3d-rendering).
- **3DS 3D Resolution.** The same row for 3DS games: **Auto** draws at the
  whole multiple of the 3DS's screen width that fits (up to **Max Scale**,
  3x by default), **Quality** has no cap, **Performance** uses a fixed
  **Scale**. Azahar's own Internal Resolution, Large Screen Proportion and
  Stereoscopic 3D Mode are gone. In a game, Console Settings lists only the
  Layout row in use. See
  [3D rendering](../../mobile/emulators/nintendo-3ds.md#3d-rendering).
- **Portrait band.** The pad band is the same height in the menu and in a
  game. With the band hidden (DS, 3DS, and tall arcade, WonderSwan and Lynx
  games), one see-through pad lies across the bottom, and the New 3DS
  C-stick sits between the d-pad and the face buttons. Your touch buttons
  sit in its top row, and DS and 3DS screens may reach a third into it, so
  the unfolded Galaxy Z Fold shows a DS game at 6× + 3×. See
  [Pad skin off](../../mobile/controls.md#pad-skin-off).
- **Shortcuts without a controller.** The bind rows only show with a
  controller connected, since the on-screen pad can't be bound. Without
  one, the page points you to **Touch button 1** and **2**. See
  [Shortcuts](../../mobile/controls-settings.md#shortcuts).
- **3DS touch.** The bottom screen takes touches wherever it is drawn, in
  every layout, with the pad shown or hidden. See
  [Touch](../../mobile/emulators/nintendo-3ds.md#touch).
- **3DS Large screen in portrait.** The bottom screen grows to fill the
  height left under the top screen, up to the top's size (half its size
  when swapped). See
  [Screen layouts](../../mobile/emulators/nintendo-3ds.md#screen-layouts).
- **Pad layout editor.** The landscape editor shows the pad as the game
  draws it, and DS and 3DS get a Half-folded layout of their own on
  foldables. Landscape moves made for the old pad over the game are cleared
  once; portrait layouts are kept.
- **Launch and quit.** A game shows black until its picture is placed,
  with no flash at the wrong size, and the menu no longer jiggles on the
  way back.
- **Grids scroll up and down.** Every Grid (Home, Consoles, Collections,
  Tools and game lists) scrolls vertically only, as many columns as the
  screen's width holds, settling on a whole row. `Left` / `Right` move
  within a row and switch tab from the first or last column. Consoles show
  their logos alone, sized to look even, with the game count under the
  selected one. See [Grid](../../mobile/main-menu.md#consoles-grid).
- **Home.** Home now starts in **Minimal**. List Home is one list with
  **Continue**, **New** and **Not started** tags and the game's facts under
  the stats. Grid Home drops its shelf labels. Carousel Home sits centred on
  the screen. See [Home](../../mobile/main-menu.md#home).
- **Game lists.** The selected game's stats sit under the list's title in
  Minimal and Grid, and in List while the hint bar shows. Carousel and
  Backdrop centre on the screen, their unselected games grey, and
  Backdrop's picture is dimmer behind the boxes. See
  [Game lists](../../mobile/main-menu.md#game-lists).
- **Button hints off by default.** Hints show only in game lists, Recent,
  search results and the tools. With a full bar, `A` **Select** and `B`
  **Back** go first. **Recent** and **Search** are always icons now, so their
  two hint rows are gone from Layouts. See
  [Page title and button hints](../../mobile/layouts.md#page-title-and-button-hints).
- **Settings.** The sections sit as a block of words at the bottom left, the
  current one in your accent; on a wide screen the rows sit beside them at a
  fixed place. One tap opens a section, a tap on a control acts, and a long
  press opens the help. Resets ask first. Section labels are in the accent.
  See [Settings](../../mobile/settings.md).
- **Accents.** The nine accents are lighter, and **Secondary accent** has its
  own darker colours, with **Auto** (a dark shade of the accent) the new
  default. Both rows are colour swatches. See
  [Accent](../../mobile/appearance.md#accent).
- **Folder picker.** Its actions sit at the bottom, under the folders, in one
  column on every screen. `Left` / `Right` jump between the folders and the
  actions. See [The folder picker](../../mobile/library.md#the-folder-picker).
- **Launching from Minimal.** The screen goes black outward from the game's
  name, and the name stays in your accent until the game's first frame. A
  long name wraps onto more lines rather than running off the screen. It
  follows Android's **Remove animations** setting.
- **Game Switcher layout** is picked from a row of choices in Layouts.
- **Games run in their own process.** A game no longer shares the menu's
  memory: **Quit** ends it and frees everything its core used. Home or sleep
  leaves it paused, and picking it again brings it back at the same moment;
  if Android reclaims it meanwhile, it resumes from its auto-save. Starting
  another game saves and closes the paused one first.
- **Launcher mode and Recents.** With NX Redux as the home app, Recents no
  longer shows a card for NX Redux's home screen, and quitting a game always
  lands back on NX Redux. See
  [Use as home screen](../../mobile/launcher.md#use-as-home-screen).
- **GBA clock and sound.** Pokémon Ruby, Sapphire and Emerald keep the real
  time after a state is resumed. gpSP plays at 65536 Hz by default, and its
  music no longer holds notes too long at 32768 Hz. GBA games start on
  low-memory handhelds such as the AYANEO Pocket Air Mini.
- **The in-game menu.** The first page and **Options** are lists of words
  as in Settings, with no pills: the selected one in your accent. Actions
  such as **Reset Parameters** and **Save Changes'** saves are words too.
  **Quit Game** and **Reset game?** put their choices side by side, and the
  **Shortcuts** tiles take fewer columns rather than cutting a label short.
  See [In-game Menu](../../mobile/in-game-menu.md).
- **Pop-ups.** Every pop-up's buttons sit inside it, side by side, with no
  key hints under it. The controller works in it alone: it opens on its
  first button, `Left` / `Right` move between the buttons, `A` presses the
  lit one and `B` cancels. In **Rename**, `Down` moves from the text to
  **OK**. The left stick works as the d-pad, also behind a text box.
- **Setup.** Every setup step uses the Settings look: the step's question
  as a large title, its rows, and the buttons as words at the bottom.
  **Fetch artwork** holds the ScreenScraper sign-in and the SteamGridDB and
  TheGamesDB keys. With **Move** on, a new ROMs folder asks before moving
  its games, and says they are moved, not copied.
- **Grid and Home.** Unselected tiles are brighter. Tool and collection
  names break only between words and keep clear of the tile's edges
  (**Cheats & / Patches**). In the Carousel's **Consoles**, **Collections**
  and **Tools**, the centred item is in your accent. List Home puts the
  game's facts on one line under the stats.
- **Settings → Layouts.** The picture under the rows is no longer dimmed
  while the list scrolls.
- **Accents.** Orange, Violet and Pink are a little brighter, so a selected
  name stands out from the grey ones around it.
- **Achievements.** Running **Download all game data** again finds a game
  that moved to another folder, such as an SD card, so its achievement line
  comes back. See
  [Downloading all game data](../../mobile/retroachievements.md#downloading-all-game-data).
- **System buttons: Back can be bound.** Handhelds whose home button acts
  as Back, such as the Retroid Pocket Classic, can bind it as `MENU` in
  setup and in **Controls → System buttons**. Only `B` goes back now.
  (v0.5.1)

## v0.4.0

*25 October 2026 · v0.4.1 and v0.4.2 on 25 October*

Play on two screens: DS and 3DS games put the bottom screen on a second
display, other games get a game panel there, and the main menu spreads across
both. Fast forward, rewind and reset arrive with shortcuts you set yourself,
saves move into your home folder so an uninstall keeps them, and the GitHub
build now updates itself.

Patch v0.4.1 brings back save-state screenshots, resumes without a black
screen, quits instantly and adds page jump and a Save & Quit shortcut;
v0.4.2 fixes **Ready to install** in About. Their changes are listed below,
marked with their version.

### New features

- **Dual screen.** With a second display, a dual-screen handheld's built-in
  screen or a wired monitor, DS and 3DS games get one screen each: the top
  screen on the picture screen and the bottom screen on the touch screen.
  The **Panel** pill puts both on the picture screen
  and the game panel on the touch screen; **Game** brings them back. Setup
  asks which screen is the bottom one on handhelds with a built-in second
  screen, and **Tools → Settings → Second screen** holds **Enable** and
  **Bottom screen**. See [Dual Screens & External
  Displays](../../mobile/dual-screen.md) and
  [Nintendo DS and 3DS](../../mobile/dual-screen.md#nintendo-ds-and-3ds).
- **The game panel.** Other games show a panel on the touch screen: box art,
  title, play time, achievements, the clock and battery, with the tabs
  **Shortcuts**, **Achievements**, **Cheats** and **Players**. Cheats now live
  in the panel's **Cheats** tab, and setting a player slot to **Empty**
  benches a pad for this game only. See
  [The game panel](../../mobile/dual-screen.md#the-game-panel).
- **The main menu on two screens.** On **Consoles** and **Collections**, the
  picture screen previews the highlighted row's games; `A` or a tap opens
  that list there, while the touch screen shows the highlighted game's
  details and achievements. Your buttons, hints and menus follow the screen
  you're on. See [The main menu](../../mobile/dual-screen.md#the-main-menu).
- **Apps and tools on the picture screen.** Apps you open from **Tools**,
  Home or the Android console open on the picture screen while the menu
  stays put, and the built-in tools (Settings, RetroAchievements, Artwork and
  the rest) open there too. See
  [Apps on the picture screen](../../mobile/dual-screen.md#apps-on-the-picture-screen).
- **Fast forward.** Toggle it, or hold it while a button is down. A
  per-console **Max FF Speed**, 2x to 8x (4x by default), caps it, and
  **FF Audio** plays the sound along.
- **Rewind.** Toggle or hold, turned on per console in **Console Settings**.
  It's off by default, and isn't offered on the 3DS, Dreamcast, PSP, Doom,
  GameCube or Wii.
- **Reset** restarts the game, and always asks first.
- **Shortcuts.** **Tools → Settings → Controls → Shortcuts** binds fast
  forward, rewind and reset to your controller: press the button you want.
  `MENU` plus a button makes a combo; a tap on `MENU` still opens the menu,
  a held one doesn't. `SELECT` and `START` can't be used. The in-game
  **Options → Shortcuts** changes them for one console or one game.
- **Touch buttons.** Two optional on-screen buttons, each **FF**, **RW**,
  **Hold FF**, **Hold RW** or **Reset**, show once you assign them. Move them
  in [Button layout](../../mobile/controls-settings.md#button-layout).
- **Fast forward, Rewind and Reset in the game panel.** The panel's
  **Shortcuts** tab has working tiles for them, and **Screenshot** is gone.
  A ►► or ◄◄ mark at the top right of the game shows while either runs.
- **In-app update** for the build from GitHub. On the main menu, at most once
  a day, **Update available** shows the new version and what's in it:
  **Update** downloads and installs it, **Not now** keeps that version quiet.
  The install waits until no game, sync or download is running.
  **Tools → Settings → System → About → Check for updates** checks at any
  time. See [Check for updates](../../mobile/about.md#check-for-updates).
- **Saves in your home folder.** Battery saves, save states and per-game
  settings now live in the home folder, laid out as on the handheld's card
  (`Saves/<TAG>/` and `.userdata/`), so uninstalling the app no longer loses
  them. Without All files access, the home is
  `Android/media/com.nxredux.mobile/`, which a file manager can reach. Your
  saves from v0.3.0 and earlier move the first time you open this version.
  See [Saves](../../mobile/library.md#saves),
  [Without All files access](../../mobile/getting-started.md#without-all-files-access)
  and [Upgrading from an earlier version](../../mobile/getting-started.md#upgrading-from-an-earlier-version).
- **The Apps drawer.** **Tools → Apps** is a grid of every installed app:
  open one, add it to Tools or pin it to Home. It replaces
  **Settings → Launcher → Android apps**. See
  [Android apps](../../mobile/launcher.md#android-apps).
- **Cheats for more systems.** Dreamcast, Arcade (FBNeo), ColecoVision,
  Atari 7800 and Lynx games now show and use cheats, and RAM-patch cheats
  work. With All files access, the cheat database goes in your home folder's
  `Cheats/<TAG>/`, one folder per console, so a reinstall finds it. See
  [Where the files go](../../mobile/cheats.md#where-the-files-go).
- **Page jump in game lists.** `L1` / `R1` jump to the previous or next
  letter in a console's game list, in every layout. `Left` / `Right` move a
  page in List, Minimal and the vertical Carousel and Backdrop. See
  [Game lists](../../mobile/main-menu.md#game-lists). (v0.4.1)
- **Save & Quit shortcut.** Bind it in
  [Controls → Shortcuts](../../mobile/controls-settings.md#shortcuts) to quit
  a game from a controller, saving your place, without opening the menu.
  Nothing is bound by default. (v0.4.1)

### Improvements

- **Settings, reorganised.** **Library** holds your games, folders, All files
  access and **Saves**; the new **System** section, last, holds Pause when
  unfocused, Use as home screen, Debug log, About and the licenses.
  **Emulators** is now **Emulation**, and its **Settings** row is
  **Default settings**. See [Settings](../../mobile/settings.md).
- **Touch-friendly settings rows** in Settings, Emulator and Game Settings,
  RetroAchievements and Artwork settings, and the in-game options: a switch,
  a row of choices, or the value with `›` that opens a picker. The full
  description is behind the ⓘ icon or `X`. See
  [Touch](../../mobile/settings.md#touch).
- **The in-game menu** puts the game's header across the top of every page,
  with the panel beside the list. See
  [In-game Menu](../../mobile/in-game-menu.md).
- **Fades in place of scroll arrows** on lists, the settings and the in-game
  menu, and Consoles, Collections and Tools fill the page with taller rows.
- **List text** is the same size in portrait and landscape.
- **Grid Home** shows five tool squares a column and up to four games a
  shelf, with the first two pinned games beside the squares in landscape.
- **App icons in Tools** are white like the built-in tools, and built-in and
  app tools sort A–Z together, with Settings last.
- **Better cheat matching.** PSP cheat files match by region when the disc's
  serial isn't read, a ROM named without a region gets its region's files
  over a source-only pack such as `(Rumbles)`, same-ROM files and alternate
  titles that share codes merge, and names match across spacing and
  punctuation (`Soulcalibur` finds `Soul Calibur.cht`). Long codes load
  whole.
- **Pad layout.** On the portrait pad, DS and 3DS **STYLUS** and **SWAP** and
  the Wii's **MOTION** move to the top row. The GameCube pad keeps its logo,
  with `START` in the middle.
- **Shader Parameters** show only once a shader is chosen.
- **GB, GBC and GBA link sessions** carry on as a normal game when the link
  ends, with the full menu, save states and cheats.
- **Collections** opens in the Minimal layout by default.
- **Popups** follow **Appearance → Text size**, and context menus split their
  rows evenly between their two columns.
- **A stuck game** is closed after 20 seconds, and the menu says it stopped
  responding, instead of the app freezing.
- **Resume without black.** A game you resume shows the save's screenshot
  from the moment it opens until the game itself is ready, instead of a
  black screen and a glimpse of the game starting over. (v0.4.1)
- **Instant Save & Quit.** Quitting cuts straight back to Home, the game
  list or the Game Switcher, with no fade. Resuming from the
  [Game Switcher](../../mobile/game-switcher.md) no longer slides the
  switcher away first, and quitting lands back on it with the game's new
  screenshot. (v0.4.1)

### Fixes

- **Wii games** no longer sometimes freeze the app on quit.
- **Quitting a game resumed from the Game Switcher** returns to the
  [Game Switcher](../../mobile/game-switcher.md), not the page under it.
- **PSP cheats:** every cheat you turn on runs, not only the last one. Long
  codes no longer crash the SNES, Mega Drive, N64 and PC Engine emulators.
- **Moving a display in DeX** no longer reloads the game or ends netplay.
- **An extra ROM folder** emptied of games but left with subfolders no longer
  makes every rescan fail.
- **Layouts → Reset to defaults** now updates Home straight away.
- **Save-state screenshots** show again in the in-game menu's
  [Save and Load](../../mobile/in-game-menu.md#the-first-page) slots, on
  Home's Continue card and in the Game Switcher. With saves in your home
  folder they were missing, and Continue showed the game's artwork
  instead. (v0.4.1)
- **Continue** shows the screenshot of your latest save after you leave a
  game from a game list or the Game Switcher, without restarting the app.
  (v0.4.1)
- **Ready to install** in Settings → About installs when you press it.
  Before, a download that finished while Settings was open only installed
  after you went back to the main menu. (v0.4.2)

## v0.3.0

*21 October 2026*

A new Minimal layout: just big names, no art, on Home, every tab and the game
lists. Art you delete or add outside the app now shows without a rescan.

### New features

- **Minimal layout.** Pick **Minimal** for Home, Consoles, Collections, Tools
  or any game list in **Tools → Settings → Layouts**. Only the names show, big:
  the selected one solid in your accent, the others outlined and fading away
  from it. Opening a console or a collection flies its name into the game
  list's title, and **Back** drops it into the list again. The Layouts page
  has pictures of it. See [Minimal Home](../../mobile/main-menu.md#minimal),
  [Minimal Consoles](../../mobile/main-menu.md#consoles-minimal) and
  [Minimal game lists](../../mobile/main-menu.md#games-minimal).

### Improvements

- **Art changed outside the app** shows when you come back to the app or open
  **Artwork**, without a rescan. Art you deleted is counted as missing again,
  so **Fetch art** is offered for it in the game menu.
- **The selection ring** on Home, the Grid and the Carousels is thinner.

## v0.2.0

*20 October 2026*

Bring your saves over from another app, a folder or a zip file. The DS and
3DS get a portrait pad you can hide, more screen layouts and on-screen Stylus
and Swap buttons. The Consoles Carousel can show your own console
backgrounds.

### New features

- **Import saves from anywhere.** **Tools → Settings → Emulators → Saves →
  Import saves** copies battery saves and save states **From a folder**,
  **From a zip file** or **From RetroArch**. Saves are matched to your games
  by name, nothing is moved or deleted, and a state never overwrites one you
  already have. First-run setup gets a matching **Bring your saves** step.
  See [Import saves](../../mobile/library.md#import-saves).
- **DS and 3DS: hide the portrait pad.** Long-press the arrow at the bottom
  right of the pad to hide it: the screens take its room and see-through
  buttons sit over the game. Long-press again to bring it back. See
  [Nintendo DS](../../mobile/emulators/nintendo-ds.md#pad-skin) and
  [Nintendo 3DS](../../mobile/emulators/nintendo-3ds.md#pad-skin).
- **DS and 3DS: more screen layouts.** Large screen on both, Side by side in
  portrait and Stacked in landscape on the DS, and separate layouts for
  portrait, portrait with a controller and landscape on the 3DS. See the
  [DS](../../mobile/emulators/nintendo-ds.md#screen-layouts) and
  [3DS](../../mobile/emulators/nintendo-3ds.md#screen-layouts) screen layouts.
- **DS and 3DS: Stylus and Swap buttons** on the on-screen pad. **Swap**
  trades the two screens, so you can touch the bottom screen under the
  see-through pad. See
  [Stylus mode](../../mobile/emulators/nintendo-ds.md#stylus-mode).
- **Console backgrounds in the Carousel.** **Consoles controller** is now
  **Consoles background** and works in the Carousel too: **Background** shows
  the console's own `.media/bg.png` behind the row, **None** shows neither,
  and the picture on the Layouts page follows it. See
  [Consoles background](../../mobile/layouts.md#consoles-background).

### Improvements

- **Artwork for badly named zips.** When a zipped game's name isn't found,
  the second lookup now uses the ROM inside the zip, so it gets its art. A
  7z is no longer looked up a second time, which saves ScreenScraper quota.
- **Artwork progress** drops games as they finish, so the one being fetched
  stays in view on a long library.
- **On-screen pad labels** are bigger on the portrait pad, and the Wii
  Classic Controller's lowercase letters sit in the middle of their buttons.
- **Bring your saves** has **Skip** at the top right, as the other setup
  steps do.

### Fixes

- **BIOS files in ROM folders** (such as `scph1001.bin` or `bios7.bin`) are
  no longer listed as games, so artwork fetches stop asking for them.

## v0.1.0

*18 October 2026 · v0.1.1 on 19 October*

The first public release: an early preview, so our first players can try it
and tell us what works and what doesn't before v1.0. Expect rough edges, and
keep a copy of your saves (**Tools → Settings → Emulators → Saves → Export saves**)
while it settles.

It needs Android 8.0 or later on a 64-bit ARM (arm64) device. Bring your own
games and, for the systems that need them, BIOS files. See
[Getting Started on Mobile](../../mobile/getting-started.md).

Patch v0.1.1 fixes games that failed to start on Android 14 and older with
**Could not start the game … library not found**.

### What's in it

- **First-run setup.** Text size, your folders, your handheld, artwork,
  RetroAchievements and the menu's look, page by page.
  [Getting Started](../../mobile/getting-started.md#first-run-setup)
- **The NX Redux menu.** Home, Consoles, Collections and Tools tabs in
  List, Grid, Carousel or Backdrop, search, pinned games and tools, and the
  Game Switcher. [Main Menu & Home](../../mobile/main-menu.md),
  [Menu Layouts](../../mobile/layouts.md)
- **One library with the handheld.** The same `Roms/`, `Bios/` and
  `Collections/` folders, extra ROM folders scanned in place, and saves kept
  inside the app with Export and Import.
  [Library & ROM folders](../../mobile/library.md)
- **30+ systems, built in.** From the Game Boy and NES to the PlayStation,
  PSP, Nintendo 64, Dreamcast, Nintendo DS and 3DS, and Wii & GameCube.
  [Bundled Emulators](../../mobile/emulators/index.md)
- **The in-game menu.** Save states with previews, per-console and per-game
  options, shaders, screen scaling and [cheats](../../mobile/cheats.md).
  [In-Game Menu](../../mobile/in-game-menu.md)
- **Controls your way.** An on-screen pad for each console with themes and an
  editable layout, any Android controller, and rumble.
  [Controls](../../mobile/controls.md)
- **Play together.** [Netplay](../../mobile/netplay.md) with another phone
  or an NX Redux handheld over Wi-Fi or a USB-C cable, Game Boy and GBA link
  trades included, and [local multiplayer](../../mobile/multiplayer.md) for
  up to four controllers.
- **RetroAchievements.** Earn achievements offline and sync them later, with
  an achievements panel on every game list.
  [RetroAchievements](../../mobile/retroachievements.md)
- **Device Sync.** Carry games, saves and save states between the phone and
  an NX Redux handheld. [Device Sync](../../mobile/device-sync.md)
- **And more.** [Artwork](../../mobile/artwork.md) for your games, a
  [Game Tracker](../../mobile/game-tracker.md), the app as your
  [home screen](../../mobile/launcher.md) with your Android games, Flex mode
  on [foldables](../../mobile/foldables.md), and Large or Small
  [text size](../../mobile/appearance.md#text-size).

### Not in this release

Features many retro frontends have that this preview doesn't yet:

- **Fast-forward, slow motion and rewind.**
- **Screenshots** of a game while you play.
- **Turbo (autofire) buttons**, other than the few cores with their own
  turbo option.
- **Full button remapping.** Controller Layout swaps the `A`/`B` and `X`/`Y`
  letters, and Pad layout moves the on-screen buttons, but you can't assign
  any button to any action.
- **Run-ahead** to cut input lag, other than the few cores with their own
  run-ahead option.
- **ROM patches** (IPS, BPS, UPS) applied at launch: a patched game has to be
  patched into its own file.
- **RetroAchievements leaderboards**, and hardcore mode (the same as on the
  handheld).
- **Cloud saves.** Saves stay on the phone; Device Sync carries them to a
  handheld, and Export saves makes a backup.
- **External display:** playing on a TV or monitor over a cable or casting.
- **Home computers** such as the Amiga and C64, which the handheld runs.
- **iOS.**

### Feedback

This preview is for finding what to fix and improve before v1.0. Tell us
what goes wrong, which games don't run well on your phone, and what you'd
like to see. Open an issue on
[GitHub](https://github.com/nx-redux/nx-mobile/issues), with your phone's
model and Android version (**Tools → Settings → About → Copy device info** copies them
for you).
