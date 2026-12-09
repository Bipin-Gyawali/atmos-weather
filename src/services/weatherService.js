const weatherDescriptions = {
  0: 'Clear sky',
  1: 'Mainly clear',
  2: 'Partly cloudy',
  3: 'Overcast',
  45: 'Fog',
  48: 'Depositing rime fog',
  51: 'Light drizzle',
  53: 'Moderate drizzle',
  55: 'Dense drizzle',
  61: 'Slight rain',
  63: 'Moderate rain',
  65: 'Heavy rain',
  71: 'Slight snow',
  73: 'Moderate snow',
  75: 'Heavy snow',
  80: 'Rain showers',
  81: 'Moderate rain showers',
  82: 'Heavy rain showers',
  95: 'Thunderstorm',
  96: 'Thunderstorm with hail',
  99: 'Heavy thunderstorm',
};

export async function getWeatherByCity(city, signal) {
  const locationResponse = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`,
    { signal }
  );

  if (!locationResponse.ok) {
    throw new Error('Unable to find the selected city.');
  }

  const locationData = await locationResponse.json();

  if (!locationData.results?.length) {
    throw new Error('City not found. Please select another city.');
  }

  const location = locationData.results[0];

  const weatherResponse = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m&daily=sunrise,sunset&timezone=auto`,
    { signal }
  );

  if (!weatherResponse.ok) {
    throw new Error('Unable to retrieve weather information.');
  }

  const weatherData = await weatherResponse.json();
  const current = weatherData.current;

  return {
    city: location.name,
    country: location.country,
    temperature: current.temperature_2m,
    feelsLike: current.apparent_temperature,
    humidity: current.relative_humidity_2m,
    windSpeed: current.wind_speed_10m,
    condition:
      weatherDescriptions[current.weather_code] || 'Unknown conditions',
    isDay: current.is_day,
    sunrise: weatherData.daily.sunrise[0],
    sunset: weatherData.daily.sunset[0],
    updatedAt: current.time,
  };
}