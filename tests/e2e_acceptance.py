import functools
import http.server
import json
import os
import re
import threading
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
SHOT_DIR = Path(os.environ.get("LANGUGOO_SHOT_DIR", "/tmp/langugoo_shots"))

ENGLISH_NUMBERS_0_20 = {
    "zero", "one", "two", "three", "four",
    "five", "six", "seven", "eight", "nine",
    "ten", "eleven", "twelve", "thirteen", "fourteen",
    "fifteen", "sixteen", "seventeen", "eighteen", "nineteen", "twenty",
}

POS_TAG_RE = re.compile(r"\((noun|verb|adj|adv|pron|prep|modal|det|conj)\)", re.IGNORECASE)


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, format, *args):
        pass


def start_server():
    handler = functools.partial(QuietHandler, directory=str(ROOT))
    server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler)
    port = server.server_address[1]
    t = threading.Thread(target=server.serve_forever, daemon=True)
    t.start()
    return server, port


def assert_all_buttons_accessible(page, label):
    bad = page.evaluate("""() => {
        const btns = Array.from(document.querySelectorAll('#app-stage button'));
        const invalid = [];
        for (const b of btns) {
            const aria = (b.getAttribute('aria-label') || '').trim();
            const txt = (b.innerText || b.textContent || '').replace(/\\s+/g, ' ').trim();
            if (!aria || (!aria && !txt)) {
                invalid.push({
                    action: b.getAttribute('data-action') || '',
                    aria,
                    txt: txt.slice(0, 40),
                    cls: b.className
                });
            }
        }
        return { total: btns.length, invalid };
    }""")
    assert len(bad["invalid"]) == 0, f"[BUG-05:{label}] Buttons missing aria-label/accessible text: {bad['invalid']}"


def assert_zero_scroll_desktop(page, label):
    page.evaluate("() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))")
    metrics = page.evaluate("""() => {
        const stage = document.getElementById('app-stage');
        return {
            iw: window.innerWidth,
            ih: window.innerHeight,
            sw: document.documentElement.scrollWidth,
            sh: document.documentElement.scrollHeight,
            mobilePortrait: stage ? stage.classList.contains('mobile-portrait') : false,
            scale: parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--app-scale').trim())
        };
    }""")
    expected_scale = min(metrics["iw"] / 1280.0, metrics["ih"] / 720.0)
    assert not metrics["mobilePortrait"], f"[{label}] Should NOT have .mobile-portrait on desktop/tablet"
    assert metrics["sw"] <= metrics["iw"], f"[{label}] Horizontal overflow: {metrics}"
    assert metrics["sh"] <= metrics["ih"], f"[{label}] Vertical overflow: {metrics}"
    assert abs(metrics["scale"] - expected_scale) < 0.02, f"[{label}] Scale mismatch: got {metrics['scale']} expected {expected_scale}"
    print(f"  ✅ Zero-scroll [{label}]: {metrics['iw']}x{metrics['ih']} scale={metrics['scale']:.4f}")


def assert_mobile_portrait(page, label, zero_scroll_main=False):
    page.evaluate("() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))")
    metrics = page.evaluate("""() => {
        const stage = document.getElementById('app-stage');
        const main = document.querySelector('.stage-main');
        const topBar = document.querySelector('.top-bar');
        const nodes = Array.from(document.querySelectorAll('#app-stage button.btn, #app-stage .hud-pill, #app-stage .block-chip, #app-stage p, #app-stage label, #app-stage input, #app-stage .speech-bubble, #app-stage .muted, #app-stage .quest-chip'));
        const fontSizes = nodes
            .filter(el => el.offsetParent !== null)
            .map(el => ({ tag: el.tagName, cls: el.className, fs: parseFloat(getComputedStyle(el).fontSize) }));
        const minFont = fontSizes.length ? Math.min(...fontSizes.map(x => x.fs)) : 16;
        const smallOnes = fontSizes.filter(x => x.fs < 14);
        return {
            iw: window.innerWidth,
            ih: window.innerHeight,
            docSw: document.documentElement.scrollWidth,
            bodySw: document.body.scrollWidth,
            mainSw: main ? main.scrollWidth : 0,
            mainCw: main ? main.clientWidth : 0,
            mainSh: main ? main.scrollHeight : 0,
            mainCh: main ? main.clientHeight : 0,
            topBarSw: topBar ? topBar.scrollWidth : 0,
            topBarCw: topBar ? topBar.clientWidth : 0,
            mobilePortrait: stage ? stage.classList.contains('mobile-portrait') : false,
            scale: parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--app-scale').trim()),
            minFont,
            smallOnes
        };
    }""")
    assert metrics["mobilePortrait"], f"[{label}] .mobile-portrait class must be active"
    assert abs(metrics["scale"] - 1.0) < 0.01, f"[{label}] --app-scale must be 1 in mobile portrait, got {metrics['scale']}"
    assert metrics["docSw"] <= metrics["iw"], f"[{label}] Document horizontal overflow: {metrics['docSw']} > {metrics['iw']}"
    assert metrics["bodySw"] <= metrics["iw"], f"[{label}] Body horizontal overflow: {metrics['bodySw']} > {metrics['iw']}"
    assert metrics["mainSw"] <= metrics["mainCw"] + 1, f"[{label}] .stage-main horizontal overflow: {metrics['mainSw']} > {metrics['mainCw']}"
    assert metrics["topBarSw"] <= metrics["topBarCw"] + 1, f"[{label}] .top-bar horizontal overflow: {metrics['topBarSw']} > {metrics['topBarCw']}"
    if zero_scroll_main:
        assert metrics["mainSh"] <= metrics["mainCh"] + 2, f"[{label}] .stage-main vertical overflow: {metrics['mainSh']} > {metrics['mainCh']}"
    assert metrics["minFont"] >= 14.0, f"[{label}] Unreadable font < 14px found: {metrics['smallOnes']}"
    print(f"  ✅ Mobile Portrait [{label}]: .mobile-portrait=True, topBar={metrics['topBarSw']}<={metrics['topBarCw']}, mainY={metrics['mainSh']}/{metrics['mainCh']}, minFont={metrics['minFont']}px")


def complete_recall_and_assess(page, remembered=True, test_shadowing_toast=False):
    correct_idx = page.evaluate("""() => {
        const s2 = window.LangugooAppInstance.stage2;
        return s2.recallState.choices.findIndex(c => c.isCorrect);
    }""")
    assert correct_idx >= 0, "Could not find correct choice in recallState"
    page.click(f'[data-action="s2-recall-answer"][data-idx="{correct_idx}"]')
    page.wait_for_selector(".flashcard-inner.is-flipped")
    if test_shadowing_toast:
        page.click('[data-action="s2-rec-toggle"]')
        page.wait_for_function("() => /錄音|麥克風|朗讀/.test(document.querySelector('.toast-banner')?.textContent || '')")
        toast_txt = page.locator(".toast-banner").inner_text()
        assert any(k in toast_txt for k in ("錄音", "麥克風", "朗讀")), f"Unexpected speaking fallback toast: {toast_txt}"
    rem_val = "1" if remembered else "0"
    page.click(f'[data-action="s2-assess"][data-remembered="{rem_val}"]')


def solve_current_stage3_question(page):
    plan = page.evaluate("""() => {
        const s3 = window.LangugooAppInstance.stage3;
        const q = s3.currentQuestion;
        const subj = q.targetSubject;
        const f = q.verb.forms;
        let aux = '(無助動詞)';
        let vf = f.base;
        if (q.tenseId === 'present_simple') {
            aux = '(無助動詞)';
            vf = subj.isThirdSingular ? f.thirdPerson : f.base;
        } else if (q.tenseId === 'present_continuous') {
            aux = subj.be || (subj.text === 'I' ? 'am' : (['You', 'We', 'They'].includes(subj.text) ? 'are' : 'is'));
            vf = f.presentParticiple;
        } else if (q.tenseId === 'past_simple') {
            aux = '(無助動詞)';
            vf = f.past;
        } else if (q.tenseId === 'past_continuous') {
            aux = subj.wasWere || (['You', 'We', 'They'].includes(subj.text) ? 'were' : 'was');
            vf = f.presentParticiple;
        } else if (q.tenseId === 'past_perfect') {
            aux = 'had';
            vf = f.pastParticiple;
        } else if (q.tenseId === 'future_simple') {
            aux = 'will';
            vf = f.base;
        }
        const validObj = q.objectOptions.find(o => q.validObjects.includes(o));
        return { aux, vf, validObj };
    }""")
    page.locator(f'[data-action="s3-pick-aux"][data-aux="{plan["aux"]}"]').click()
    page.locator(f'[data-action="s3-pick-verb"][data-vf="{plan["vf"]}"]').click()
    page.locator(f'[data-action="s3-pick-obj"][data-obj="{plan["validObj"]}"]').click()
    page.click('[data-action="s3-check"]')
    solved = page.evaluate("() => window.LangugooAppInstance.stage3.questionSolved")
    assert solved, "Stage 3 question failed to solve with computed grammatical blocks"


def solve_parent_gate_in_page(page):
    page.click('[data-action="open-parent-gate"]')
    page.wait_for_selector("#parent-gate-input")
    challenge_text = page.locator(".modal-body").inner_text()
    m = re.search(r"(\d+)\s*×\s*(\d+)", challenge_text)
    assert m, f"Parent gate challenge not found in: {challenge_text}"
    ans = int(m.group(1)) * int(m.group(2))
    page.fill("#parent-gate-input", str(ans))
    page.click('[data-action="verify-parent-gate"]')
    page.wait_for_selector('[data-action="parent-tab"]')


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
                args=["--no-sandbox", "--disable-dev-shm-usage"],
            )
            context = browser.new_context(viewport={"width": 1280, "height": 720})
            page = context.new_page()
            page.on("pageerror", lambda exc: errors.append(f"pageerror: {exc}"))
            page.on("console", lambda msg: errors.append(f"console.{msg.type}: {msg.text}") if msg.type == "error" else None)

            page.goto(base_url, wait_until="networkidle")
            page.wait_for_selector("#onboard-name-input")
            # Wait for 11 shards + 5 builtin packs = 1025 / 7000
            page.wait_for_function("() => document.querySelector('.stage-footer')?.textContent.includes('1025 / 7000')")

            # 1. Onboarding: v0.9.1 badge, age mode toggle (junior/senior), BUG-05, zero-scroll + mobile 390x844
            header_text = page.locator(".top-bar").inner_text()
            assert "v0.9.1" in header_text, f"Expected v0.9.1 badge in Onboarding header, got: {header_text}"
            assert_all_buttons_accessible(page, "onboarding")

            for w, h, label in [(1280, 720, "1280x720"), (1920, 1080, "1920x1080"), (1024, 768, "1024x768")]:
                page.set_viewport_size({"width": w, "height": h})
                page.evaluate("() => window.dispatchEvent(new Event('resize'))")
                page.wait_for_timeout(120)
                assert_zero_scroll_desktop(page, label)

            page.set_viewport_size({"width": 390, "height": 844})
            page.evaluate("() => window.dispatchEvent(new Event('resize'))")
            page.wait_for_timeout(120)
            assert_mobile_portrait(page, "onboarding_390x844")

            page.set_viewport_size({"width": 1280, "height": 720})
            page.evaluate("() => window.dispatchEvent(new Event('resize'))")
            page.wait_for_timeout(120)

            page.fill("#onboard-name-input", "測試小奇")
            # Verify age mode toggle works: junior -> senior
            page.click('[data-action="onboard-age-group"][data-age="junior"]')
            assert page.evaluate("() => window.LangugooAppInstance.lobby.draftAgeGroup") == "junior"
            page.click('[data-action="onboard-age-group"][data-age="senior"]')
            assert page.evaluate("() => window.LangugooAppInstance.lobby.draftAgeGroup") == "senior"
            page.click('[data-action="onboard-trait"][data-trait="eyeStyle"][data-val="star"]')
            page.click('[data-action="onboard-trait"][data-trait="tailLength"][data-val="curly"]')
            page.screenshot(path=str(SHOT_DIR / "v07_onboarding.png"))
            page.click('[data-action="create-first-profile"]')

            # 2. 12-question adaptive Placement Test (NO POS tags on choices) -> Lobby
            page.wait_for_selector('[data-action="placement-skip"]')
            assert page.locator(".placement-dot").count() == 12, "Placement test must have 12 question dots"
            assert "第 1 / 12 題" in page.content()
            assert_all_buttons_accessible(page, "placement_12")
            page.screenshot(path=str(SHOT_DIR / "v07_placement12.png"))

            for q_idx in range(12):
                option_texts = page.locator(".placement-option-btn").all_inner_texts()
                assert len(option_texts) == 4, f"Expected 4 options on placement Q{q_idx + 1}"
                for opt_txt in option_texts:
                    assert not POS_TAG_RE.search(opt_txt), f"Placement choice must NOT expose POS tag: {opt_txt}"

                wrong_id = page.evaluate("""() => {
                    const s = window.LangugooAppInstance.lobby.placementSession;
                    const q = s.questions[s.index];
                    const wrong = q.options.find(o => o.id !== q.target.id);
                    return wrong ? wrong.id : q.options[0].id;
                }""")
                page.click(f'[data-action="placement-answer"][data-id="{wrong_id}"]')
                if q_idx < 11:
                    page.wait_for_function(f"() => document.body.innerText.includes('第 {q_idx + 2} / 12 題')")
                else:
                    page.wait_for_selector('[data-action="placement-finish"]')

            assert "12 題適性定級評估完成" in page.content()
            assert "450 分級" in page.content()
            page.click('[data-action="placement-finish"]')
            page.wait_for_selector('[data-action="go-stage2"]')

            # Verify Lobby: 8 Daily Quests (0/8), 1025 / 7000 shards, Langugoo v0.9.1, v0.7 localStorage fields
            assert page.locator(".daily-quests-card").is_visible()
            assert page.locator(".quest-chip").count() == 8, "Lobby Daily Quests must show all 8 activities"
            assert "今日領獎進度 (0/8)" in page.content()
            assert "Langugoo v0.9.1" in page.locator(".brand-chip").inner_text()
            assert "1025 / 7000" in page.locator(".stage-footer").inner_text()
            assert_all_buttons_accessible(page, "lobby")

            raw_ls = json.loads(page.evaluate("() => localStorage.getItem('langugoo_persistent_data')"))
            assert raw_ls["schemaVersion"] == 6
            prof_ls = raw_ls["profiles"][0]
            assert prof_ls["ageGroup"] == "senior"
            assert prof_ls["parentSettings"]["unlockAllTenses"] is False
            assert "dailyHistory" in prof_ls["analytics"]
            assert "stage1_listening" in prof_ls["economy"]["dailyRewards"]["claimed"]
            assert len(prof_ls["economy"]["dailyRewards"]["claimed"]) == 8
            page.screenshot(path=str(SHOT_DIR / "v07_lobby.png"))

            # Mobile Portrait 390x844 on Lobby
            page.set_viewport_size({"width": 390, "height": 844})
            page.evaluate("() => window.dispatchEvent(new Event('resize'))")
            page.wait_for_timeout(150)
            assert_mobile_portrait(page, "lobby_390x844")
            page.screenshot(path=str(SHOT_DIR / "v07_mobile390.png"))

            page.set_viewport_size({"width": 1280, "height": 720})
            page.evaluate("() => window.dispatchEvent(new Event('resize'))")
            page.wait_for_timeout(120)
            print("  ✅ Onboarding (v0.9.1, age mode) -> 12-Q Adaptive Placement -> Lobby (1025/7000, 0/8 quests, Mobile 390) verified")

            # 3. BUG-01, BUG-03, BUG-04, BUG-05 in Lobby & Modals
            # BUG-01: Clicking streak pill on 0-day profile opens Streak Info modal (NOT "斷簽了" gag)
            page.click('[data-action="open-streak-info"]')
            page.wait_for_selector(".modal-card")
            streak_modal_text = page.locator(".modal-card").inner_text()
            assert "連勝火焰與凍結護盾說明" in streak_modal_text
            assert "目前連勝：0 天" in streak_modal_text
            assert "斷簽了" not in streak_modal_text
            assert page.locator(".pip-shiver").count() == 0
            assert_all_buttons_accessible(page, "streak_info_modal")
            page.click('[data-action="close-modal"]')

            # BUG-03: Clicking <button data-action="open-switcher"> opens Family Switcher modal
            switcher_btn = page.locator('button[data-action="open-switcher"]')
            assert switcher_btn.is_visible()
            switcher_btn.click()
            page.wait_for_selector(".modal-card")
            assert "一鍵切換小老鼠家族檔案" in page.locator(".modal-card").inner_text()
            assert_all_buttons_accessible(page, "switcher_modal")
            page.click('[data-action="close-modal"]')

            # BUG-04 (Shop): Clicking unaffordable 110 cheese item with 80 coins shows explicit insufficiency toast
            page.click('[data-action="open-shop"]')
            page.wait_for_selector('[data-action="buy-item"][data-id="hat_wizard"]')
            assert_all_buttons_accessible(page, "shop_modal")
            wizard_btn = page.locator('[data-action="buy-item"][data-id="hat_wizard"]')
            assert not wizard_btn.is_disabled(), "Unaffordable shop item must remain clickable (not native disabled)"
            wizard_btn.click()
            page.wait_for_selector(".toast-banner")
            shop_toast = page.locator(".toast-banner").inner_text()
            assert "金幣不足" in shop_toast, f"Expected coin insufficiency toast, got: {shop_toast}"

            # Also buy affordable beret (60 cheese) and verify hat overlay
            page.click('[data-action="buy-item"][data-id="hat_beret"]')
            page.click('[data-action="close-modal"]')
            assert page.locator('[data-layer="10-hat-overlay"] ellipse').count() >= 1

            # BUG-04 (Stickers): Clicking open-blind-box with 0 stars shows explicit insufficiency toast
            page.click('[data-action="open-stickers"]')
            page.wait_for_selector('[data-action="open-blind-box"]')
            assert_all_buttons_accessible(page, "stickers_modal")
            box_btn = page.locator('[data-action="open-blind-box"]')
            assert not box_btn.is_disabled(), "open-blind-box with 0 stars must remain clickable for feedback toast"
            box_btn.click()
            page.wait_for_selector(".toast-banner")
            star_toast = page.locator(".toast-banner").inner_text()
            assert "星星不足" in star_toast, f"Expected star insufficiency toast, got: {star_toast}"
            page.click('[data-action="close-modal"]')

            # Customizer ticket lock + BUG-04 insufficient coins toast
            page.click('[data-action="open-customizer"]')
            ticket_btn = page.locator('[data-action="buy-ticket-inline"]')
            assert ticket_btn.is_visible()
            assert not ticket_btn.is_disabled()
            ticket_btn.click()
            page.wait_for_selector(".toast-banner")
            assert "金幣不足" in page.locator(".toast-banner").inner_text()
            page.click('[data-action="close-modal"]')
            print("  ✅ BUG-01 (Streak Info), BUG-03 (Switcher button), BUG-04 (Insufficiency toasts), BUG-05 (Button labels) verified")

            # 4. Stage 2: BUG-07 (unflipped DOM no spoiler), BUG-06 (reload recovery), BUG-02 (mastery pills), speaking fallback
            page.click('[data-action="go-stage2"]')
            page.wait_for_selector(".flashcard-wrap")
            assert_all_buttons_accessible(page, "stage2")
            assert page.locator('[data-action="s2-switch-tier"][data-tier="900"]').count() == 0, "900+ should be sealed"
            assert page.locator('[data-action="s2-switch-tier"][data-tier="600"]').get_attribute("data-locked") == "1"

            # BUG-07: Unflipped .flashcard-face.back must NOT contain word's meaning or example text
            unflipped_info = page.evaluate("""() => {
                const s2 = window.LangugooAppInstance.stage2;
                const w = window.LangugooVocabDB.vocabDB.getWordById(s2.recallState.wordId);
                const backEl = document.querySelector('.flashcard-face.back');
                return {
                    wordId: w.id,
                    meaningZh: w.meaningZh,
                    exampleEn: w.exampleEn,
                    exampleZh: w.exampleZh,
                    backText: backEl ? backEl.innerText : '',
                    backHtml: backEl ? backEl.innerHTML : ''
                };
            }""")
            assert "ID: w_" not in unflipped_info["backHtml"]
            assert unflipped_info["meaningZh"] not in unflipped_info["backText"], "BUG-07: meaningZh leaked on unflipped back!"
            assert unflipped_info["exampleEn"] not in unflipped_info["backText"], "BUG-07: exampleEn leaked on unflipped back!"
            assert unflipped_info["exampleZh"] not in unflipped_info["backText"], "BUG-07: exampleZh leaked on unflipped back!"

            # BUG-06: Reload browser while in Stage 2 -> restores Stage 2 via sessionStorage
            page.reload(wait_until="networkidle")
            page.wait_for_selector(".flashcard-wrap")
            assert page.evaluate("() => window.LangugooAppInstance.currentView") == "stage2", "BUG-06: Reload did not restore stage2 view"

            # Disabled before recall + flip
            assert page.locator('[data-action="s2-assess"][data-remembered="0"]').is_disabled()
            assert page.locator('[data-action="s2-assess"][data-remembered="1"]').is_disabled()
            page.click(".flashcard-wrap")
            page.wait_for_timeout(80)
            assert page.locator(".flashcard-inner.is-flipped").count() == 0, "Card must not flip before recall quiz"

            # Card 1: Test wrong recall -> re-queued to end + s2-continue-after-wrong leaves progress 0 / 10
            wrong_pack = page.evaluate("""() => {
                const s2 = window.LangugooAppInstance.stage2;
                const idx = s2.recallState.choices.findIndex(c => !c.isCorrect);
                return { wordId: s2.recallState.wordId, idx };
            }""")
            page.click(f'[data-action="s2-recall-answer"][data-idx="{wrong_pack["idx"]}"]')
            page.wait_for_selector('[data-action="s2-continue-after-wrong"]')
            assert "回想答錯囉" in page.locator(".flashcard-face.back").inner_text()
            queued_last = page.evaluate("() => { const ids = window.LangugooAppInstance.getActiveProfile().flashcardProgress.todaySession.cardIds; return ids[ids.length - 1]; }")
            assert queued_last == wrong_pack["wordId"], "Wrong recall must move card to end of queue"
            page.click('[data-action="s2-continue-after-wrong"]')
            assert "進度：0 / 10 張" in page.content()

            # Complete all 10 cards (testing speaking shadowing fallback toast on card 1)
            coins_before_s2 = page.evaluate("() => window.LangugooAppInstance.getActiveProfile().economy.coins")
            for idx in range(10):
                complete_recall_and_assess(page, remembered=True, test_shadowing_toast=(idx == 0))
            assert "10 張單字卡完成" in page.content()

            # BUG-02: Completion screen shows 已精熟 (box≥3) AND 學習中 (box=2) without "熟悉中 10（0%）"
            s2_done_text = page.locator(".stage-main").inner_text()
            assert "已精熟 (box≥3)" in s2_done_text, f"Missing 已精熟 (box≥3) in: {s2_done_text}"
            assert "學習中 (box=2)" in s2_done_text, f"Missing 學習中 (box=2) in: {s2_done_text}"
            assert "熟悉中 10（0%）" not in s2_done_text, f"Legacy bug text found in: {s2_done_text}"

            coins_after_s2 = page.evaluate("() => window.LangugooAppInstance.getActiveProfile().economy.coins")
            assert coins_after_s2 == coins_before_s2 + 30, f"Expected +30 coins ONCE, got {coins_before_s2} -> {coins_after_s2}"
            print("  ✅ Stage 2 BUG-07, BUG-06 reload, wrong recall re-queue, speaking fallback toast & BUG-02 mastery pills verified")

            # 5. Stage 1: All 6 modes (Spelling, Memory, Math, Tracing, 2P Battle, Listening) + BUG-05 + BUG-06
            page.click('[data-action="go-lobby"]')
            page.click('[data-action="go-stage1"]')
            page.wait_for_selector('[data-action="s1-start-listening"]')
            assert_all_buttons_accessible(page, "stage1_hub")

            # 5a. Spelling
            page.click('[data-action="s1-start-spelling"]')
            page.wait_for_selector('[data-action="s1-submit-spelling"]')
            assert_all_buttons_accessible(page, "stage1_spelling")
            target_word = page.evaluate("() => window.LangugooAppInstance.stage1.session.words[0].word.toLowerCase()")
            tile_texts = page.locator('[data-action="s1-pick-letter"]').all_inner_texts()
            assert all(re.fullmatch(r"[a-z]", t.strip()) for t in tile_texts)
            assert len(tile_texts) == len(target_word) + 3
            for attempt in range(3):
                wrong_uids = page.evaluate("""() => {
                    const s = window.LangugooAppInstance.stage1.session;
                    const target = s.words[s.index].word.toLowerCase();
                    const tiles = s.tiles;
                    let pick = tiles.slice(0, target.length);
                    if (pick.map(t => t.ch).join('') === target) {
                        pick = tiles.slice().reverse().slice(0, target.length);
                    }
                    return pick.map(t => t.uid);
                }""")
                for uid in wrong_uids:
                    page.click(f'[data-action="s1-pick-letter"][data-uid="{uid}"]')
                page.click('[data-action="s1-submit-spelling"]')
                if attempt == 0:
                    assert "第 1 次錯誤" in page.content()
                    for vw, vh, vlabel in [(390, 844, "s1_spelling_390x844"), (390, 660, "s1_spelling_390x660"), (360, 640, "s1_spelling_360x640")]:
                        page.set_viewport_size({"width": vw, "height": vh})
                        page.evaluate("() => window.dispatchEvent(new Event('resize'))")
                        assert_mobile_portrait(page, vlabel, zero_scroll_main=True)
                    page.set_viewport_size({"width": 1280, "height": 720})
                    page.evaluate("() => window.dispatchEvent(new Event('resize'))")
                elif attempt == 1:
                    assert "第 2 次錯誤" in page.content()
                else:
                    assert "本題已滿 3 次失誤" in page.content()

            # 5b. Memory Match
            page.click('[data-action="s1-back-hub"]')
            page.click('[data-action="s1-start-memory"]')
            page.wait_for_selector(".memory-board")
            assert_all_buttons_accessible(page, "stage1_memory")
            assert page.locator(".mem-card").count() == 12
            txt_card_info = page.evaluate("""() => {
                const c = window.LangugooAppInstance.stage1.session.cards.find(x => x.kind === 'txt');
                return { uid: c.uid, word: c.wordObj.word, meaningZh: c.wordObj.meaningZh };
            }""")
            page.click(f'[data-action="s1-flip-mem"][data-uid="{txt_card_info["uid"]}"]')
            revealed_text = page.locator(f'.mem-card[data-uid="{txt_card_info["uid"]}"]').inner_text()
            assert txt_card_info["word"] in revealed_text
            assert txt_card_info["meaningZh"] not in revealed_text

            # 5c. Math
            page.click('[data-action="s1-back-hub"]')
            page.click('[data-action="s1-start-math"]')
            page.wait_for_selector('[data-action="s1-answer-math"]')
            assert_all_buttons_accessible(page, "stage1_math")
            math_btns = page.locator('[data-action="s1-answer-math"]')
            btn_labels = [t.strip().lower() for t in math_btns.all_inner_texts()]
            assert len(btn_labels) == 4
            assert all(lbl in ENGLISH_NUMBERS_0_20 for lbl in btn_labels)
            math_btns.first.click()
            for idx in range(4):
                assert math_btns.nth(idx).is_disabled()

            # 5d. Tracing (incl. P2-2 demo playback, single-tap dot on lowercase 'i', and mobile zero-scroll)
            page.click('[data-action="s1-back-hub"]')
            page.click('[data-action="s1-start-tracing"]')
            page.wait_for_selector("#tracing-canvas")
            assert_all_buttons_accessible(page, "stage1_tracing")
            page.click('[data-action="s1-tracing-demo"]')
            assert page.evaluate("() => Boolean(window.LangugooAppInstance.stage1.session.demoState)")
            box = page.locator("#tracing-canvas").bounding_box()
            scale_x = box["width"] / 560.0
            scale_y = box["height"] / 250.0
            for y_off in [-40, 0, 40]:
                page.mouse.move(box["x"] + (280 - 65) * scale_x, box["y"] + (129 + y_off) * scale_y)
                page.mouse.down()
                page.mouse.move(box["x"] + (280 + 65) * scale_x, box["y"] + (129 + y_off) * scale_y, steps=10)
                page.mouse.up()
            tracing_state = page.evaluate("""() => ({
                strokes: window.LangugooAppInstance.stage1.session.userStrokes.length,
                ink: window.LangugooAppInstance.stage1.session.totalInkLength,
                label: document.getElementById('tracing-coverage-label')?.textContent || ''
            })""")
            assert tracing_state["strokes"] >= 1 and tracing_state["ink"] > 50
            assert tracing_state["label"] != "描寫進度：0%"

            # Verify P2-2 single-tap dot recognition on lowercase 'i' with real pointer events
            i_steps = page.evaluate("""() => {
                const s1 = window.LangugooAppInstance.stage1;
                s1.session.items[s1.session.index] = { text: 'i', label: '字母 i', speak: 'i' };
                s1.session.userStrokes = [];
                s1.session.strokeSteps = null;
                s1.session.currentStrokeIdx = 0;
                window.LangugooAppInstance.render();
                const steps = s1.session.strokeSteps || [];
                return steps.map(st => ({ start: st.start, end: st.end }));
            }""")
            assert len(i_steps) == 2
            box = page.locator("#tracing-canvas").bounding_box()
            scale_x = box["width"] / 560.0
            scale_y = box["height"] / 250.0
            page.mouse.move(box["x"] + i_steps[0]["start"]["x"] * scale_x, box["y"] + i_steps[0]["start"]["y"] * scale_y)
            page.mouse.down()
            page.mouse.move(box["x"] + i_steps[0]["end"]["x"] * scale_x, box["y"] + i_steps[0]["end"]["y"] * scale_y, steps=8)
            page.mouse.up()
            # Real single-tap click on dot without dragging
            page.mouse.click(box["x"] + i_steps[1]["start"]["x"] * scale_x, box["y"] + i_steps[1]["start"]["y"] * scale_y)
            i_dot_done = page.evaluate("() => window.LangugooAppInstance.stage1.session.currentStrokeIdx")
            assert i_dot_done == 2, f"Expected lowercase i single-tap dot completion (2), got {i_dot_done}"

            for vw, vh, vlabel in [(390, 844, "s1_tracing_390x844"), (360, 640, "s1_tracing_360x640")]:
                page.set_viewport_size({"width": vw, "height": vh})
                page.evaluate("() => window.dispatchEvent(new Event('resize'))")
                assert_mobile_portrait(page, vlabel, zero_scroll_main=True)
            page.set_viewport_size({"width": 1280, "height": 720})
            page.evaluate("() => window.dispatchEvent(new Event('resize'))")

            # 5e. 2P Battle
            page.click('[data-action="s1-back-hub"]')
            page.click('[data-action="s1-start-battle2p"]')
            page.wait_for_selector(".battle-grid")
            assert_all_buttons_accessible(page, "stage1_battle2p")
            win_idx = page.evaluate("""() => {
                const s = window.LangugooAppInstance.stage1.session;
                const r = s.rounds[s.index];
                return r.choices.findIndex(c => c.id === r.target.id);
            }""")
            page.click(f'[data-action="s1-battle-pick"][data-player="1"][data-idx="{win_idx}"]')
            assert "1P 搶答成功" in page.content()

            # 5f. Mode 6: Listening (🎧 聽句選圖 s1-start-listening) + BUG-06 reload recovery
            page.click('[data-action="s1-back-hub"]')
            page.click('[data-action="s1-start-listening"]')
            page.wait_for_selector('[data-action="s1-answer-listening"]')
            assert_all_buttons_accessible(page, "stage1_listening")
            assert page.locator('[data-action="s1-answer-listening"]').count() == 4
            assert "作答前不顯示文字" in page.content()
            page.screenshot(path=str(SHOT_DIR / "v07_listening.png"))

            # BUG-06: Reload browser while in Stage 1 Listening -> restores Stage 1 Listening
            page.reload(wait_until="networkidle")
            page.wait_for_selector('[data-action="s1-answer-listening"]')
            assert page.evaluate("() => window.LangugooAppInstance.currentView") == "stage1"
            assert page.evaluate("() => window.LangugooAppInstance.stage1.mode") == "listening"

            coins_before_listen = page.evaluate("() => window.LangugooAppInstance.getActiveProfile().economy.coins")
            for q_idx in range(5):
                target_id = page.evaluate("""() => {
                    const s = window.LangugooAppInstance.stage1.session;
                    return s.questions[s.index].target.id;
                }""")
                page.click(f'[data-action="s1-answer-listening"][data-id="{target_id}"]')
                page.wait_for_selector('[data-action="s1-listening-next"]')
                page.click('[data-action="s1-listening-next"]')
            assert "聽句選圖挑戰過關" in page.content()
            coins_after_listen = page.evaluate("() => window.LangugooAppInstance.getActiveProfile().economy.coins")
            assert coins_after_listen == coins_before_listen + 15, f"Expected +15 coins from Stage 1 Listening, got {coins_before_listen} -> {coins_after_listen}"
            print("  ✅ Stage 1 all 6 modes (incl. 🎧 聽句選圖 + BUG-06 reload recovery) verified")

            # 6. Stage 3: Tiered tense lock (450 locks Past Perfect) -> Parent unlockAllTenses -> 6 tenses + scored accuracy + object slot + locked subject
            page.click('[data-action="go-lobby"]')
            page.click('[data-action="go-stage3"]')
            page.wait_for_selector('[data-action="s3-check"]')
            assert_all_buttons_accessible(page, "stage3")

            # Verify 450 locks Past Perfect (and 4 other tenses)
            past_perf_btn = page.locator('[data-action="s3-switch-tense"][data-tense="past_perfect"]')
            assert past_perf_btn.is_disabled(), "450-tier profile must lock Past Perfect button"
            assert past_perf_btn.get_attribute("data-locked") == "true"
            page.evaluate("() => window.LangugooAppInstance.stage3.handleAction('s3-switch-tense', { dataset: { tense: 'past_perfect' } })")
            assert page.evaluate("() => window.LangugooAppInstance.stage3.activeTenseId") == "present_simple"

            # Enable Parent unlockAllTenses override
            solve_parent_gate_in_page(page)
            page.click('[data-action="parent-tab"][data-tab="settings"]')
            page.wait_for_selector('[data-action="toggle-unlock-all-tenses"]')
            page.click('[data-action="toggle-unlock-all-tenses"]')
            assert "已開放全部 6 大時態" in page.locator(".modal-body").inner_text()
            page.click('[data-action="close-modal"]')

            # Verify all 6 tenses selectable now
            tense_ids = ["present_simple", "present_continuous", "past_simple", "past_continuous", "past_perfect", "future_simple"]
            for tid in tense_ids:
                btn = page.locator(f'[data-action="s3-switch-tense"][data-tense="{tid}"]')
                assert not btn.is_disabled(), f"Tense {tid} should be unlocked after Parent override"
                btn.click()
                assert page.evaluate("() => window.LangugooAppInstance.stage3.activeTenseId") == tid

            # Verify object slot & locked subject
            assert page.locator(".tense-slot-row .block-chip.object").is_visible()
            assert page.locator('[data-action="s3-pick-obj"]').count() >= 2
            subj_btns = page.locator("button.block-chip.subject")
            assert subj_btns.count() == 6
            for i in range(6):
                assert subj_btns.nth(i).is_disabled()

            # Scored accuracy gating: Round 1 with 2 mistakes on first 3 questions (cleanScore = 2 < 3 -> 0 coins)
            page.click('[data-action="s3-switch-tense"][data-tense="present_simple"]')
            coins_before_s3_fail = page.evaluate("() => window.LangugooAppInstance.getActiveProfile().economy.coins")
            for idx in range(5):
                if idx < 3:
                    for _ in range(2):
                        wrong_vf = page.evaluate("""() => {
                            const s3 = window.LangugooAppInstance.stage3;
                            const q = s3.currentQuestion;
                            const expected = q.targetSubject.isThirdSingular ? q.verb.forms.thirdPerson : q.verb.forms.base;
                            return q.formsList.find(vf => vf !== expected);
                        }""")
                        page.locator(f'[data-action="s3-pick-verb"][data-vf="{wrong_vf}"]').click()
                        page.click('[data-action="s3-check"]')
                solve_current_stage3_question(page)
                if idx < 4:
                    page.click('[data-action="s3-next-verb"]')
            assert "本輪準確度不足 3/5" in page.content()
            assert page.evaluate("() => window.LangugooAppInstance.getActiveProfile().economy.coins") == coins_before_s3_fail

            # Round 2: 1st-mistake non-spoiler hint on Q0, then solve all 5 with cleanScore == 5 -> +25 coins ONCE
            page.click('[data-action="s3-new-round"]')
            wrong_plan = page.evaluate("""() => {
                const s3 = window.LangugooAppInstance.stage3;
                const q = s3.currentQuestion;
                const f = q.verb.forms;
                const expectedVerb = q.targetSubject.isThirdSingular ? f.thirdPerson : f.base;
                const wrongVerb = q.formsList.find(vf => vf !== expectedVerb);
                const validObj = q.objectOptions.find(o => q.validObjects.includes(o));
                return { expectedVerb, wrongVerb, validObj };
            }""")
            page.locator(f'[data-action="s3-pick-verb"][data-vf="{wrong_plan["wrongVerb"]}"]').click()
            page.locator(f'[data-action="s3-pick-obj"][data-obj="{wrong_plan["validObj"]}"]').click()
            page.click('[data-action="s3-check"]')
            coach_msg = page.evaluate("() => window.LangugooAppInstance.stage3.coachFeedback.coachMsg")
            assert not re.search(rf"\b{re.escape(wrong_plan['expectedVerb'])}\b", coach_msg, re.I)

            coins_before_s3 = page.evaluate("() => window.LangugooAppInstance.getActiveProfile().economy.coins")
            for idx in range(5):
                solve_current_stage3_question(page)
                if idx < 4:
                    page.click('[data-action="s3-next-verb"]')
            assert "本輪 5 句造句挑戰完成" in page.content()
            coins_after_s3 = page.evaluate("() => window.LangugooAppInstance.getActiveProfile().economy.coins")
            assert coins_after_s3 == coins_before_s3 + 25

            # Stage 3 Mobile Portrait zero-scroll + mini scene visible
            page.click('[data-action="s3-new-round"]')
            for vw, vh, vlabel in [(390, 844, "s3_390x844"), (390, 660, "s3_390x660"), (360, 640, "s3_360x640")]:
                page.set_viewport_size({"width": vw, "height": vh})
                page.evaluate("() => window.dispatchEvent(new Event('resize'))")
                assert page.locator(".s3-scene-wrap > svg.scene-svg").is_visible(), f"[{vlabel}] .s3-scene-wrap should remain visible as mini thumbnail"
                assert_mobile_portrait(page, vlabel, zero_scroll_main=True)
            page.set_viewport_size({"width": 1280, "height": 720})
            page.evaluate("() => window.dispatchEvent(new Event('resize'))")
            print("  ✅ Stage 3 tiered lock + Parent unlockAllTenses + scored accuracy + non-spoiler Ollie hint + Mobile zero-scroll verified")

            # 6b. P2-1 pet-pip & sleepy check + P1-3 shop categories, hint_ticket non-waste guard & buddy gear
            page.click('[data-action="go-lobby"]')
            page.wait_for_selector('[data-action="pet-pip"]')
            page.click('[data-action="pet-pip"]')
            assert page.locator(".pip-wave").is_visible(), "Clicking pet-pip should trigger .pip-wave"

            # Shop: filter tabs + buy ticket_hint (30 coins; profile currently has >= 75 coins)
            page.click('[data-action="open-shop"]')
            page.click('[data-action="shop-cat"][data-cat="consumable"]')
            page.wait_for_selector('[data-action="buy-item"][data-id="ticket_hint"]')
            page.click('[data-action="buy-item"][data-id="ticket_hint"]')
            assert page.evaluate("() => window.LangugooStorage.getConsumableCount(window.LangugooAppInstance.getActiveProfile(), 'hint_ticket')") == 1
            page.click('[data-action="close-modal"]')

            # Verify Stage 1 Spelling Hint fills prefix and does NOT waste ticket when word already filled
            page.click('[data-action="go-stage1"]')
            page.click('[data-action="s1-start-spelling"]')
            page.evaluate("""() => {
                const s = window.LangugooAppInstance.stage1.session;
                const target = s.words[s.index].word.toLowerCase();
                s.input = [];
                s.tiles.forEach(t => { t.used = false; });
                for (const ch of target) {
                    const tile = s.tiles.find(t => t.ch === ch && !t.used);
                    if (tile) { tile.used = true; s.input.push(tile); }
                }
            }""")
            page.click('[data-action="s1-use-spelling-hint"]')
            assert page.evaluate("() => window.LangugooStorage.getConsumableCount(window.LangugooAppInstance.getActiveProfile(), 'hint_ticket')") == 1, "hint_ticket must NOT be deducted when word is already filled"

            # Verify Stage 3 Hint consumes 1 ticket to fill aux+verb, and does NOT deduct again if all slots valid
            page.click('[data-action="go-lobby"]')
            page.click('[data-action="go-stage3"]')
            page.click('[data-action="s3-use-hint"]')
            assert page.evaluate("() => window.LangugooStorage.getConsumableCount(window.LangugooAppInstance.getActiveProfile(), 'hint_ticket')") == 0
            print("  ✅ P2-1 pet-pip + P1-3 shop categories, ticket purchase & non-waste guards verified")

            # 6c. Hotfix v0.9.1: scene_decor purchase + toggle-scene-decor off/on + Stickers canvas render
            page.click('[data-action="go-lobby"]')
            page.evaluate("""() => {
                const p = window.LangugooAppInstance.getActiveProfile();
                p.economy.coins += 140;
                window.LangugooAppInstance.storage.save();
                window.LangugooAppInstance.render();
            }""")
            page.click('[data-action="open-shop"]')
            page.click('[data-action="shop-cat"][data-cat="buddy_scene"]')
            page.wait_for_selector('[data-action="buy-item"][data-id="decor_kitchen_curtain"]')
            page.click('[data-action="buy-item"][data-id="decor_kitchen_curtain"]')
            assert page.evaluate("() => window.LangugooAppInstance.getActiveProfile().inventory.activeSceneDecors.kitchen.includes('decor_kitchen_curtain')") is True
            decor_btn = page.locator('[data-action="toggle-scene-decor"][data-id="decor_kitchen_curtain"][data-scene="kitchen"]')
            assert "收起裝飾" in decor_btn.inner_text()
            decor_btn.click()
            assert "擺上場景" in decor_btn.inner_text()
            assert page.evaluate("() => window.LangugooAppInstance.getActiveProfile().inventory.activeSceneDecors.kitchen.includes('decor_kitchen_curtain')") is False
            decor_btn.click()
            assert "收起裝飾" in decor_btn.inner_text()
            assert page.evaluate("() => window.LangugooAppInstance.getActiveProfile().inventory.activeSceneDecors.kitchen.includes('decor_kitchen_curtain')") is True
            page.click('[data-action="close-modal"]')

            page.click('[data-action="open-stickers"]')
            assert "repeating-linear-gradient" in page.locator(".scene-canvas-box").inner_html()
            page.click('[data-action="close-modal"]')
            print("  ✅ Hotfix v0.9.1: scene_decor buy + toggle-scene-decor + Stickers render verified")

            # 7. Parent Weekly Report (📊 學習成效週報) + CEFR table + VocabDB console + custom JSON import (1025 -> 1026 / 7000)
            solve_parent_gate_in_page(page)
            page.click('[data-action="parent-tab"][data-tab="report"]')
            assert_all_buttons_accessible(page, "parent_dash_report")

            report_text = page.locator(".modal-body").inner_text()
            assert "本週新學字數" in report_text
            assert "本週複習次數" in report_text
            assert "回想正確率" in report_text
            assert "弱項詞性提示" in report_text
            assert "近 7 日每日練習熱度" in report_text
            assert "錯題本重點單字" in report_text
            assert "Pre-A1" in report_text and "Cambridge YLE Starters" in report_text
            page.screenshot(path=str(SHOT_DIR / "v07_weekly_report.png"))

            # VocabDB tab -> 1025 / 7000 baseline, row hint, pack/shard status list, sync check & custom JSON import
            page.click('[data-action="parent-tab"][data-tab="vocabdb"]')
            assert_all_buttons_accessible(page, "parent_dash_vocabdb")
            vocab_body_text = page.locator(".modal-body").inner_text()
            assert "1025 / 7000" in vocab_body_text
            assert "顯示前 40 筆（共 1009 筆符合）" in vocab_body_text
            page.locator(".modal-body details summary", has_text="已載入字庫包").click()
            assert "shard_450_animals_nature_v1" in page.locator(".modal-body").inner_text()
            assert "共 16 包" in page.locator(".modal-body").inner_text()

            page.click('[data-action="sync-vocab-shards"]')
            page.wait_for_function("() => window.LangugooVocabDB?.vocabDB?.lastInitSummary?.skippedShards === 11")
            assert page.evaluate("() => window.LangugooVocabDB.vocabDB.lastInitSummary.fetchedShards") == 0

            custom_pack_payload = json.dumps({
                "packId": "custom_test_pack_v1",
                "title": "自訂測試字庫包",
                "tier": 450,
                "version": "1.0.0",
                "words": [
                    {
                        "id": "w_450_testowl",
                        "word": "testowl",
                        "phonetic": "/ˈtɛstˌaʊl/",
                        "pos": "noun",
                        "scoreTier": 450,
                        "meaningZh": "測試貓頭鷹",
                        "exampleEn": "A cute testowl sits on a tree.",
                        "exampleZh": "一隻可愛的測試貓頭鷹坐在樹上。",
                        "illustrationSpec": {
                            "backdrop": "forest",
                            "emoji": "🦉",
                            "sceneDesc": "A test owl perched in a forest"
                        },
                        "tags": ["custom_test"]
                    }
                ]
            }).encode("utf-8")
            page.set_input_files("#import-pack-file", files=[{
                "name": "custom_test_pack.json",
                "mimeType": "application/json",
                "buffer": custom_pack_payload
            }])
            page.wait_for_function("() => document.querySelector('.modal-body')?.innerText.includes('1026 / 7000')")
            assert "1026 / 7000" in page.locator(".modal-body").inner_text()
            assert "共 17 包" in page.locator(".modal-body").inner_text()

            # Settings tab -> preview freeze gag animation
            page.click('[data-action="parent-tab"][data-tab="settings"]')
            assert_all_buttons_accessible(page, "parent_dash_settings")
            page.click('[data-action="preview-freeze-gag"]')
            assert page.locator(".pip-shiver").is_visible()
            page.click('[data-action="close-freeze-gag"]')
            print("  ✅ Parent Weekly Report + CEFR + VocabDB (1025->1026 custom import + status list + row hint) + Freeze Gag verified")

            # 8. Reload IDB version-cache check: must skip all 11 shard JSON fetches
            shard_requests = []
            page.on("request", lambda req: shard_requests.append(req.url) if "/data/shards/shard_" in req.url else None)
            page.reload(wait_until="networkidle")
            page.wait_for_function("() => document.querySelector('.stage-footer')?.textContent.includes('1026 / 7000')")
            init_summary = page.evaluate("() => window.LangugooVocabDB.vocabDB.lastInitSummary")
            assert init_summary["mode"] == "indexeddb", f"Expected indexeddb mode on reload, got: {init_summary}"
            assert init_summary["fetchedShards"] == 0, f"Expected 0 fetchedShards on reload, got: {init_summary}"
            assert init_summary["skippedShards"] == 11, f"Expected 11 skippedShards on reload, got: {init_summary}"
            assert len(shard_requests) == 0, f"Expected 0 shard HTTP requests on reload, saw: {shard_requests}"
            print("  ✅ IndexedDB version-cache reload verified: 0 shard downloads, 11 shards skipped from cache")

            assert len(errors) == 0, f"Unexpected browser console/page errors: {errors}"
            browser.close()
    finally:
        server.shutdown()

    print("\n🎉 All Playwright v0.9.1 E2E acceptance checks passed with 0 errors!")


if __name__ == "__main__":
    main()
