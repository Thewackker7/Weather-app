import { useState } from 'react';
import { Container, Alert } from 'react-bootstrap';
import { WeatherSearch } from '@/app/components/WeatherSearch';
import { WeatherCard } from '@/app/components/WeatherCard';
import { CloudRain } from 'lucide-react';

import { WeatherData } from '@/services/api';

import { weatherService } from '@/services/api';

export default function App() {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchWeather = async (city: string) => {
    setLoading(true);
    setError(null);

    try {
      const data = await weatherService.getWeather(city);
      setWeatherData(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-vh-100 d-flex align-items-center"
      style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        padding: '2rem 0'
      }}
    >
      <Container>
        <div className="text-center mb-5">
          <CloudRain size={64} className="text-white mb-3" />
          <h1 className="display-4 text-white mb-2">Weather App</h1>
          <p className="lead text-white-50">Get real-time weather information for any city</p>
        </div>

        <div className="row justify-content-center">
          <div className="col-12 col-lg-8 col-xl-6">
            <WeatherSearch onSearch={fetchWeather} loading={loading} />

            {error && (
              <Alert
                variant={error.includes('demo data') ? 'info' : 'danger'}
                dismissible
                onClose={() => setError(null)}
                className="shadow-sm"
              >
                {error}
              </Alert>
            )}

            {weatherData && (
              <div className="animate__animated animate__fadeIn">
                <WeatherCard weatherData={weatherData} />
              </div>
            )}

            {!weatherData && !loading && !error && (
              <div className="text-center text-white mt-5">
                <p className="fs-5">Enter a city name to get started</p>
                <p className="text-white-50">
                  Try searching for: Dubai, London, New York, Tokyo, Paris
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="text-center mt-5">
          <div className="bg-white bg-opacity-10 rounded p-4 text-white">
            <h5 className="mb-3">Powered by a Shibu Backend Service</h5>
            <p className="text-white-50">
              Frontend connected to <strong>FastAPI + Django</strong> backend.<br />
              Searches are saved to your local database.
            </p>
          </div>
        </div>
      </Container>
    </div>
  );
}
