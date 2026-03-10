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
time.sleep(3)

# Service section
driver.execute_script('window.scrollTo(0, 7500)')
time.sleep(1)
driver.save_screenshot('/home/ubuntu/feelings/screenshot_service2.png')

# Flow section
driver.execute_script('window.scrollTo(0, 9500)')
time.sleep(1)
driver.save_screenshot('/home/ubuntu/feelings/screenshot_flow.png')

# Production section
driver.execute_script('window.scrollTo(0, 12000)')
time.sleep(1)
driver.save_screenshot('/home/ubuntu/feelings/screenshot_production.png')

# Footer
driver.execute_script('window.scrollTo(0, 15000)')
time.sleep(1)
driver.save_screenshot('/home/ubuntu/feelings/screenshot_footer.png')

driver.quit()
print("More screenshots saved!")
