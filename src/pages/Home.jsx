import { useState } from 'react';
import {
  Sun,
  CloudSun,
  Cloud,
  CloudRain,
  CloudFog,
  CloudSnow,
  CloudLightning,
  Droplets,
  Wind,
  Thermometer,
  Sunrise,
  Sunset,
  MapPin,
  RefreshCw,
} from 'lucide-react';

import useWeather from '../hooks/useWeather';
import useLocalStorage from '../hooks/useLocalStorage';

const cities = [
  'Kathmandu',
  'London',
  'New York',
  'Tokyo',
  'Sydney',
  'Paris',
  'Dubai',
];

function getWeatherIcon(condition) {
  const text = condition.toLowerCase();

  if (text.includes('thunder')) return CloudLightning;
  if (text.includes('snow')) return CloudSnow;
  if (text.includes('rain') || text.includes('drizzle')) return CloudRain;
  if (text.includes('fog')) return CloudFog;
  if (text.includes('cloud') || text.includes('overcast')) return Cloud;

  return Sun;
}

function formatTime(dateString) {
  return new Date(dateString).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });
}

function Home() {
  const [selectedCity, setSelectedCity] = useState('Kathmandu');
  const [unit, setUnit] = useLocalStorage('atmos-temperature-unit', 'C');

  const { weather, loading, error } = useWeather(selectedCity);

  const convertTemperature = (temperature) => {
    if (unit === 'F') {
      return (temperature * 9) / 5 + 32;
    }

    return temperature;
  };

  const temperature = (value) =>
    `${Math.round(convertTemperature(value))}°`;

  const WeatherIcon = weather
    ? getWeatherIcon(weather.condition)
    : CloudSun;

  return (
    <div className="dashboard">
      <div className="dashboard-heading">
        <div>
          <span className="eyebrow">WEATHER OVERVIEW</span>
          <h1>Your weather, beautifully presented.</h1>
          <p>Explore current weather conditions around the world.</p>
        </div>

        <div className="dashboard-controls">
          <div className="city-selector">
            <MapPin size={18} />
            <select
              value={selectedCity}
              onChange={(event) => setSelectedCity(event.target.value)}
              aria-label="Select a city"
            >
              {cities.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </div>

          <button
            className="unit-toggle"
            onClick={() => setUnit(unit === 'C' ? 'F' : 'C')}
            aria-label="Change temperature unit"
          >
            °{unit === 'C' ? 'C' : 'F'}
          </button>
        </div>
      </div>

      {loading && (
        <div className="weather-message">
          <RefreshCw className="loading-icon" size={24} />
          <p>Getting the latest weather information...</p>
        </div>
      )}

      {error && (
        <div className="weather-message error-message">
          <p>{error}</p>
        </div>
      )}

      {weather && !loading && (
        <>
          <section className="weather-hero">
            <div className="weather-hero-content">
              <div className="weather-location">
                <MapPin size={16} />
                <span>
                  {weather.city}, {weather.country}
                </span>
              </div>

              <p className="weather-date">CURRENT WEATHER</p>

              <div className="temperature-display">
                <h2>{temperature(weather.temperature)}</h2>
                <WeatherIcon size={76} strokeWidth={1.3} />
              </div>

              <h3>{weather.condition}</h3>

              <p className="weather-description">
                Feels like {temperature(weather.feelsLike)}
              </p>
            </div>

            <div className="hero-decoration">
              <div className="sun-glow"></div>
              <WeatherIcon size={190} strokeWidth={0.8} />
            </div>

            <div className="hero-bottom">
              <span>
                <Thermometer size={17} />
                {weather.isDay ? 'Daytime' : 'Nighttime'}
              </span>

              <span>
                <RefreshCw size={15} />
                Updated: {formatTime(weather.updatedAt)}
              </span>
            </div>
          </section>

          <section className="weather-details">
            <div className="section-heading">
              <div>
                <h2>Today's highlights</h2>
                <p>Important weather information at a glance.</p>
              </div>
            </div>

            <div className="weather-stats">
              <div className="stat-card">
                <div className="stat-icon humidity-icon">
                  <Droplets size={22} />
                </div>
                <p>Humidity</p>
                <h3>{weather.humidity}<span>%</span></h3>
                <small>Relative humidity</small>
              </div>

              <div className="stat-card">
                <div className="stat-icon wind-icon">
                  <Wind size={22} />
                </div>
                <p>Wind Speed</p>
                <h3>{weather.windSpeed} <span>km/h</span></h3>
                <small>Current wind speed</small>
              </div>

              <div className="stat-card">
                <div className="stat-icon sunrise-icon">
                  <Sunrise size={22} />
                </div>
                <p>Sunrise</p>
                <h3>{formatTime(weather.sunrise)}</h3>
                <small>Local sunrise time</small>
              </div>

              <div className="stat-card">
                <div className="stat-icon sunset-icon">
                  <Sunset size={22} />
                </div>
                <p>Sunset</p>
                <h3>{formatTime(weather.sunset)}</h3>
                <small>Local sunset time</small>
              </div>
            </div>
          </section>

          <section className="dashboard-note">
            <CloudSun size={22} />
            <div>
              <h3>Stay ahead of the weather</h3>
              <p>
                Live weather information powered by Open-Meteo.
              </p>
            </div>
          </section>
        </>
      )}
    </div>
  );
}

export default Home;