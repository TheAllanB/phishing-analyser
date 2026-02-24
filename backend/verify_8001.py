import requests
import json

try:
    print("Testing POST http://localhost:8001/api/analyze")
    response = requests.post("http://localhost:8001/api/analyze", json={"url": "http://google.com"})
    print(f"Status: {response.status_code}")
    if response.status_code == 200:
        print("Success! Response is valid JSON.")
        data = response.json()
        print(f"Verdict: {data.get('verdict')}")
    else:
        print(f"Error Status: {response.status_code}")
        print(f"Content: {response.text[:200]}")
except Exception as e:
    print(f"Connection Failed: {e}")
