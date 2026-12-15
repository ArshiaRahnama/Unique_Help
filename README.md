<div align="center">

<img src="ui/img/icon.png" width="96" alt="Unique logo">

# Unique_Help

**A modern, bilingual in-game help & guide menu for FiveM — works on legacy ESX (essentialmode), new ESX and QBCore / Qbox.**
Global search · favorites · 5 color themes · Persian (RTL) + English (LTR) · zero build step.

[![License: AGPL v3](https://img.shields.io/badge/license-AGPL--3.0-e0a526)](#license)
![FiveM](https://img.shields.io/badge/FiveM-cerulean-7c6cff)
![Lua](https://img.shields.io/badge/Lua-5.4-2c2d72)
![ESX](https://img.shields.io/badge/ESX-legacy%20%2B%20new-22b8e6) ![QBCore](https://img.shields.io/badge/QBCore-Qbox%20ready-e0a526)
![Version](https://img.shields.io/badge/version-2.4.0-f43f5e)
![Dependencies](https://img.shields.io/badge/dependencies-none-22c58a)

<img src="docs/screenshots/home-en.png" alt="Unique_Help home screen (English)" width="860">

</div>

---

## Table of contents

[Features](#features) · [Frameworks](#framework-support) · [Screenshots](#screenshots) · [Installation](#installation) · [Commands & API](#commands--api) · [Configuration](#configuration) · [Adding guides](#adding-guides) · [Languages](#languages) · [Browser preview](#browser-preview) · [Project structure](#project-structure) · [Contributing](#contributing) · [License](#license) · [Credits](#credits)

## Features

- **Multi-framework** — auto-detects legacy ESX (`essentialmode`), new ESX (`es_extended`), QBCore / Qbox, or runs standalone.
- **Bilingual UI** — Persian and English with automatic **RTL / LTR** switching, a language toggle inside the menu, and per-player memory of the choice.
- **Global search** across every guide (`/` or `Ctrl+K`), Persian/Arabic letter normalization, matches both languages at once.
- **Favorites** and **Recently viewed**, stored on the player's machine.
- **5 color themes** — gold (default), violet, cyan, rose, emerald — switchable by the player.
- **Guide reader** — numbered steps, `{ E }` → keyboard-key chips, click-to-zoom screenshots, reading progress bar, "next guide" button, links between guides.
- **Job filtering** — hide categories or single guides per job (`allowed = { "mechanic" }`), supports `job2`.
- **Hotkey** that players can rebind in FiveM settings (`F10` by default), cooldown, background blur, blocked while dead/cuffed.
- **Design system** — three-layer tokens (primitive → semantic → component), rotating gold border, aurora background, spotlight hover, accessible focus rings, `prefers-reduced-motion` support.
- **No dependencies** — plain HTML/CSS/JS. No Node, no React, no build pipeline.
- Missing images are skipped automatically, so a half-finished config never shows broken pictures.

## Framework support

The framework is detected automatically (`qb-core` → `es_extended` → `essentialmode` → standalone). Override it in `settings.lua` if needed.

| Framework | Detected by | Jobs for `allowed` | Admin check |
|---|---|---|---|
| Legacy ESX / essentialmode | `essentialmode` + the `esx:getSharedObject` event | `job`, `job2` | `xPlayer.getGroup()` |
| New ESX (1.9+ / legacy) | `es_extended` export | `job`, `job2` | `xPlayer.getGroup()` |
| QBCore / Qbox | `qb-core` (Qbox via its compat export) | `job`, `gang` | `HasPermission` |
| Standalone | nothing found | `unemployed` | ACE only |

```lua
Framework        = 'auto',
ESXResource      = 'es_extended',
ESXEvent         = 'esx:getSharedObject',
QBResource       = 'qb-core',
Notify           = 'auto',
AdminAce         = 'unique_help.admin',
```

Notifications use the framework's own system (`showNotification` / `QBCore:Notify`); set `Notify = 'ox_lib'` or `'native'` to change that. For ACE-based admin access add `add_ace group.admin unique_help.admin allow` to `server.cfg`.

## Screenshots

### English (LTR)

| Home | Category |
|:---:|:---:|
| <img src="docs/screenshots/home-en.png" alt="Home (EN)"> | <img src="docs/screenshots/category-en.png" alt="Category (EN)"> |

<p align="center"><img src="docs/screenshots/guide-en-violet.png" alt="Guide reader with the violet theme (EN)" width="760"></p>

### Persian (RTL)

| Home | Category |
|:---:|:---:|
| <img src="docs/screenshots/home-fa.png" alt="Home (FA)"> | <img src="docs/screenshots/category-fa.png" alt="Category (FA)"> |

| Guide reader | Search |
|:---:|:---:|
| <img src="docs/screenshots/guide-fa.png" alt="Guide (FA)"> | <img src="docs/screenshots/search-fa.png" alt="Search (FA)"> |

> The screenshots use the demo data from `ui/js/demo.js`. Your own guide images go in `ui/img/guides/`.

## Installation

1. Clone or download this repository into your `resources` folder:
   ```bash
   git clone https://github.com/ArshiaRahnama/Unique_Help.git
   ```
2. Add it to your `server.cfg` (after your framework):
   ```cfg
   ensure Unique_Help
   ```
3. Put your guide images in `ui/img/guides/` (the expected file list is in `ui/img/guides/IMAGES_NEEDED.txt`).
4. Edit `config.lua` (content) and `settings.lua` (behavior), then restart the resource.

**Requirements:** a recent FiveM artifact (Lua 5.4). No framework is required — ESX, QBCore and Qbox are optional and auto-detected.

## Commands & API

| What | Description |
|---|---|
| `/help [pageId]` | Open the menu (optionally straight to a guide) |
| `/openhelp [playerId] [pageId]` | Open it for another player (admin groups only; also works from the server console) |
| `F10` | Default hotkey, rebindable in *Settings → Key Bindings → FiveM* |
| `exports['Unique_Help']:OpenHelpMenu(playerId, pageId)` | Server |
| `exports['Unique_Help']:CloseHelpMenu(playerId)` | Server |
| `exports['Unique_Help']:open(pageId)` · `close()` · `isOpen()` | Client |
| `TriggerEvent('unique_help:open', pageId)` · `'unique_help:close'` | Client |

## Configuration

Everything lives in [`settings.lua`](settings.lua):

| Option | Default | Description |
|---|---|---|
| `Framework` | `'auto'` | `auto` · `esx` · `qb` · `standalone` |
| `ESXResource` / `ESXEvent` / `QBResource` | `es_extended` / `esx:getSharedObject` / `qb-core` | Resource and event names, change them for renamed bases |
| `FrameworkTimeout` | `15000` | How long to wait for the framework before falling back to standalone (ms) |
| `Notify` | `'auto'` | `auto` · `ox_lib` · `native` |
| `AdminAce` | `'unique_help.admin'` | ACE permission for the admin command (`false` disables it) |
| `Command` / `AdminCommand` | `help` / `openhelp` | Command names |
| `AdminGroups` | `admin, superadmin, mod, owner, god` | ESX groups / QB permissions allowed to use the admin command |
| `OpenKey` | `'F10'` | Default hotkey (`false` disables it) |
| `Cooldown` | `1500` | Minimum delay between opens (ms) |
| `BlurBackground` | `true` | Blur the game while the menu is open |
| `CloseOnBackdrop` | `true` | Click outside the window to close |
| `BlockWhenDead` | `true` | Don't open when dead or cuffed |
| `EnableVideos` | `false` | Send `ui/media/*` videos to the client |
| `UI.theme` | `'gold'` | `gold` · `violet` · `cyan` · `rose` · `emerald` |
| `UI.scale` | `1.0` | Overall window scale |
| `UI.language` / `UI.languages` | `'fa'` / `{ 'fa', 'en' }` | Default language and the languages players can pick |
| `UI.brand` / `title` / `subtitle` (+ `_en`) | — | Branding texts |
| `UI.showFavorites` / `showRecent` / `recentLimit` | `true` / `true` / `8` | Home page sections |
| `Welcome` / `WelcomeText` | `false` | Welcome notification after joining |
| `Debug` | `false` | Console logging |

## Adding guides

Guides live in [`config.lua`](config.lua). A category is declared in `UniqueHelp.menu`, its pages in `UniqueHelp.content`:

```lua
{ id = "bank", title = "بانک", shortDis = "واریز و برداشت", search = "بانک atm",
  icon = "bank/logo.png", allowed = {},          -- allowed = { "police" } limits it to a job
  image = {
    { url = "bank/bank00.png" },                 -- image only
    { text = "با دکمه { ALT } منو را باز کنید",    -- text with a key chip
      text_en = "Hold { ALT } to open the menu",
      url = "bank/bank01.png" },                 -- text + image
    { text = "...", btn = { text = "...", text_en = "Open the TC guide", id = "tc" } },  -- link to another guide
  } }
```

Category icons: set `icon = "..."` on a menu entry — `book` `briefcase` `info` `flask` `shield` `wrench` `megaphone` `home` `star` `clock` `image` `video`.

## Languages

- English titles and short descriptions of every guide live in [`locales/en.lua`](locales/en.lua).
- Step texts: add `text_en = "..."` next to `text`, and `text_en` inside `btn`. Any field accepts a `_en` suffix (`title_en`, `shortDis_en`, `search_en`); if it's missing, the Persian value is shown.
- **Add another language** (e.g. Arabic): copy `locales/en.lua` to `locales/ar.lua` and register it in `fxmanifest.lua`, merge it in `prepareConfig()` in `client/main.lua`, add its strings to the `D` dictionary in `ui/js/app.js`, and list it in `UI.languages`.

## Browser preview

Open `ui/dev.html` directly in your browser to work on the design without launching the game. Demo data comes from `ui/js/demo.js`.

| Query string | Effect |
|---|---|
| `?lang=en` | Start in English |
| `?theme=violet` | Start with a theme |
| `?page=auctionhouse` | Open a guide directly |

## Project structure

```
Unique_Help/
├── fxmanifest.lua
├── settings.lua          # behavior & appearance options
├── bridge.lua            # ESX / QBCore / standalone abstraction
├── config.lua            # guide content
├── locales/en.lua        # English titles / descriptions
├── client/main.lua       # NUI bridge, hotkey, focus handling
├── server/main.lua       # commands, exports (framework-agnostic)
├── docs/screenshots/     # README images
└── ui/
    ├── index.html        # NUI page
    ├── dev.html          # browser preview (not used in-game)
    ├── css/style.css     # design system & components
    ├── js/app.js         # UI logic, i18n, search, favorites
    ├── js/demo.js        # demo data for dev.html
    ├── font/vazir/       # Vazirmatn
    └── img/              # logo + guide images
```

## Contributing

Issues and pull requests are welcome. Please keep the UI dependency-free, keep every new string in both languages, and test in the browser preview before opening a PR.

## License

Copyright © 2026 **Arshia Rahnama**

This program is free software: you can redistribute it and/or modify it under the terms of the **GNU Affero General Public License v3.0** (or, at your option, any later version) as published by the Free Software Foundation. It is distributed in the hope that it will be useful, but **without any warranty**. See the [`LICENSE`](LICENSE) file or <https://www.gnu.org/licenses/agpl-3.0.html>.

In short: you may use, study, modify and share it, but modified versions — including ones you run as a network service — must also be released under AGPL-3.0 with their source available.

## Credits

- Made by **[Arshia Rahnama](https://arshiahub.ir)** · [GitHub @ArshiaRahnama](https://github.com/ArshiaRahnama)
- [Vazirmatn](https://github.com/rastikerdar/vazirmatn) font by Saber Rastikerdar — SIL Open Font License 1.1
- Interface icons are drawn after the [Lucide](https://lucide.dev) set — ISC License
