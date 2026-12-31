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
