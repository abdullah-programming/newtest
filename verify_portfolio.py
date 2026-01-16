from playwright.sync_api import sync_playwright, expect

def run():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()
        # Ensure viewport is large enough for desktop layout
        page.set_viewport_size({"width": 1280, "height": 800})
        
        try:
            page.goto("http://localhost:5173", timeout=60000)
            
            # Wait for content to load (animations might take a moment)
            page.wait_for_timeout(2000) 
            
            # Verify Main Title
            expect(page.locator('h1').filter(has_text="ABDULLAH")).to_be_visible()
            
            # Verify Sections
            expect(page.get_by_text("Technical Arsenal")).to_be_visible()
            expect(page.get_by_text("Featured Projects")).to_be_visible()
            
            # Take screenshot
            page.screenshot(path="verification.png", full_page=True)
            print("Verification successful, screenshot saved.")
            
        except Exception as e:
            print(f"Verification failed: {e}")
            page.screenshot(path="verification_error.png")
        finally:
            browser.close()

if __name__ == "__main__":
    run()
