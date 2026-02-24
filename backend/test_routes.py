import sys
import os

# Add the current directory to sys.path so we can import app
sys.path.append(os.getcwd())

from app.main import app

print("Helper script: Listing registered routes:")
for route in app.routes:
    print(f"Path: {route.path}, Methods: {route.methods}")
