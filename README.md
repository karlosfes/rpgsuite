# Tavern RPG Suite for Lumiverse · 0.1.2 alpha

This unofficial Spindle extension bundles the 17 code repositories listed in SOURCES. It targets Lumiverse 1.3.0 at commit 97860421bd2a5f35ea33d20534788e44bde9eb59. The separate CHAOS SOUL prompt preset is excluded.

## Install from GitHub

In Lumiverse Extensions, install from `https://github.com/karlosfes/rpgsuite`. Grant the permissions below and enable Tavern RPG Suite. The prebuilt sandbox is included.

## Open the suite

1. Under **Extensions**, check that **Tavern RPG Suite** is enabled and that Characters, Generation and Interceptor are granted. If you installed an earlier build, update to 0.1.2 or later and reload Lumiverse.
2. Open a character chat. Above the message box, choose **Backpack** for inventory, **Quests** for events, **Settings** to enable add-ons, or **RPG** for the mirrored conversation. The compass inside the drawer opens the full suite menu.
3. If the shortcuts are missing, press Ctrl+K (Cmd+K on Mac) and search for **Tavern RPG Suite**. If neither entry appears, check the version, enabled toggle and extension logs. If startup fails in the drawer, resolve the displayed error and select **Retry loading RPG**.

## Local installation

1. Extract the folder tavern_rpg_suite into the Lumiverse server's data directory under extensions. Confirm the path is DATA_DIR/extensions/tavern_rpg_suite/spindle.json.
2. As the server owner, open Extensions in Lumiverse and choose Import Local. Grant characters, generation and interceptor access and enable Tavern RPG Suite. The upstream SillyTavern repositories cannot be used as Spindle installation URLs.
3. Select a text connection and open a character chat. Open the RPG drawer via Ctrl+K and search for Tavern RPG Suite. Click the compass seal and Backpack. Use Settings / Chat to enable individual modules. Start with one add-on and check its response before enabling more.
4. Actions in the RPG draft go to the Lumiverse composer via Add to draft. Review and send there. Wait for Saved before switching chats. Use one tab per campaign.

## What runs here

The original JS modules, locales and CSS share one Spindle sandbox with jQuery, jQuery UI, chess.js and Font Awesome. A browser adapter mirrors up to 200 recent messages and the active character. An event bridge translates incoming messages, edits, swipes and deletions. User storage holds a separate campaign per chat including settings, RPG message extras and prompt notes. The interceptor inserts those notes into subsequent normal generations. In-chat depth is approximate.

The port enables the main inventory by default. The suite includes inventory, crafting, quests, equipment, vendors, vitals, maps, dungeons, mini-games, diary, scene cards, living scenes, phone, stats and bonds, thoughts, character lens, Doors, Hub and Menu. Inclusion means the module loads. Individual game flows still need live validation.

## Limits and privacy

- Text completion calls use the active Lumiverse connection. Original model selectors and endpoint fields have no routing effect. Some modules require a nonempty key and model. Use the word Lumiverse in those fields. Never enter real API keys here. Module settings are saved as ordinary JSON. AI actions can send character information and recent chat to your configured provider and incur charges.
- Inline controls and cards appear in the drawer's mirrored conversation. Original SillyTavern chat rewrites, swipe creation, group navigation, slash commands, persona management, character and lorebook writes, Hub installation and upstream update actions are unavailable. The player is labeled You. There is no existing SillyTavern save importer.
- The sandbox blocks remote media, direct API access and persistent IndexedDB. Image generation, background assets, sprite workflows, embeddings, file downloads and independent secondary model routing are incomplete or unavailable. Some original controls remain visible. Large original panels may clip in narrow drawers. Message-index features can lose alignment when older messages leave the 200-message window.
- Test on a spare chat. No live Lumiverse server, provider, or full campaign was used for validation.

## Development

Run npm ci, npm run build and npm test with Node 22 or newer. The compiled sandbox is dist/assets/suite.txt. The two Spindle entry modules run directly from src. SOURCES records upstream commits under github.com/tavern-rpg-suite. The Dungeons token reset in vendor/RPG-Dungeons/settings.js was changed to mutate the imported counter object. The Suite Menu uses its original HTTP-compatible fallback for local tag IDs. All other integration changes are in the port files. See LICENSE and vendor licenses for AGPL terms and notices for dependencies.

The Node tests use mock Spindle services. The Chromium test uses the actual Lumiverse sandbox helper with mocked surrounding host APIs. Clone the referenced Lumiverse revision beside this directory as Lumiverse. With Python Playwright and Chromium installed, run the following from the extension root.

```sh
npx esbuild tests/host.js --bundle --alias:@/lib/uuid=./tests/stub.js --alias:@/lib/message-content-layout=./tests/stub.js --outfile=tests/host.bundle.js
python -m http.server 8150 --bind 127.0.0.1
# In another terminal
python tests/verify.py
```

The browser check covers all four composer shortcuts, initialization, draft insertion, a simulated text response, a new message, opening and closing inventory, a campaign switch and iframe cleanup.
