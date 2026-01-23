from playwright.sync_api import sync_playwright
import os

def run():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()

        file_path = os.path.abspath("index.html")
        page.goto(f"file://{file_path}")

        # Stop animations
        page.add_style_tag(content="* { animation-duration: 0s !important; transition-duration: 0s !important; }")

        page.click("#startButton")
        page.wait_for_selector(".mood-board.selectable")

        # Focus first element
        page.locator(".mood-board.selectable").first.focus()

        # Take screenshot of the focused element area
        page.screenshot(path="verification_focus.png")

        # Select it
        page.keyboard.press("Enter")
        page.wait_for_timeout(200)

        # Take screenshot of selection
        page.screenshot(path="verification_selected.png")

        browser.close()

if __name__ == "__main__":
    run()
