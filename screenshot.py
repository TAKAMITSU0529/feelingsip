from selenium import webdriver
from selenium.webdriver.chrome.options import Options
import time

options = Options()
options.add_argument('--headless')
options.add_argument('--no-sandbox')
options.add_argument('--disable-dev-shm-usage')
options.add_argument('--window-size=1440,900')

driver = webdriver.Chrome(options=options)
driver.get('http://localhost:8080/')
time.sleep(3)  # Wait for loading screen to finish

# Take screenshot
driver.save_screenshot('/home/ubuntu/feelings/screenshot_hero.png')
print(f"Page title: {driver.title}")
print(f"Page height: {driver.execute_script('return document.body.scrollHeight')}")

# Scroll down and take more screenshots
driver.execute_script('window.scrollTo(0, 900)')
time.sleep(1)
driver.save_screenshot('/home/ubuntu/feelings/screenshot_concept.png')

driver.execute_script('window.scrollTo(0, 2500)')
time.sleep(1)
driver.save_screenshot('/home/ubuntu/feelings/screenshot_what.png')

driver.execute_script('window.scrollTo(0, 5000)')
time.sleep(1)
driver.save_screenshot('/home/ubuntu/feelings/screenshot_service.png')

driver.quit()
print("Screenshots saved!")
