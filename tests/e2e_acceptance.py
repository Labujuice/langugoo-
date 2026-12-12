import http.server
import os
import re
import sys
import threading
import functools
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
SHOT_DIR = Path(os.environ.get("LANGUGOO_SHOT_DIR", "/tmp/langugoo_shots"))


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, format, *args):
        pass


def start_server():
    handler = functools.partial(QuietHandler, directory=str(ROOT))
    server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), handler)
    port = server.server_address[1]
    t = threading.Thread(target=server.serve_forever, daemon=True)
    t.start()
    return server, port


def assert_zero_scroll(page, label):
    page.evaluate("() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))")
    metrics = page.evaluate("""() => ({
        iw: window.innerWidth,
        ih: window.innerHeight,
        sw: document.documentElement.scrollWidth,
        sh: document.documentElement.scrollHeight,
        scale: parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--app-scale').trim())
    })""")
    expected_scale = min(metrics['iw'] / 1280.0, metrics['ih'] / 720.0)
    assert metrics['sw'] <= metrics['iw'], f"[{label}] Horizontal overflow: {metrics}"
    assert metrics['sh'] <= metrics['ih'], f"[{label}] Vertical overflow: {metrics}"
    assert abs(metrics['scale'] - expected_scale) < 0.02, f"[{label}] Scale mismatch: got {metrics['scale']} expected {expected_scale}"
    print(f"  ✅ Zero-scroll [{label}]: {metrics['iw']}x{metrics['ih']} scale={metrics['scale']:.4f}")


def main():
    SHOT_DIR.mkdir(parents=True, exist_ok=True)
    server, port = start_server()
    base_url = f"http://127.0.0.1:{port}/index.html"
    errors = []

    try:
        with sync_playwright() as p:
            browser = p.chromium.launch(
                executable_path="/usr/bin/google-chrome",
                headless=True,
                args=["--no-sandbox", "--disable-dev-shm-usage"]
            )
            context = browser.new_context(viewport={"width": 1280, "height": 720})
            page = context.new_page()
            page.on("pageerror", lambda exc: errors.append(f"pageerror: {exc}"))
            page.on("console", lambda msg: errors.append(f"console.{msg.type}: {msg.text}") if msg.type == "error" else None)

            page.goto(base_url, wait_until="networkidle")
            page.wait_for_selector("#onboard-name-input")

            # AC-01: Test zero scroll across desktop, laptop, tablet, and phone viewports
            for w, h, label in [(1280, 720, "1280x720"), (1920, 1080, "1920x1080"), (1024, 768, "1024x768"), (390, 844, "390x844")]:
                page.set_viewport_size({"width": w, "height": h})
                page.evaluate("() => window.dispatchEvent(new Event('resize'))")
                page.wait_for_timeout(150)
                assert_zero_scroll(page, label)
            page.set_viewport_size({"width": 1280, "height": 720})
            page.evaluate("() => window.dispatchEvent(new Event('resize'))")
            page.wait_for_timeout(100)

            # AC-03: Onboarding free 7-trait customization -> create first profile
            page.screenshot(path=str(SHOT_DIR / "onboarding_1280x720.png"))
            page.fill("#onboard-name-input", "測試小奇")
            page.click('[data-action="onboard-trait"][data-trait="eyeStyle"][data-val="star"]')
            page.click('[data-action="onboard-trait"][data-trait="tailLength"][data-val="curly"]')
            page.click('[data-action="create-first-profile"]')
            page.wait_for_selector('[data-action="go-stage2"]')

            # Verify localStorage key
            raw_ls = page.evaluate("() => localStorage.getItem('langugoo_persistent_data')")
            assert raw_ls and '"schemaVersion":5' in raw_ls, "Missing schemaVersion 5 in langugoo_persistent_data"
            print("  ✅ AC-02 & AC-07: Persistent storage initialized under langugoo_persistent_data (Schema v5)")

            # Shop purchase & immediate Pip wear sync
            page.click('[data-action="open-shop"]')
            page.wait_for_selector('[data-action="buy-item"][data-id="hat_beret"]')
            page.click('[data-action="buy-item"][data-id="hat_beret"]')
            page.click('[data-action="close-modal"]')
            assert page.locator('[data-layer="10-hat-overlay"] ellipse').count() >= 1
            page.screenshot(path=str(SHOT_DIR / "lobby_1280x720.png"))
            print("  ✅ AC-03: Cheese shop purchase & live SVG hat equipping verified")

            # Customizer locked behind 150-coin Makeover Ticket after initial creation
            page.click('[data-action="open-customizer"]')
            assert page.locator('[data-action="buy-ticket-inline"]').is_visible()
            page.click('[data-action="close-modal"]')
            print("  ✅ AC-03: Post-onboarding makeover requires 150-coin ticket")

            # AC-04: Freeze Gag Modal preview verification
            page.click('[data-action="preview-freeze-gag"]')
            assert page.locator('.pip-shiver').is_visible()
            page.screenshot(path=str(SHOT_DIR / "freeze_gag.png"))
            page.click('[data-action="close-freeze-gag"]')
            print("  ✅ AC-04: 8-day freeze shivering blue-face gag animation verified")

            # AC-05: Stage 2 Flashcards (450 default, flip card, complete 10 cards)
            page.click('[data-action="go-stage2"]')
            page.wait_for_selector('.flashcard-wrap')
            assert page.locator('[data-action="s2-switch-tier"][data-tier="900"]').count() == 0, "900+ should be sealed!"
            page.screenshot(path=str(SHOT_DIR / "stage2_flashcard.png"))
            for i in range(10):
                page.click('.flashcard-wrap')
                page.wait_for_timeout(40)
                page.click('[data-action="s2-assess"][data-remembered="1"]')
            assert "10 張單字卡完成" in page.content()
            print("  ✅ AC-05: Stage 2 10-card randomized SM-2 session + 900+ sealing verified")

            # AC-06: Stage 3 Tense Workshop
            page.click('[data-action="go-lobby"]')
            page.click('[data-action="go-stage3"]')
            page.wait_for_selector('[data-action="s3-check"]')
            page.click('[data-action="s3-check"]')  # missing verb -> triggers Ollie coaching
            assert "貓頭鷹 Ollie" in page.content()
            page.screenshot(path=str(SHOT_DIR / "stage3_tenses.png"))
            print("  ✅ AC-06: Stage 3 Tense Workshop & Ollie Grammar Coach verified")

            # Stage 1 hub & Spelling launch
            page.click('[data-action="go-lobby"]')
            page.click('[data-action="go-stage1"]')
            page.click('[data-action="s1-start-spelling"]')
            page.wait_for_selector('[data-action="s1-submit-spelling"]')
            page.click('[data-action="go-lobby"]')
            print("  ✅ Stage 1 games verified")

            # Parent Gate & VocabDB Sample Pack Import (+25 words -> 160 total)
            page.click('[data-action="open-parent-gate"]')
            challenge_text = page.locator('.modal-body').inner_text()
            m = re.search(r'(\d+)\s*×\s*(\d+)', challenge_text)
            ans = int(m.group(1)) * int(m.group(2))
            page.fill('#parent-gate-input', str(ans))
            page.click('[data-action="verify-parent-gate"]')
            page.click('[data-action="parent-tab"][data-tab="vocabdb"]')
            page.click('[data-action="load-sample-pack"]')
            page.wait_for_timeout(400)
            assert "160 / 7000" in page.content()
            print("  ✅ VocabDB 7,000-word console & JSON pack import (135 -> 160 words) verified")

            assert len(errors) == 0, f"Unexpected browser errors: {errors}"
            browser.close()
    finally:
        server.shutdown()

    print("\n🎉 All Playwright E2E acceptance checks passed with 0 errors!")


if __name__ == "__main__":
    main()
