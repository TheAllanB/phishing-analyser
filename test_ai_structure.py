import requests
import time
import json

print("Waiting for servers...")
time.sleep(5)

BASE_URL = "http://127.0.0.1:8000"

def test_endpoint(path, method="GET", payload=None):
    url = f"{BASE_URL}{path}"
    try:
        print(f"Testing {method} {url}...")
        if method == "POST":
            response = requests.post(url, json=payload)
        else:
            response = requests.get(url)
        
        print(f"Status Code: {response.status_code}")
        if response.status_code == 200:
             print("Success")
        else:
             print(f"Response: {response.text[:200]}")
        return response
    except Exception as e:
        print(f"Failed to connect: {e}")
        return None

test_endpoint("/")
