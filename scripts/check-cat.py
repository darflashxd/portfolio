"""Run: python scripts/check-cat.py http://localhost:3000 (requires Playwright)."""
import sys
from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch()
    for width in (390, 768, 1440):
        page = browser.new_page(viewport={"width": width, "height": 1000})
        page.goto(sys.argv[1] if len(sys.argv) > 1 else "http://localhost:3000", wait_until="networkidle")
        stage = page.locator(".cat-stage")
        stage.scroll_into_view_if_needed()
        assert page.locator(".cat-traveler").count() == 2
        assert stage.locator("button").count() == 0
        animations = stage.evaluate("e => Object.fromEntries(e.getAnimations({subtree:true}).map(a => [a.animationName, a.effect.getComputedTiming().endTime]))")
        assert {"cat-pounce", "cat-listen", "cat-stretch", "cat-wash", "cat-nuzzle"} <= animations.keys(), animations
        assert max(animations.values()) <= 5000, animations
        stage.evaluate("e => Promise.all(e.getAnimations({subtree:true}).map(a => a.finished))")
        assert stage.locator('.cat-perch').first.evaluate('e => getComputedStyle(e).opacity') == '1'
        page.emulate_media(reduced_motion="reduce")
        assert page.locator(".cat-traveler").first.evaluate('(e)=>getComputedStyle(e).animationName') == "none"
        assert not page.evaluate("document.documentElement.scrollWidth > innerWidth")
        print(f"PASS {width}px: automatic walks, settled poses, no controls, reduced motion, no overflow")
        page.close()
    browser.close()
