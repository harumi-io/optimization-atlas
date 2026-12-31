"""Run against a local production build with Playwright and Chromium."""
import json
import os

import threading
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

from playwright.sync_api import sync_playwright, expect


class StaticSite(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def download(page, label):
    with page.expect_download() as result:
        page.get_by_role("button", name=label, exact=True).click()
    file = result.value
    return file.suggested_filename, file.path().read_text()


def check(browser, origin, width):
    context = browser.new_context(viewport={"width": width, "height": 820})
    page = context.new_page()
    errors = []
    page.on("pageerror", lambda err: errors.append(str(err)))
    page.goto(origin)
    assert page.title().count("Optimization Atlas") == 1
    page.evaluate("""localStorage.setItem('atlas-saved',
      JSON.stringify([0,7,7,58,-1,999,'knapsack',null]))""")
    page.get_by_role("link", name="Saved", exact=True).click()
    expect(page.locator("article")).to_have_count(4)
    assert json.loads(page.evaluate("localStorage.getItem('atlas-saved')")) == [
        "tsp", "set-cover", "hub-location", "knapsack"
    ]
    expect(page.locator('article a[href="/problems/traveling-salesman/"]')).to_have_count(1)
    page.locator('article a[href="/problems/set-cover/"]').click()
    expect(page.locator("h1")).to_have_text("Set Cover")
    page.locator("#bookmark").click()
    page.reload()
    expect(page.locator("#bookmark")).to_have_text("Save")
    slider = page.get_by_role("slider")
    slider.press("ArrowRight")
    expect(slider).to_have_value("47")
    name, payload = download(page, "Instance (.json)")
    assert name == "set-cover.json" and json.loads(payload)["value"] == 47
    for tab in ["Python", "Pyomo", "OR-Tools"]:
        page.get_by_role("button", name=tab, exact=True).click()
        filename, script = download(page, "Script (.py)")
        assert filename == f"set-cover-{tab.lower()}.py" and name in script
        compile(script, filename, "exec")
    page.get_by_role("button", name="Reset example").click()
    expect(slider).to_have_value("46")
    page.get_by_role("link", name="Saved", exact=True).click()
    expect(page.locator("article")).to_have_count(3)
    page.get_by_role("link", name="Algorithms", exact=True).click()
    expect(page.locator("main a[href^='/algorithms/']").first).to_be_visible()
    page.goto(origin + "/pt-br/learning-paths/foundations/")
    expect(page.locator("h1")).to_have_text("Fundamentos de modelagem")
    page.locator("[data-step='0']").check()
    page.locator("nav .language").click()
    expect(page.locator("[data-step='0']")).to_be_checked()
    page.locator("#progress a").click()
    expect(page.locator("h1")).to_have_text("Assignment")
    page.locator("nav .language").click()
    expect(page.locator("h1")).to_have_text("Designação")
    expect(page.locator(".lesson-bar > a")).to_have_text("← Fundamentos de modelagem")
    page.locator("#complete-lesson").check()
    expect(page.locator("#next-lesson a")).to_contain_text("Próxima")
    page.locator(".lesson-bar > a").click()
    expect(page.locator("#progress")).to_contain_text("2 / 5")
    page.goto(origin + "/pt-br/algorithms/simplex/")
    page.locator("#next").click()
    expect(page.locator("#stepNo")).to_contain_text("Etapa 2")
    page.goto(origin + "/pt-br/problem-finder/")
    page.locator(".try").first.click()
    expect(page.locator('#matches a[href^="/pt-br/problems/"]').first).to_be_visible()
    page.goto(origin + "/pt-br/learning-paths/")
    expect(page.locator(".path-card")).to_have_count(9)
    page.locator('.path-card[href="/pt-br/learning-paths/linear/"]').click()
    page.locator('[name=answer0]').fill("14")
    page.locator('[name=answer1]').fill("5")
    page.locator("#course-test button").click()
    expect(page.locator("#course-test [role=status]")).to_have_text("Nota 1 / 2")
    page.locator('[name=answer1]').fill("6,0")
    page.locator("#course-test button").click()
    expect(page.locator("#course-test [role=status]")).to_have_text("Nota 2 / 2")
    page.locator("#progress a").click()
    expect(page.locator("h1")).to_have_text("Laboratório de programação linear")
    expect(page.locator("#lp-solution")).to_contain_text("z* = 14")
    page.locator("#lp-next").click()
    expect(page.locator("#lp-step")).to_contain_text("2 /")
    page.locator("#lp-back").click()
    page.locator("#lp2").press("ArrowRight")
    expect(page.locator("#lp-solution")).to_contain_text("15,333")
    page.locator("#lp-reset").click()
    # Drag the first constraint at (3.5,1) to (3.5,4).
    plot = page.locator("#lp-plot")
    plot.scroll_into_view_if_needed()
    rect = plot.bounding_box()
    scale = rect["width"] / 430
    x = rect["x"] + 119 * scale
    page.mouse.move(x, rect["y"] + 360 * scale)
    page.mouse.down()
    page.mouse.move(x, rect["y"] + 294 * scale, steps=6)
    page.mouse.up()
    expect(page.locator("#lp2")).to_have_value("11")
    expect(page.locator("#lp-solution")).to_contain_text("z* = 18")
    for case, state in [("empty","Inviável"),("open","Ilimitado"),("tie","Múltiplos ótimos")]:
        page.locator(f'[data-case="{case}"]').click()
        expect(page.locator("#lp-solution")).to_contain_text(state)
    page.locator("nav .language").click()
    expect(page.locator("h1")).to_have_text("Linear programming lab")
    expect(page.locator(".lesson-bar > a")).to_have_text("← Linear programming")
    assert not errors, errors
    context.close()
    print(f"Chromium {width}px: navigation, migration, reset and downloads passed")


if __name__ == "__main__":
    root = Path(__file__).resolve().parents[1] / "dist"
    handler = partial(StaticSite, directory=str(root))
    with ThreadingHTTPServer(("127.0.0.1", 0), handler) as server, sync_playwright() as pw:
        threading.Thread(target=server.serve_forever, daemon=True).start()
        try:
            browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM"))
            for width in (1280, 390):
                check(browser, f"http://127.0.0.1:{server.server_port}", width)
            browser.close()
        finally:
            server.shutdown()
