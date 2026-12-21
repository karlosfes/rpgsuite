"""Run with tests/host.bundle.js built and the test server on port 8150."""
from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox'])
    page = browser.new_page(**{**p.devices['Pixel 5'], 'viewport': {'width': 360, 'height': 700}, 'device_scale_factor': 1})
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.set_default_timeout(6000)
    page.goto('http://127.0.0.1:8150/tests/host.html')
    page.wait_for_function('test.saved.abc', timeout=20000)
    page.evaluate('document.querySelector("#drawer").hidden=true')
    page.get_by_role('button', name='RPG', exact=True).tap()
    f = page.frames[1]

    def tap(selector):
        f.locator(selector).first.tap()

    def tool(name):
        tap('#suite-open')
        f.locator('#suite-tools').get_by_role('button', name=name, exact=True).tap()

    def viewport(width, height):
        page.set_viewport_size({'width': width, 'height': height})
        page.wait_for_function('''()=>{const r=document.querySelector('iframe').getBoundingClientRect();
            return r.bottom<=innerHeight && r.bottom>=innerHeight-15 && r.right<=innerWidth}''')

    tap('#switch')
    tap('.rpg-engine-toggle')
    tap('#rpg-eng-gm')
    tap('.rpg-game-toggle')
    tap('#rpg-game-enabled')
    tap('.rph-drawer-toggle')
    if not f.locator('#rph-enabled').is_checked():
        tap('#rph-enabled')
    tap('.rpg-map-toggle')
    if not f.locator('#rpg-map-enabled').is_checked():
        tap('#rpg-map-enabled')
    tap('#switch')
    tool('Backpack')
    tap('.rpg-item-add')
    viewport(360, 430)
    f.locator('#ai-name').fill('Silver')
    f.locator('#ai-count').fill('2')
    tap('#ai-ok')
    viewport(320, 640)
    f.locator('.rpg-craft-pick').nth(0).tap()
    f.locator('.rpg-craft-pick').nth(1).tap()
    assert f.locator('.rpg-craft-slot.filled').count() == 2
    viewport(740, 360)
    tap('#rpg-inventory-modal .rpg-modal-close')
    viewport(360, 700)
    tap('#suite-open')
    f.get_by_role('button',name='Map',exact=True).tap()
    tap('#rpg-map-edit-toggle')
    tap('#rpg-map-add-block-btn')
    f.locator('dialog[open] input').fill('Red Canyon')
    f.get_by_role('button', name='OK', exact=True).tap()
    f.get_by_role('button', name='Cancel', exact=True).tap()
    f.get_by_text('Red Canyon',exact=True).first.wait_for()
    tap('#rpg-map-modal .rpg-modal-close')
    tool('Games')
    tap('[data-game="chess"]')
    f.locator('.rpg-chess-board').wait_for()
    assert f.locator('.rpg-chess-square').count()==64
    for width,height in [(320,640),(412,820),(740,360)]:
        viewport(width,height)
        bounds=f.locator('.rpg-chess-board').bounding_box()
        assert bounds['x']>=0 and bounds['x']+bounds['width']<=width,bounds
    tap('.rpg-game-close')
    viewport(360, 700)
    tool('Phone')
    f.locator('#rph-roster.visible').wait_for()
    tap('#label')
    f.locator('#send_textarea').fill('Walk north')
    tap('#send_but')
    page.wait_for_function("test.draft()==='Walk north'")
    f.wait_for_function("document.querySelector('#send_textarea').value===''")
    page.evaluate('stopRPG()')
    assert page.locator('iframe, [data-spindle-mount] button').count()==0
    assert not errors, errors
    print('Mobile checks passed')
