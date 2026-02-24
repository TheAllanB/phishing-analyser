import requests

try:
    print("Testing POST http://localhost:8000/api/analyze")
    response = requests.post("http://localhost:8000/api/analyze", json={"url": "http://google.com"})
    print(f"Status: {response.status_code}")
    print(f"Headers: {response.headers}")
    print(f"Content: {response.text[:500]}")
except Exception as e:
    print(f"Error: {e}")
