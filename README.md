# Secret Routes

This repository holds two [ChatTriggers](https://chattriggers.com) modules:

| Module | For | What it does |
| --- | --- | --- |
| [**SecretRoutes**](#secretroutes) | Hypixel | Legit help: secret waypoints, route lines, a room HUD and small helpers |
| [**AutoRoutes**](#autoroutes) | Dungeon simulator servers only | Route rings that act for you, a block edit mode and dungeon cheats. Turns itself off on Hypixel |

Each top-level folder is a module you can drop into your modules folder.

## SecretRoutes

A ChatTriggers module for Hypixel SkyBlock dungeons that helps you learn where the secrets are and how to get through a room. It sits on top of [BetterMap](https://chattriggers.com/modules/v/BetterMap): BetterMap scans the dungeon and shares secrets with your party, Secret Routes draws everything in the world for you.

### Features

- **Secret waypoints**: a box on every secret in the room you are in, with separate toggles and colors for chests, items, wither essence, redstone keys and bats. Optional labels and see-through-walls rendering.
- **Route line**: a line to the closest secret you haven't collected, or a full route through every secret left in the room.
- **Custom routes**: record your own route through a room, point by point. It's saved per room and drawn instead of the automatic route.
- **Synced with your party**: collected secrets come from BetterMap, so secrets your teammates pick up (if they also use BetterMap) disappear for you too. Waypoints hide once the action bar says the room is done.
- **Room HUD**: the name of the room you are in and how many of its secrets you have found, anywhere on screen.
- **Room done alert**: a chat message and a sound once you have found every secret in a room.
- **Sneak click reminder**: a chat message or Essential pop-up when you open a secret chest without sneaking.
- **Sack commands**: `/spiritleap`, `/enderpearl` and `/superboom` take items out of your sacks.
- **Room tools**: `/secretroutes room` shows info about the current room, `/placepoint` gives the room coordinates of any block.

### Requirements

- Minecraft 1.8.9 with Forge
- [ChatTriggers](https://chattriggers.com) 2.x
- The [BetterMap](https://chattriggers.com/modules/v/BetterMap) and [Vigilance](https://chattriggers.com/modules/v/Vigilance) modules. `/ct import` installs them automatically.
- Optional: [Essential](https://essential.gg) for pop-up notifications

### Installation

Once the module is on the ChatTriggers website:

```
/ct import SecretRoutes
```

Or install it by hand:

1. Download this repository and unzip it.
2. Copy the `SecretRoutes` folder into `.minecraft/config/ChatTriggers/modules/`. Keep the folder name, the module loads its files from it.
3. Install the dependencies with `/ct import BetterMap` and `/ct import Vigilance`.
4. Run `/ct load` in game.

### Usage

| Command | What it does |
| --- | --- |
| `/secretroutes` | Opens the settings (alias `/sroutes`) |
| `/secretroutes room` | Name, type, secrets and crypts of the room you are in |
| `/secretroutes route add` | Adds the block you look at (or stand on) to the room's custom route |
| `/secretroutes route undo` | Removes the last point of the room's custom route |
| `/secretroutes route clear` | Deletes the room's custom route |
| `/secretroutes help` | Lists the commands |
| `/placepoint` | Room coordinates of the block you look at, click to copy (alias `/pp`) |
| `/spiritleap [amount]` | Takes spirit leaps from your sacks, default 16 (aliases `/sl`, `/spl`, `/leaps`) |
| `/enderpearl [amount]` | Takes ender pearls from your sacks, default 16 (aliases `/ep`, `/pearls`) |
| `/superboom [amount]` | Takes superboom TNT from your sacks, default 64 (aliases `/boom`, `/tnt`) |

The **Add Route Point** key is under *Secret Routes* in Minecraft's Controls menu. It is unbound by default.

### Project structure

```
SecretRoutes/
├── index.js                  Entry point, loads every feature
├── config.js                 Vigilance settings (/secretroutes)
├── metadata.json             ChatTriggers module metadata
├── Utils/
│   ├── bettermap.js          Reads the dungeon map from BetterMap
│   ├── render.js             Boxes, lines and labels in the world
│   ├── notify.js             Essential pop-ups with a chat fallback
│   └── prefix.js             Chat prefix
├── features/
│   ├── secretWaypoints.js    Secret boxes and labels
│   ├── secretRoute.js        Automatic route line
│   ├── customRoutes.js       Recording and drawing your own routes
│   ├── roomHud.js            On-screen room info
│   ├── roomDoneAlert.js      Message and sound when a room is done
│   ├── commands.js           /secretroutes
│   ├── sneakClickReminder.js
│   ├── sackCommands.js
│   └── devTools.js           /placepoint
```

### Tips

- Turn off **Show secrets** in BetterMap's settings, otherwise you get BetterMap's boxes on top of these.
- Waypoints show up once BetterMap has worked out which way the room is rotated. If a room has none, walk around in it for a second, then check `/secretroutes room`.
- Custom routes are saved in `SecretRoutes/routes.json` in your modules folder, keyed by room name. Copy that file to share your routes.

### Fair play

Secret Routes only shows information: it never moves, clicks or changes blocks for you. You still do every route yourself.

## AutoRoutes

AutoRoutes is for dungeon simulator servers. It checks the server address and does nothing on Hypixel: every command refuses and no ring, edit or cheat runs.

It needs SecretRoutes, BetterMap and Vigilance. Install it the same way, by copying the `AutoRoutes` folder next to `SecretRoutes`.

### Route rings

A ring sits on a block and does one action when you walk into it. Rings are saved per dungeon room, relative to the room's corner and rotation, so a route works wherever the room is placed and however it is turned. In the boss they are saved per floor with fixed coordinates.

| Command | What it does |
| --- | --- |
| `/ar` | Opens the settings (also `/autoroutes`) |
| `/ar add <action>` | Adds a ring where you stand. Rings that aim use the block you look at |
| `/ar remove` | Removes the closest ring within 3 blocks |
| `/ar clear` | Removes every ring in this room or boss |
| `/ar list` | Lists the rings here |

| Action | What it does |
| --- | --- |
| `etherwarp` | Looks at the target, sneaks and uses your held item |
| `use` | Looks at the target and uses your held item |
| `look` | Looks at the target |
| `walk` | Faces the target and walks forward until a `stop` ring |
| `stop` | Stops walking |
| `jump` | Jumps once |

### Edit mode

Edit mode changes blocks on your client and saves them, using the same per-room and per-boss storage as rings. Edits come back when you re-enter the room, in every dungeon.

| Command | What it does |
| --- | --- |
| `/em` | Turns edit mode on or off (also `/editmode`) |
| `/em <brush> [color]` | Picks a brush and turns edit mode on, eg `/em air`, `/em sg red`, `/em glass` |
| `/em undo` | Puts back the last edited block in this room or boss |
| `/em clear` | Puts back every edited block in this room or boss |
| `/em list` | How many edits this room or boss has |

Brushes: `air`, `glass`, `sg` (stained glass), `pane`, `wool`, `clay`, `stone`, `barrier`, `slab`. Colored brushes take a color name or 0-15.

While edit mode is on, right click places the brush against the side of the block you click (with `air` it removes that block) and left click removes a block.

### Cheats

**Ghost blocks** (hold the Ghost Block key, set it in Controls) and **auto sneak** on chests. Both are off by default.

### Project structure

```
AutoRoutes/
├── index.js
├── config.js                 Vigilance settings (/ar)
├── metadata.json
├── Utils/
│   ├── server.js             Turns everything off on Hypixel
│   ├── area.js               Room-relative and boss coordinates, JSON storage
│   ├── blocks.js             Client-side block changes
│   ├── input.js              Looking, key presses and a tick scheduler
│   └── prefix.js
└── features/
    ├── autoRoutes.js         Route rings and /ar
    ├── editMode.js           /em
    ├── ghostBlocks.js
    └── autoSneakClickChests.js
```

Rings and edits are saved in `AutoRoutes/routes.json` and `AutoRoutes/edits.json`.

## Credits

- [BetterMap](https://chattriggers.com/modules/v/BetterMap) by Bloom, Soopyboo32 and Tenios: dungeon scanning, room data and the secret sync this module builds on.
- [DocilElm](https://github.com/DocilElm): world/area helpers and general help.
