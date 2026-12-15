# Chat Filter

A Minecraft Bedrock chat management add-on: it blocks disallowed words, warns the player who writes them, mutes them when it repeats, and gives each moderator only the permissions the owner chooses.

إضافة إدارة دردشة لماين كرافت بيدروك: تحجب الكلمات غير المناسبة، وتنبّه من يكتبها، ثم تكتمه عند تكرارها، وتمنح كل مشرف الصلاحيات التي يحددها المالك.

## Install

1. Download `ChatFilter_Panel_<version>.mcaddon` from the Releases page.
2. Open it; Minecraft imports both packs.
3. Enable **Chat Filter BP** and **Chat Filter RP** on your world.
4. Turn on **Cheats** for that world.

## Quick start

1. Cheats ON: World Settings > Cheats.
2. Get the panel: `/give @s cf:panel` (or Creative > Items > Chat Filter).
3. Make yourself owner: `/tag @s add owner`
4. Hold the panel and tap the screen (right-click on PC).
5. Settings > Filter > ON.
6. Add blocked words: Words > + Add word.
7. Add a moderator: Admin List > + Add moderator > name > Edit permissions.

In chat: `!cf` lists the commands, `!cf panel` opens the panel, `!cf add <word>`, `!cf status`.

## Features

- Words list with partial matching, search, bulk add and bulk remove.
- Warnings, automatic mute and a mute list with durations.
- White list, moderator list with per-permission control, player data.
- Select mode on five lists, with a count-and-names confirmation before any bulk removal.
- Full log of administrative actions and of blocked messages.
- Arabic and English, with per-player settings and colour themes.

## Build

```
bash build.sh
```

This writes `ChatFilter_Panel_<version>.mcaddon` to `/tmp/cf/out/`.

## License

MIT. See [LICENSE](LICENSE).
