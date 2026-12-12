import functools
import http.server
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


def assert_mobile_portrait(page, label):
    page.evaluate("() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))")
    metrics = page.evaluate("""() => {
        const stage = document.getElementById('app-stage');
        const main = document.querySelector('.stage-main');
        const nodes = Array.from(document.querySelectorAll('#app-stage button.btn, #app-stage p, #app-stage label, #app-stage input, #app-stage .speech-bubble, #app-stage .muted, #app-stage .quest-chip'));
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
            mobilePortrait: stage ? stage.classList.contains('mobile-portrait') : false,
            scale: parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--app-scale').trim()),
            minFont,
            smallOnes
        };
    }""")
    assert metrics["mobilePortrait"], f"[{label}] .mobile-portrait class must be active at 390x844"
    assert abs(metrics["scale"] - 1.0) < 0.01, f"[{label}] --app-scale must be 1 in mobile portrait, got {metrics['scale']}"
    assert metrics["docSw"] <= metrics["iw"], f"[{label}] Document horizontal overflow: {metrics['docSw']} > {metrics['iw']}"
    assert metrics["bodySw"] <= metrics["iw"], f"[{label}] Body horizontal overflow: {metrics['bodySw']} > {metrics['iw']}"
    assert metrics["mainSw"] <= metrics["mainCw"] + 1, f"[{label}] .stage-main horizontal overflow: {metrics['mainSw']} > {metrics['mainCw']}"
    assert metrics["minFont"] >= 14.0, f"[{label}] Unreadable font < 14px found: {metrics['smallOnes']}"
    print(f"  ✅ Mobile Portrait [{label}]: .mobile-portrait=True, scrollWidth={metrics['docSw']}<={metrics['iw']}, minFont={metrics['minFont']}px")


def complete_recall_and_assess(page, remembered=True):
    correct_idx = page.evaluate("""() => {
        const s2 = window.LangugooAppInstance.stage2;
        return s2.recallState.choices.findIndex(c => c.isCorrect);
    }""")
    assert correct_idx >= 0, "Could not find correct choice in recallState"
    page.click(f'[data-action="s2-recall-answer"][data-idx="{correct_idx}"]')
    page.wait_for_selector(".flashcard-inner.is-flipped")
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
            # Wait for shards to finish loading
            page.wait_for_function("() => document.querySelector('.stage-footer')?.textContent.includes('495 / 7000')")

            # 1. Zero-scroll on desktop/tablet + Mobile Portrait 390x844 on Onboarding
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

            # 2. Onboarding -> Placement Test -> Lobby
            page.screenshot(path=str(SHOT_DIR / "onboarding.png"))
            page.fill("#onboard-name-input", "測試小奇")
            page.click('[data-action="onboard-trait"][data-trait="eyeStyle"][data-val="star"]')
            page.click('[data-action="onboard-trait"][data-trait="tailLength"][data-val="curly"]')
            page.click('[data-action="create-first-profile"]')

            # Verify Placement Test view (5 questions + skip button)
            page.wait_for_selector('[data-action="placement-skip"]')
            assert page.locator(".placement-dot").count() == 5, "Placement test must have 5 question dots"
            assert "第 1 / 5 題" in page.content()
            page.screenshot(path=str(SHOT_DIR / "placement.png"))

            # Answer all 5 questions (picking wrong answers so recommended tier stays 450 for tier-gate testing)
            for q_idx in range(5):
                wrong_id = page.evaluate("""() => {
                    const s = window.LangugooAppInstance.lobby.placementSession;
                    const q = s.questions[s.index];
                    const wrong = q.options.find(o => o.id !== q.target.id);
                    return wrong ? wrong.id : q.options[0].id;
                }""")
                page.click(f'[data-action="placement-answer"][data-id="{wrong_id}"]')
                if q_idx < 4:
                    page.wait_for_function(f"() => document.body.innerText.includes('第 {q_idx + 2} / 5 題')")
                else:
                    page.wait_for_selector('[data-action="placement-finish"]')

            assert "定級評估完成" in page.content()
            assert "450 分級" in page.content()
            page.click('[data-action="placement-finish"]')
            page.wait_for_selector('[data-action="go-stage2"]')

            # Verify Lobby: Daily Quests panel (7 chips) + initial shard count 495 / 7000 + Schema v6
            assert page.locator(".daily-quests-card").is_visible()
            assert page.locator(".quest-chip").count() == 7, "Lobby Daily Quests must show all 7 activities"
            assert "今日領獎進度 (0/7)" in page.content()
            assert "495 / 7000" in page.locator(".stage-footer").inner_text()
            raw_ls = page.evaluate("() => localStorage.getItem('langugoo_persistent_data')")
            assert raw_ls and '"schemaVersion":6' in raw_ls, "Expected schemaVersion 6 in localStorage"
            page.screenshot(path=str(SHOT_DIR / "lobby.png"))

            # Mobile Portrait 390x844 on Lobby
            page.set_viewport_size({"width": 390, "height": 844})
            page.evaluate("() => window.dispatchEvent(new Event('resize'))")
            page.wait_for_timeout(150)
            assert_mobile_portrait(page, "lobby_390x844")
            page.screenshot(path=str(SHOT_DIR / "mobile_390.png"))

            page.set_viewport_size({"width": 1280, "height": 720})
            page.evaluate("() => window.dispatchEvent(new Event('resize'))")
            page.wait_for_timeout(120)
            print("  ✅ Onboarding -> 5-Q Placement Test -> Lobby (Daily Quests, 495/7000 shards, Mobile 390) verified")

            # Shop purchase & Freeze Gag & Customizer lock
            page.click('[data-action="open-shop"]')
            page.wait_for_selector('[data-action="buy-item"][data-id="hat_beret"]')
            page.click('[data-action="buy-item"][data-id="hat_beret"]')
            page.click('[data-action="close-modal"]')
            assert page.locator('[data-layer="10-hat-overlay"] ellipse').count() >= 1

            page.click('[data-action="open-customizer"]')
            assert page.locator('[data-action="buy-ticket-inline"]').is_visible()
            page.click('[data-action="close-modal"]')

            page.click('[data-action="preview-freeze-gag"]')
            assert page.locator(".pip-shiver").is_visible()
            page.click('[data-action="close-freeze-gag"]')
            print("  ✅ Cheese shop, customizer ticket lock, and freeze gag verified")

            # 3. Stage 2 Flashcards: Active Recall + Flip gate, no "ID: w_", 再練一下 re-queue, +30 coins ONCE, bonus redraw 0 extra coins
            page.click('[data-action="go-stage2"]')
            page.wait_for_selector(".flashcard-wrap")
            assert page.locator('[data-action="s2-switch-tier"][data-tier="900"]').count() == 0, "900+ should be sealed"
            assert page.locator('[data-action="s2-switch-tier"][data-tier="600"]').get_attribute("data-locked") == "1"

            # Disabled before recall + flip
            btn_retry = page.locator('[data-action="s2-assess"][data-remembered="0"]')
            btn_know = page.locator('[data-action="s2-assess"][data-remembered="1"]')
            assert btn_retry.is_disabled(), "再練一下 must be disabled before Active Recall + Flip"
            assert btn_know.is_disabled(), "我記住了 must be disabled before Active Recall + Flip"

            # Clicking card before recall must not flip
            page.click(".flashcard-wrap")
            page.wait_for_timeout(80)
            assert page.locator(".flashcard-inner.is-flipped").count() == 0, "Card must not flip before recall quiz"
            page.screenshot(path=str(SHOT_DIR / "stage2_recall.png"))

            # Card 1: answer recall -> flips -> check no "ID: w_" on back -> click 再練一下 -> re-queues without advancing
            first_word_id = page.evaluate("() => window.LangugooAppInstance.stage2.recallState.wordId")
            complete_recall_and_assess(page, remembered=False)
            back_text = page.locator(".flashcard-face.back").inner_text()
            assert "ID: w_" not in back_text, f"Word ID spoiler found on card back: {back_text}"
            assert "進度：0 / 10 張" in page.content(), "再練一下 must NOT advance progress"
            queued_last = page.evaluate("() => { const ids = window.LangugooAppInstance.getActiveProfile().flashcardProgress.todaySession.cardIds; return ids[ids.length - 1]; }")
            assert queued_last == first_word_id, "再練一下 must move card to end of queue"

            # Complete all 10 cards via real recall quiz
            coins_before_s2 = page.evaluate("() => window.LangugooAppInstance.getActiveProfile().economy.coins")
            for _ in range(10):
                complete_recall_and_assess(page, remembered=True)
            assert "10 張單字卡完成" in page.content()
            coins_after_s2 = page.evaluate("() => window.LangugooAppInstance.getActiveProfile().economy.coins")
            assert coins_after_s2 == coins_before_s2 + 30, f"Expected +30 coins ONCE, got {coins_before_s2} -> {coins_after_s2}"

            # Bonus redraw must NOT grant extra coins
            page.click('[data-action="s2-redraw-bonus"]')
            page.wait_for_selector(".flashcard-wrap")
            for _ in range(10):
                complete_recall_and_assess(page, remembered=True)
            assert "10 張單字卡完成" in page.content()
            coins_after_bonus = page.evaluate("() => window.LangugooAppInstance.getActiveProfile().economy.coins")
            assert coins_after_bonus == coins_after_s2, f"Bonus redraw should grant 0 extra coins, got {coins_after_s2} -> {coins_after_bonus}"
            print("  ✅ Stage 2 Active Recall gate, no ID: w_ on back, 再練一下 re-queue, +30 once & bonus 0 coins verified")

            # 4. Stage 1: Spelling, Memory Match, Math, Tracing, 2P Battle
            page.click('[data-action="go-lobby"]')
            page.click('[data-action="go-stage1"]')

            # 4a. Spelling: lowercase + decoy tiles + max 2 mistakes cap
            page.click('[data-action="s1-start-spelling"]')
            page.wait_for_selector('[data-action="s1-submit-spelling"]')
            target_word = page.evaluate("() => window.LangugooAppInstance.stage1.session.words[0].word.toLowerCase()")
            tile_texts = page.locator('[data-action="s1-pick-letter"]').all_inner_texts()
            assert all(re.fullmatch(r"[a-z]", t.strip()) for t in tile_texts), f"All spelling tiles must be lowercase: {tile_texts}"
            assert len(tile_texts) == len(target_word) + 3, f"Expected {len(target_word)+3} tiles (word + 3 decoys), got {len(tile_texts)}"

            for attempt in range(3):
                wrong_uids = page.evaluate("""() => {
                    const s = window.LangugooAppInstance.stage1.session;
                    const target = s.words[s.index].word.toLowerCase();
                    const tiles = s.tiles;
                    // Pick tiles in an order that does NOT spell target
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
                elif attempt == 1:
                    assert "第 2 次錯誤" in page.content()
                else:
                    assert "本題已滿 3 次失誤" in page.content()
                    assert page.evaluate("() => window.LangugooAppInstance.stage1.session.revealed") is True

            # 4b. Memory Match: text cards do NOT show Chinese spoiler
            page.click('[data-action="s1-back-hub"]')
            page.click('[data-action="s1-start-memory"]')
            page.wait_for_selector(".memory-board")
            assert page.locator(".mem-card").count() == 12
            txt_card_info = page.evaluate("""() => {
                const c = window.LangugooAppInstance.stage1.session.cards.find(x => x.kind === 'txt');
                return { uid: c.uid, word: c.wordObj.word, meaningZh: c.wordObj.meaningZh };
            }""")
            page.click(f'[data-action="s1-flip-mem"][data-uid="{txt_card_info["uid"]}"]')
            revealed_text = page.locator(f'.mem-card[data-uid="{txt_card_info["uid"]}"]').inner_text()
            assert txt_card_info["word"] in revealed_text
            assert txt_card_info["meaningZh"] not in revealed_text, f"Memory Match text card spoiled Chinese: {revealed_text}"

            # 4c. Math: English number words & single attempt
            page.click('[data-action="s1-back-hub"]')
            page.click('[data-action="s1-start-math"]')
            page.wait_for_selector('[data-action="s1-answer-math"]')
            math_btns = page.locator('[data-action="s1-answer-math"]')
            btn_labels = [t.strip().lower() for t in math_btns.all_inner_texts()]
            assert len(btn_labels) == 4
            assert all(lbl in ENGLISH_NUMBERS_0_20 for lbl in btn_labels), f"Math choices must be English number words: {btn_labels}"
            prompt_en = page.evaluate("() => window.LangugooAppInstance.stage1.session.questions[0].promptEn")
            assert not re.search(r"\d", prompt_en), f"Math prompt must use English number words, got: {prompt_en}"
            math_btns.first.click()
            for idx in range(4):
                assert math_btns.nth(idx).is_disabled(), "Math choices must lock after 1st click (single attempt)"

            # 4d. Tracing: canvas renders & detects drawing
            page.click('[data-action="s1-back-hub"]')
            page.click('[data-action="s1-start-tracing"]')
            page.wait_for_selector("#tracing-canvas")
            box = page.locator("#tracing-canvas").bounding_box()
            assert box and box["width"] > 100 and box["height"] > 100
            # Draw strokes across the central letter guide region
            guide_pts = page.evaluate("() => window.LangugooAppInstance.stage1.session.guidePoints.slice(0, 12)")
            assert len(guide_pts) > 5, "Expected guidePoints to be built on tracing canvas"
            scale_x = box["width"] / 560.0
            scale_y = box["height"] / 250.0
            for y_off in [-40, 0, 40]:
                start_x = box["x"] + (280 - 65) * scale_x
                end_x = box["x"] + (280 + 65) * scale_x
                y_pos = box["y"] + (129 + y_off) * scale_y
                page.mouse.move(start_x, y_pos)
                page.mouse.down()
                page.mouse.move(end_x, y_pos, steps=12)
                page.mouse.up()
            # Also vertical sweep through center to maximize guide hit
            cx = box["x"] + 280 * scale_x
            page.mouse.move(cx, box["y"] + 60 * scale_y)
            page.mouse.down()
            page.mouse.move(cx, box["y"] + 195 * scale_y, steps=12)
            page.mouse.up()

            tracing_state = page.evaluate("""() => ({
                strokes: window.LangugooAppInstance.stage1.session.userStrokes.length,
                ink: window.LangugooAppInstance.stage1.session.totalInkLength,
                label: document.getElementById('tracing-coverage-label')?.textContent || ''
            })""")
            assert tracing_state["strokes"] >= 1 and tracing_state["ink"] > 50, f"Tracing drawing not detected: {tracing_state}"
            assert tracing_state["label"] != "描寫進度：0%", f"Expected coverage > 0%, got {tracing_state['label']}"
            page.screenshot(path=str(SHOT_DIR / "stage1_tracing.png"))

            # 4e. 2P Battle: renders & works
            page.click('[data-action="s1-back-hub"]')
            page.click('[data-action="s1-start-battle2p"]')
            page.wait_for_selector(".battle-grid")
            assert page.locator('[data-action="s1-battle-pick"]').count() == 6
            win_idx = page.evaluate("""() => {
                const s = window.LangugooAppInstance.stage1.session;
                const r = s.rounds[s.index];
                return r.choices.findIndex(c => c.id === r.target.id);
            }""")
            page.click(f'[data-action="s1-battle-pick"][data-player="1"][data-idx="{win_idx}"]')
            assert "1P 搶答成功" in page.content()
            assert "1P: 1" in page.content()
            print("  ✅ Stage 1 Spelling, Memory Match, Math, Tracing & 2P Battle verified")

            # 5. Stage 3: 6 tenses selectable, object slot visible, subject locked, Ollie non-spoiler hint, no duplicate coins
            page.click('[data-action="go-lobby"]')
            page.click('[data-action="go-stage3"]')
            page.wait_for_selector('[data-action="s3-check"]')

            tense_ids = ["present_simple", "present_continuous", "past_simple", "past_continuous", "past_perfect", "future_simple"]
            assert page.locator('[data-action="s3-switch-tense"]').count() == 6
            for tid in tense_ids:
                page.click(f'[data-action="s3-switch-tense"][data-tense="{tid}"]')
                assert page.evaluate("() => window.LangugooAppInstance.stage3.activeTenseId") == tid

            # Verify object block slot visible & target subject locked
            assert page.locator(".tense-slot-row .block-chip.object").is_visible()
            assert page.locator('[data-action="s3-pick-obj"]').count() >= 2
            subj_btns = page.locator("button.block-chip.subject")
            assert subj_btns.count() == 6
            for i in range(6):
                assert subj_btns.nth(i).is_disabled(), "All subject block buttons must be disabled (target subject locked)"

            # Trigger 1st mistake on present_simple verb -> verify Ollie hint does NOT spoil exact verb answer
            page.click('[data-action="s3-switch-tense"][data-tense="present_simple"]')
            wrong_plan = page.evaluate("""() => {
                const s3 = window.LangugooAppInstance.stage3;
                const q = s3.currentQuestion;
                const subj = q.targetSubject;
                const f = q.verb.forms;
                const expectedVerb = subj.isThirdSingular ? f.thirdPerson : f.base;
                const wrongVerb = q.formsList.find(vf => vf !== expectedVerb);
                const validObj = q.objectOptions.find(o => q.validObjects.includes(o));
                return { expectedVerb, wrongVerb, validObj };
            }""")
            page.locator(f'[data-action="s3-pick-verb"][data-vf="{wrong_plan["wrongVerb"]}"]').click()
            page.locator(f'[data-action="s3-pick-obj"][data-obj="{wrong_plan["validObj"]}"]').click()
            page.click('[data-action="s3-check"]')
            coach_msg = page.evaluate("() => window.LangugooAppInstance.stage3.coachFeedback.coachMsg")
            assert not re.search(rf"\b{re.escape(wrong_plan['expectedVerb'])}\b", coach_msg, re.I), (
                f"Ollie 1st-mistake hint spoiled exact answer '{wrong_plan['expectedVerb']}': {coach_msg}"
            )
            page.screenshot(path=str(SHOT_DIR / "stage3_6tenses.png"))

            # Solve 5 questions to complete round and claim +25 coins ONCE
            coins_before_s3 = page.evaluate("() => window.LangugooAppInstance.getActiveProfile().economy.coins")
            for idx in range(5):
                solve_current_stage3_question(page)
                if idx < 4:
                    page.click('[data-action="s3-next-verb"]')
            assert "本輪 5 句造句挑戰完成" in page.content()
            coins_after_s3 = page.evaluate("() => window.LangugooAppInstance.getActiveProfile().economy.coins")
            assert coins_after_s3 == coins_before_s3 + 25, f"Expected +25 coins on Stage 3 completion, got {coins_before_s3} -> {coins_after_s3}"

            # Re-checking solved sentence must NOT award duplicate coins or increment roundProgress
            assert page.locator('[data-action="s3-check"]').count() == 0, "Solved sentence must hide check button"
            page.evaluate("""() => {
                const s3 = window.LangugooAppInstance.stage3;
                s3.handleAction('s3-check', {});
            }""")
            coins_after_recheck = page.evaluate("() => window.LangugooAppInstance.getActiveProfile().economy.coins")
            assert coins_after_recheck == coins_after_s3, "Re-checking solved sentence must not award duplicate coins"
            print("  ✅ Stage 3 all 6 tenses, object slot, locked subject, non-spoiler Ollie hint & no duplicate coins verified")

            # 6. Parent Gate -> VocabDB Console -> Import sample pack (495 -> 520 / 7000)
            page.click('[data-action="go-lobby"]')
            page.click('[data-action="open-parent-gate"]')
            challenge_text = page.locator(".modal-body").inner_text()
            m = re.search(r"(\d+)\s*×\s*(\d+)", challenge_text)
            assert m, f"Parent gate challenge not found in: {challenge_text}"
            ans = int(m.group(1)) * int(m.group(2))
            page.fill("#parent-gate-input", str(ans))
            page.click('[data-action="verify-parent-gate"]')
            page.click('[data-action="parent-tab"][data-tab="vocabdb"]')
            assert "495 / 7000" in page.locator(".modal-body").inner_text()
            page.click('[data-action="load-sample-pack"]')
            page.wait_for_function("() => document.querySelector('.modal-body')?.innerText.includes('520 / 7000')")
            assert "520 / 7000" in page.locator(".modal-body").inner_text()
            print("  ✅ Parent Gate -> VocabDB Console -> Sample pack import (495 -> 520 / 7000) verified")

            assert len(errors) == 0, f"Unexpected browser console/page errors: {errors}"
            browser.close()
    finally:
        server.shutdown()

    print("\n🎉 All Playwright v0.6 E2E acceptance checks passed with 0 errors!")


if __name__ == "__main__":
    main()
