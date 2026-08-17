from playwright.sync_api import Page, expect, sync_playwright

def test_skip_link(page: Page):
  # 1. Arrange: Go to the homepage.
  page.goto("http://localhost:3000")

  # 2. Act: Press Tab to focus the skip link
  page.keyboard.press("Tab")

  # 3. Assert: Confirm the skip link is focused
  skip_link = page.get_by_role("link", name="Skip to content")
  expect(skip_link).to_be_focused()

  # 4. Screenshot: Capture the final result for visual verification.
  page.screenshot(path="./verification/screenshot.png")

if __name__ == "__main__":
  with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    page = browser.new_page()
    try:
      test_skip_link(page)
    finally:
      browser.close()
