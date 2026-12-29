# Tavern RPG Suite for Lumiverse · 0.2.0

An unofficial, single [Spindle extension](https://github.com/prolix-oc/Lumiverse) for roleplaying in a character chat. **Open RPG beside the composer.** Your character, backpack, scene and notes stay with that chat.

![A Lumiverse reply with Scene and Loot buttons beside the campaign drawer](docs/chat.png)

## Install or upgrade

1. Use Lumiverse 1.3.0 or later. If you have 0.1.x, back up your Lumiverse data and **update the existing extension in place**. For a new install, open Extensions and install from `https://github.com/karlosfes/rpgsuite`. The two compiled entry points are included.
2. Review the permissions and enable **Tavern RPG Suite**. The two new permissions are **Image generation** for scene illustrations and **Media** for dictation and speech. **Characters** reads card details, **Generation** runs model requests, and **Interceptor** adds optional RPG context to the main chat.
3. Reload Lumiverse and open a character chat. Look for **RPG** next to the text box or **Tavern RPG Suite** in the drawer. If the toolbar is customized, the drawer also works on its own. Under recent character replies, **Scene** opens the selected turn and **Loot** asks your model for items.
4. For a quick manual test, tap **Pack → Item**, give the item a name and save. Open **Tools → Atlas → Place** and add a room. **Travel & draft** moves your character and adds a line to the composer. You decide when to send it. **Undo** reverses the last campaign save. It leaves the composer and chat history alone.

<img src="docs/mobile.png" width="300" alt="Campaign home on a 360 pixel wide mobile viewport">

On phones, scroll inside the journal. The bottom tabs stay in reach as the keyboard or screen orientation changes. In landscape the bottom row uses icons. If the journal reports that its worker is unavailable, check the extension is enabled, refresh and tap **Retry**.

## Playing

| Where to tap | What you can do |
| --- | --- |
| Scene | Edit the place, date, time, mood, weather and people. Read a reply, review the proposed scene, then confirm. Add custom fields in Settings. Generate an illustration, a thought or a background exchange. |
| Pack and Market | Add or edit items, carry weighted gear, equip or repair it, buy or sell, and combine two items at the workbench. Manual and generated merchants share the same inventory rules. |
| Quests and Hero | Accept an objective, claim its reward once, track vitals, learn skills, spend mana, roll dice, add timed effects, rest or advance a turn. |
| Atlas and Dungeon | Group rooms by region and district, require a key item, or fight through a turn-based dungeon. Leave before defeat to keep the gold. |
| Cast | Read the active card into an editable role, track bonds and individual traits, and write acting notes. Confirmed scene cards show the people and bonds recorded at that point. |
| Journal | Write, search, pin or recap entries. A dated Event or Reminder appears on Home when its date matches the scene. **Arc** summarizes a chosen range from the latest 30 turns. |
| Phone | Start individual or group threads. Type or dictate a line, request a reply, listen, edit or react. Each thread can have a goal and a list of members. |
| Games | Play chess, blackjack, five-card draw, short whist, battleship, tic-tac-toe, rock paper scissors, Pig or spin the bottle. Ask for an in-character reaction. Matches last while the same chat is open. |
| Settings | Choose a Lumiverse text connection, response language, guidance, recent turn count, trackers and capacity. Hide unused tools, turn off inline controls or change automation and prompt settings per chat. |

### Model calls and privacy

- Manual play works without a text model. Sparkle buttons use your chosen Lumiverse connection and may incur charges. The model needs to return JSON. No API keys belong in the extension. **Automatic scene analysis is off by default.** Turning it on allows new replies to update scenes and cast without manual confirmation.
- Story requests can include card text, recent messages and RPG state. Phone replies use the selected thread's name, members, goal, last 20 messages, language and guidance. The extension excludes phone messages and unpinned diary text from ordinary chat continuity.
- **Include RPG continuity in main chat** starts enabled. After the first save it adds scene facts, selected tool data, active quests and pinned memories to the main prompt. Turn it off to stop both continuity and arc folding. Hidden tools retain their saves.
- Review an Arc summary before saving. Folding substitutes the summary only when Lumiverse includes the complete consecutive range as identified text history. It leaves partial ranges, tool messages and the original stored conversation intact. Uncheck folding on the entry to reopen the range. Pin a summary instead if you want a memory even when the original turns fall outside context.
- Image generation and speech use your configured Lumiverse providers. Microphone access also depends on browser permissions and may require HTTPS on a phone accessing a LAN server.

## What changed from 0.1

The UI and worker were rewritten for Spindle. The extension uses a native drawer, message decorators, composer drafts and per-user storage. There is no SillyTavern runtime, embedded copy of the conversation or separate add-on installer. [SOURCES](SOURCES) records the versions and commits of all 17 [upstream projects](https://github.com/tavern-rpg-suite) used as references. This release implements selected functionality from them.

**Migration is partial.** When opening an old chat, the worker reads its existing `campaign-<chat>.json` if no new journal exists. It converts recognizable inventory, coins, capacity, active event, vitals, worn gear, diary text, rooms and phone messages. It writes to a separate `journal-<chat>.json` on the first save. It never rewrites the legacy file. Old settings, prompts, art, detailed progression and unsupported module data stay in the old save. Large imports and long fields are capped. This imports the previous Lumiverse port's data only. The [0.1.3 source](https://github.com/karlosfes/rpgsuite/tree/bc630921bc42e1704ee0f5f58116867d635402ba) remains available.

**Differences from upstream** include simplified dungeon battles, games with local opponents, list-based maps and on-demand cast dialogue. Live two-way phone calls, proactive phone apps, automatic group turn routing, sprite scenes, a multi-hero dungeon roster, real-world weather feeds and SillyTavern character or lorebook management are outside this release. The interface is in English. Changing the response language affects generated prose.

## Development

Use Node 22 or newer. Commit the generated files in `dist/` with their source changes so GitHub installs need no local build.

```sh
npm ci
npm test
npm run build
```

The unit tests cover state transitions, permissions, migration, delayed responses, prompt folding and private data isolation. For the touch test, install Python Playwright, requests and Chromium. Start a **disposable local Lumiverse** with the extension enabled. Set `LUMIVERSE_TEST_USER` and `LUMIVERSE_TEST_PASSWORD` in your environment and run `python tests/mobile.py`. The test creates a character and chat. It uses localhost port 7860 by default. Set `LUMIVERSE_TEST_API`, `LUMIVERSE_TEST_UI` or `CHROMIUM_PATH` to override the local endpoints or Chromium executable.

Tested against [Lumiverse 1.3.0](https://github.com/prolix-oc/Lumiverse/tree/57367c590015564b4ad4808558ca81c54846b33a) running locally, with desktop Chromium and Pixel 5 touch emulation. The test uses portrait, landscape and reduced viewport heights. Generation checks used a local deterministic provider. Physical Android devices, third-party text models, image generation and microphone or audio playback still need device and provider testing.

Licensed under [AGPL-3.0](LICENSE). See [notices](notices) for bundled libraries.
