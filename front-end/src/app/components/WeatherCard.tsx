
import { Card } from 'react-bootstrap';
import { Cloud, Droplets, Wind, Eye, Gauge, Thermometer } from 'lucide-react';
import { WeatherData } from '@/services/api';

interface WeatherCardProps {
  weatherData: WeatherData;
}

export function WeatherCard({ weatherData }: WeatherCardProps) {
  const {
    city,
    country,
    temperature,
    feels_like,
    humidity,
    wind_speed,
    pressure,
    visibility,
    description
  } = weatherData;

  // Placeholder icon logic (since we don't have OWM icons anymore)
  // We could use weather_code to pick an icon, but for now I'll use a generic one or simple mapping
  const weatherIcon = "https://cdn-icons-png.flaticon.com/512/4052/4052984.png"; // Generic sun / cloud

  return (
    <Card className="shadow-lg border-0">
      <Card.Body className="p-4">
        <div className="text-center mb-4">
          <h2 className="mb-1">
            {city}, {country}
          </h2>
          <p className="text-muted mb-3">{description}</p>
          <img
            src={weatherIcon}
            alt={description}
            className="mx-auto"
            style={{ width: '150px', height: '150px' }}
          />
          <div className="d-flex justify-content-center align-items-center">
            <h1 style={{ fontSize: '4rem' }} className="mb-0">
              {Math.round(temperature)}°C
            </h1>
          </div>
          <p className="text-muted">
            Feels like {Math.round(feels_like)}°C
          </p>
        </div>

        <div className="row g-3 mt-3">
          <div className="col-6 col-md-4">
            <div className="d-flex align-items-center p-3 bg-light rounded">
              <Thermometer className="me-2 text-primary" size={24} />
              <div>
                <small className="text-muted d-block">Feels Like</small>
                <strong>{Math.round(feels_like)}°C</strong>
              </div>
            </div>
          </div>

          <div className="col-6 col-md-4">
            <div className="d-flex align-items-center p-3 bg-light rounded">
              <Droplets className="me-2 text-primary" size={24} />
              <div>
                <small className="text-muted d-block">Humidity</small>
                <strong>{humidity}%</strong>
              </div>
            </div>
          </div>

          <div className="col-6 col-md-4">
            <div className="d-flex align-items-center p-3 bg-light rounded">
              <Wind className="me-2 text-primary" size={24} />
              <div>
                <small className="text-muted d-block">Wind Speed</small>
                <strong>{wind_speed} m/s</strong>
              </div>
            </div>
          </div>

          <div className="col-6 col-md-4">
            <div className="d-flex align-items-center p-3 bg-light rounded">
              <Gauge className="me-2 text-primary" size={24} />
              <div>
                <small className="text-muted d-block">Pressure</small>
                <strong>{pressure} hPa</strong>
              </div>
            </div>
          </div>

          <div className="col-6 col-md-4">
            <div className="d-flex align-items-center p-3 bg-light rounded">
              <Eye className="me-2 text-primary" size={24} />
              <div>
                <small className="text-muted d-block">Visibility</small>
                <strong>{(visibility / 1000).toFixed(1)} km</strong>
              </div>
            </div>
          </div>

          <div className="col-6 col-md-4">
            <div className="d-flex align-items-center p-3 bg-light rounded">
              <Cloud className="me-2 text-primary" size={24} />
              <div>
                <small className="text-muted d-block">Condition</small>
                <strong>{description}</strong>
              </div>
            </div>
          </div>
        </div>
      </Card.Body>
    </Card>
  );
}
