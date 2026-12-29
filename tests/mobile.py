"""Run with a disposable local Lumiverse account and extension already enabled.

Creates one character and one chat. No text or image generation calls.
"""
import os
import secrets
from urllib.parse import urlsplit

import requests
from playwright.sync_api import sync_playwright


def local_url(key, default):
    value = os.environ.get(key, default).rstrip("/")
    if urlsplit(value).hostname not in ("localhost", "127.0.0.1", "::1"):
        raise ValueError("Use a local test server.")
    return value


api = local_url("LUMIVERSE_TEST_API", "http://127.0.0.1:7860")
ui = local_url("LUMIVERSE_TEST_UI", api)
session = requests.Session()
session.headers["Origin"] = api


def post(path, **payload):
    response = session.post(api + path, json=payload, timeout=30)
    response.raise_for_status()
    return response.json()


post("/api/auth/sign-in/username", username=os.environ["LUMIVERSE_TEST_USER"],
     password=os.environ["LUMIVERSE_TEST_PASSWORD"])
name = "Scout " + secrets.token_hex(3)
character = post("/api/v1/characters", name=name, description="A courier",
                 first_mes="We arrive at the gates at dawn.")
post("/api/v1/chats", character_id=character["id"], name="Test campaign")

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH"))
    page = browser.new_page(**{**p.devices["Pixel 5"], "device_scale_factor": 1,
                               "viewport": {"width": 360, "height": 740}})
    page.set_default_timeout(60000)
    page.context.add_cookies([dict(name=c.name, value=c.value, url=ui)
                              for c in session.cookies])
    book = page.locator(".book")

    def open_campaign():
        page.goto(ui, wait_until="domcontentloaded", timeout=90000)
        page.get_by_text(name, exact=True).filter(visible=True).first.tap()
        page.locator(".inline").get_by_text("Scene", exact=True).first.wait_for()
        launcher = page.get_by_title("Open Tavern RPG", exact=True).first
        launcher.wait_for()
        assert launcher.evaluate(
            "(b) => b.offsetWidth <= b.parentElement.clientWidth + 1 && b.scrollWidth <= b.clientWidth + 1"
        ), "Composer launcher overflows"
        launcher.tap()
        book.get_by_text("Field journal", exact=True).wait_for()

    def tap(text):
        print("Tap", text, flush=True)
        book.get_by_role("button", name=text, exact=True).last.tap()

    def tile(text):
        book.locator(".tile").filter(has_text=text).first.tap()

    def check_layout():
        assert book.locator("main").evaluate(
            "(e) => e.clientHeight > 65 && e.scrollWidth <= e.clientWidth + 1"
        ), "Drawer has clipped content"

    open_campaign()
    check_layout()
    tap("Pack")
    tap("Item")
    book.locator("[name=name]").fill("Brass key")
    page.set_viewport_size({"width": 360, "height": 410})
    page.wait_for_timeout(400)
    check_layout()
    tap("Save")
    book.get_by_text("Brass key", exact=True).first.wait_for()
    page.set_viewport_size({"width": 360, "height": 740})
    tap("Tools")
    tile("Market")
    tap("Buy · 3")
    book.get_by_text("Bought Rye bread", exact=True).wait_for()
    tap("Pack")
    tap("Craft")
    book.locator("[name=name]").fill("Polished key")
    tap("Craft")
    book.get_by_text("Polished key", exact=True).first.wait_for()
    tap("Undo")
    book.get_by_text("Rye bread", exact=True).first.wait_for()
    tap("Home")
    tap("Auto RPG · Off")
    book.get_by_role("button", name="Auto RPG · On", exact=True).wait_for()
    tap("Settings")
    book.locator(".rules summary").tap()
    book.locator("input[name=eventMin]").fill("2")
    book.locator("input[name=eventMax]").fill("3")
    tap("Save")
    book.get_by_role("button", name="Auto RPG · On", exact=True).wait_for()
    page.set_viewport_size({"width": 740, "height": 360})
    page.wait_for_timeout(400)
    check_layout()
    tile("Games")
    tap("Chess")
    tap("e2")
    tap("e4")
    book.get_by_text("Black played", exact=False).first.wait_for()
    check_layout()
    page.set_viewport_size({"width": 320, "height": 680})
    tap("Tools")
    tile("Atlas")
    tap("Place")
    book.locator("[name=name]").fill("North Gate")
    tap("Save")
    tap("Travel & draft")
    book.get_by_text("Added to your draft", exact=True).wait_for()
    tap("Home")
    book.locator(".cover").get_by_text("North Gate", exact=True).wait_for()
    check_layout()
    open_campaign()
    tap("Settings")
    book.locator(".rules summary").tap()
    assert book.locator("input[name=eventMin]").input_value() == "2"
    tap("Cancel")
    tap("Auto RPG · On")
    book.get_by_role("button", name="Auto RPG · Off", exact=True).wait_for()
    book.locator(".cover").get_by_text("North Gate", exact=True).wait_for()
    tap("Pack")
    book.get_by_text("Brass key", exact=True).first.wait_for()
    check_layout()
    print("Mobile campaign check passed")
    browser.close()
