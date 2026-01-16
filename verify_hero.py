from playwright.sync_api import sync_playwright, expect

def run():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()
        try:
            # Navigate
            page.goto("http://localhost:5173")
            
            # Wait for Hero animation
            page.wait_for_timeout(2000)
            
            # Verify Text
            expect(page.get_by_text("HELLO, I'M")).to_be_visible()
            expect(page.get_by_text("Muhammad Abdullah")).to_be_visible()
            expect(page.get_by_text("FULL STACK DEVELOPER")).to_be_visible()
            
            # Verify Header Logo
            # Use exact text match for "MA"
            expect(page.get_by_role("link", name="MA", exact=True)).to_be_visible()
            
            # Screenshot
            page.screenshot(path="/home/jules/verification/verification.png")
            print("Verification successful, screenshot saved.")
            
        except Exception as e:
            print(f"Verification failed: {e}")
        finally:
            browser.close()

if __name__ == "__main__":
    run()
