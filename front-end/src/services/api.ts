
const API_BASE_URL = 'http://127.0.0.1:8000'; // Make sure your backend runs on this port

export interface WeatherData {
    city: string;
    country: string;
    temperature: number;
    feels_like: number;
    humidity: number;
    wind_speed: number;
    pressure: number;
    visibility: number;
    description: string;
    weather_code: number;
    latitude: number;
    longitude: number;
}

export const weatherService = {
    async getWeather(city: string): Promise<WeatherData> {
        const response = await fetch(`${API_BASE_URL}/api/weather/${city}`);

        if (!response.ok) {
            if (response.status === 404) {
                throw new Error('City not found');
            }
            throw new Error('Failed to fetch weather data');
        }

        return response.json();
    }
};
