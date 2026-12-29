# Tavern RPG Suite for Lumiverse · 0.3.0

An unofficial, single [Spindle extension](https://github.com/prolix-oc/Lumiverse) for roleplaying in a character chat. **Open RPG beside the composer.** Your character, backpack, scene and notes stay with that chat.

![A Lumiverse reply with Scene and Loot buttons beside the campaign drawer](docs/chat.png)

## Install and turn on automation

1. Use Lumiverse 1.3.0 or later. For a new install, go to Extensions and install from `https://github.com/karlosfes/rpgsuite`. To upgrade, **update the existing extension in place**. Back up your data first. Both compiled entry points are included.
2. Review permissions and enable **Tavern RPG Suite**. Auto RPG needs **Generation**, **Chats** and **Chat mutation**. Lumiverse places reading raw chat history behind the Chat mutation permission. The worker reads the selected reply and its context. It never writes, deletes or hides chat messages.
3. Reload Lumiverse, open a character chat and tap **RPG** beside the composer. If the toolbar is customized, use **Tavern RPG Suite** in the drawer. Tap **Settings** to select a text connection or use the active profile.
4. On Home tap **Auto RPG · Off** to switch it on for this chat. **Analyze now** reads the latest character reply. Future replies are processed with the drawer closed. **Recalculate** replaces the last automatic result and uses another model call.

**Upgrading from 0.2.0** keeps your campaign and previous automation toggle. If you had automatic scene analysis on, it now runs the broader turn update. Review **Settings → Automatic updates** to choose which features run and how often. New campaigns start with automation off to avoid unrequested model charges. Manual play remains available.

<p>
<img src="docs/mobile.png" width="30%" alt="Paper field journal with Auto RPG enabled">
<img src="docs/status.png" width="30%" alt="Inline character status, player vitals, loot and quest letter">
<img src="docs/quest.png" width="30%" alt="A new quest letter with accept and decline actions">
</p>

## What happens after a reply

One background text request asks the model for the enabled updates together. The worker checks the selected text again before saving. Outputs depend on the model and the events described in the conversation.

| Feature | Automatic behavior | Player choice |
| --- | --- | --- |
| Scene Card and Living Scene | Date, time, weather, people, location, mood, custom fields, character thoughts and background lines | Expand **Scene Card** above a message or open **Scene** to edit. |
| Status and bonds | Track changing character meters, clothing, whereabouts and relationships. Each recorded reply keeps its own snapshot. | Switch between **Status**, **Relationship** and **Character** below a reply. Edit profiles in **Cast**. |
| Vitals and combat | Apply player-only injury and recovery, armor, mana, fatigue, XP, timed effects, enemies and gear wear. Satiety drops 5 every 3 tracked replies by default. | Adjust drain and starvation rates in Settings. Review damage in the turn log and use **Hero** to correct it. |
| Inventory | Ask for three starting items on the first tracked turn if the pack is empty. Pack explicitly received items and record positive gold gains. Loose items and items too heavy to pack remain available on the reply. | Tap **Take** or use **Loot** to choose items. A successful search is cached on that reply. |
| Events and quests | A quest letter is requested after 10–30 tracked replies by default. An explicit offer in the story can arrive sooner. Outstanding quests pause the timer. The model can flag objectives as ready. | Accept or decline the letter. Resolve success or failure yourself. Completing pays the listed gold, 20 XP and any item once. |
| Atlas, shops and diary | Record newly encountered places and merchants. Request a diary entry every 6 tracked replies by default. | Edit discovered rooms or notes. Set your own intervals. |
| Phone | Optional incoming texts for existing contacts are off by default. Enabling them shares contact names with the story model on eligible turns. | Open **Phone** to read or reply. Private messages are excluded from story analysis. |

The worker serializes updates per user and chat. Duplicate events for the same reply do not compound damage or rewards. Editing or swiping the latest tracked reply recomputes it from its checkpoint. Deleting that reply restores the pre-turn values. This is a **one-turn checkpoint**. Earlier history is not replayed. Manual changes to the same data can block a rewind to prevent losing edits. Undo that change first if available, or keep the campaign as it stands and continue. **Undo** reverses the last campaign save and leaves the composer and original messages alone.

A missing permission, a provider error or an unusable result can stop an update. Check the message in the journal, fix permissions or the connection, then retry. The extension does not backfill an entire existing chat. The newest 100 messages are available to the inline controls. Up to 50 recent scene records are kept, with older records trimmed if the campaign reaches its storage limit.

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

- Manual play works without a text model. Sparkle buttons use your chosen Lumiverse connection and may incur charges. The model needs to return JSON. No API keys belong in the extension. Auto RPG can run in the background even if you switch away from the chat. Disable it for that chat to pause future processing.
- Story requests can include card text, recent messages and RPG state. Phone replies use the selected thread's name, members, goal, last 20 messages, language and guidance. The extension excludes phone messages and unpinned diary text from ordinary chat continuity.
- **Include RPG continuity in main chat** starts enabled. After the first save it adds scene facts, selected tool data, active quests and pinned memories to the main prompt. Turn it off to stop both continuity and arc folding. Hidden tools retain their saves.
- Review an Arc summary before saving. Folding substitutes the summary only when Lumiverse includes the complete consecutive range as identified text history. It leaves partial ranges, tool messages and the original stored conversation intact. Uncheck folding on the entry to reopen the range. Pin a summary instead if you want a memory even when the original turns fall outside context.
- The **Characters** permission supplies card details. **Interceptor** allows continuity and arc folding. **Image generation** and **Media** support illustrations and speech through your configured Lumiverse providers. Microphone access also depends on browser permissions and may require HTTPS on a phone accessing a LAN server.

## What changed from 0.1

The UI and worker were rewritten for Spindle. The extension uses a native drawer, message decorators, composer drafts and per-user storage. There is no SillyTavern runtime, embedded copy of the conversation or separate add-on installer. [SOURCES](SOURCES) records the versions and commits of all 17 [upstream projects](https://github.com/tavern-rpg-suite) used as references. This release implements selected functionality from them.

**Migration is partial.** When opening an old chat, the worker reads its existing `campaign-<chat>.json` if no new journal exists. It converts recognizable inventory, coins, capacity, active event, vitals, worn gear, diary text, rooms and phone messages. It writes to a separate `journal-<chat>.json` on the first save. It never rewrites the legacy file. Old settings, prompts, art, detailed progression and unsupported module data stay in the old save. Large imports and long fields are capped. This imports the previous Lumiverse port's data only. The [0.1.3 source](https://github.com/karlosfes/rpgsuite/tree/bc630921bc42e1704ee0f5f58116867d635402ba) remains available.

**Differences from upstream** include simplified dungeon battles, games with local opponents, list-based maps and simplified dialogue routing. Live two-way phone calls, the full phone app suite, automatic group turn routing, sprite scenes, a multi-hero dungeon roster, real-world weather feeds and SillyTavern character or lorebook management are outside this release. The interface is in English. Changing the response language affects generated prose.

## Development

Use Node 22 or newer. Commit the generated files in `dist/` with their source changes so GitHub installs need no local build.

```sh
npm ci
npm test
npm run build
```

The unit tests cover state transitions, permissions, migration, delayed responses, prompt folding and private data isolation. For the touch test, install Python Playwright, requests and Chromium. Start a **disposable local Lumiverse** with the extension enabled. Set `LUMIVERSE_TEST_USER` and `LUMIVERSE_TEST_PASSWORD` in your environment and run `python tests/mobile.py`. The test creates a character and chat. It uses localhost port 7860 by default. Set `LUMIVERSE_TEST_API`, `LUMIVERSE_TEST_UI` or `CHROMIUM_PATH` to override the local endpoints or Chromium executable.

Tested against [Lumiverse 1.3.0](https://github.com/prolix-oc/Lumiverse/tree/57367c590015564b4ad4808558ca81c54846b33a) running locally, with desktop Chromium and Pixel 5 touch emulation. The test uses portrait, landscape and reduced viewport heights. Generation checks used a local deterministic provider. Physical Android devices, third-party text models, image generation and microphone or audio playback still need device and provider testing.

Licensed under [AGPL-3.0](LICENSE). The journal uses the upstream RPG Engine’s bundled Alegreya, Caveat and Special Elite Latin font files from Fontsource 5.3.0. See [notices](notices) for the font and library licenses.
