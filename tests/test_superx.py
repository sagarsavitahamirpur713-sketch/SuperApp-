import os, pytest
from selenium import webdriver
from selenium.webdriver.chrome.options import Options
from selenium.webdriver.common.by import By

BASE_URL = os.getenv("BASE_URL", "http://localhost:8080")
VIEWS = ["dashboard", "smartswitch", "food", "cab", "shopping", "education", "stay", "wallet"]

@pytest.fixture
def driver():
    o = Options()
    for a in ("--headless=new", "--no-sandbox", "--disable-dev-shm-usage", "--window-size=1400,900"):
        o.add_argument(a)
    d = webdriver.Chrome(options=o)
    d.implicitly_wait(5)
    yield d
    d.quit()

def test_title(driver):
    driver.get(BASE_URL)
    assert "SuperX" in driver.title

def test_wallet_balance_visible(driver):
    driver.get(BASE_URL)
    assert driver.find_element(By.ID, "wallet-balance-display").text.strip() != ""

@pytest.mark.parametrize("view", VIEWS)
def test_sidebar_switches_view(driver, view):
    driver.get(BASE_URL)
    driver.find_element(By.CSS_SELECTOR, f'.nav-item[data-view="{view}"] a').click()
    panel = driver.find_element(By.ID, f"view-{view}")
    assert "active" in panel.get_attribute("class")
