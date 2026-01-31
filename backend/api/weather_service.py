
import httpx
from asgiref.sync import sync_to_async
from .models import SearchHistory

# Open-Meteo URLs
GEOCODING_URL = "https://geocoding-api.open-meteo.com/v1/search"
WEATHER_URL = "https://api.open-meteo.com/v1/forecast"

async def get_coordinates(city: str):
    async with httpx.AsyncClient() as client:
        # Added count=1 to get best match
        response = await client.get(GEOCODING_URL, params={"name": city, "count": 1, "language": "en", "format": "json"})
        data = response.json()
        
    if not data.get("results"):
        return None
    
    result = data["results"][0]
    return result["latitude"], result["longitude"], result["name"], result.get("country", "")

async def get_weather(lat: float, long: float):
    # Fetching more detailed current weather data to match frontend requirements
    params = {
        "latitude": lat,
        "longitude": long,
        "current": "temperature_2m,relative_humidity_2m,apparent_temperature,pressure_msl,surface_pressure,wind_speed_10m,weather_code,visibility",
        "wind_speed_unit": "ms",
        "timezone": "auto" # Important for correct daily aggregations if we add them later
    }
    async with httpx.AsyncClient() as client:
        response = await client.get(WEATHER_URL, params=params)
        data = response.json()
        
    return data.get("current", {})

@sync_to_async
def save_search_history(city, temp, desc):
    SearchHistory.objects.create(city=city, temperature=temp, description=desc)

async def fetch_and_save_weather(city: str):
    # 1. Geocoding
    coords = await get_coordinates(city)
    if not coords:
        return {"error": "City not found"}
    
    lat, long, name, country = coords
    
    # 2. Weather
    weather = await get_weather(lat, long)
    if not weather:
        return {"error": "Weather data unavailable"}
    
    # Extract data
    temp = weather.get("temperature_2m")
    feels_like = weather.get("apparent_temperature")
    humidity = weather.get("relative_humidity_2m")
    wind_speed = weather.get("wind_speed_10m")
    pressure = weather.get("surface_pressure")
    weather_code = weather.get("weather_code")
    visibility = weather.get("visibility", 10000) # Default if missing
    
    # Map weather code to description (Basic mapping)
    # WMO Weather interpretation codes (WW)
    weather_descriptions = {
        0: "Clear sky",
        1: "Mainly clear", 2: "Partly cloudy", 3: "Overcast",
        45: "Fog", 48: "Depositing rime fog",
        51: "Light drizzle", 53: "Moderate drizzle", 55: "Dense drizzle",
        61: "Slight rain", 63: "Moderate rain", 65: "Heavy rain",
        80: "Slight rain showers", 81: "Moderate rain showers", 82: "Violent rain showers",
        # ... add more as needed
    }
    description = weather_descriptions.get(weather_code, f"Code: {weather_code}")
    
    # 3. Save to DB (Only basic info for now, as per model)
    await save_search_history(name, temp, description)
    
    return {
        "city": name,
        "country": country,
        "temperature": temp,
        "feels_like": feels_like,
        "humidity": humidity,
        "wind_speed": wind_speed,
        "pressure": pressure,
        "visibility": visibility,
        "description": description,
        "weather_code": weather_code,
        "latitude": lat,
        "longitude": long
    }
