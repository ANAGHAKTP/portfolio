from playwright.sync_api import Page, expect, sync_playwright

def test_skip_to_content(page: Page):
    page.goto("http://localhost:3000")
    # Press Tab to focus the first element, which should be our skip link
    page.keyboard.press("Tab")
    skip_link = page.locator("a[href='#main-content']")
    expect(skip_link).to_be_focused()
    expect(skip_link).to_be_visible()
    # Take screenshot of the focused skip link
    page.screenshot(path="/home/jules/verification/skip-link-focused.png")

if __name__ == "__main__":
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()
        try:
            test_skip_to_content(page)
        finally:
            browser.close()
