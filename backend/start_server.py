
import os
import django
from django.core.asgi import get_asgi_application
from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from fastapi.middleware.cors import CORSMiddleware

# 1. Initialize Django
os.environ.setdefault("DJANGO_SETTINGS_MODULE", "weather_bck.settings")
django.setup()

# 2. Get Django ASGI app
django_app = get_asgi_application()

# 3. Create FastAPI app
app = FastAPI(title="Weather API", description="Hybrid Django + FastAPI Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all origins for dev; restrict in prod
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 4. Define FastAPI routes (Example)
@app.get("/api/health")
def health_check():
    return {"status": "ok", "service": "fastapi"}

from api.weather_service import fetch_and_save_weather

@app.get("/api/weather/{city}")
async def get_weather_endpoint(city: str):
    result = await fetch_and_save_weather(city)
    return result

# 5. Mount Django app

# Mount at root to catch all other requests (Admin, etc.)
# Note: In a real production scenario with high traffic, you might want to split them,
# but for a monolithic feel, this works well.
app.mount("/", django_app)
