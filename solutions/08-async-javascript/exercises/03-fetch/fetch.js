export async function getJSON(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }
  return response.json();
}

export async function postJSON(url, data) {
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }
  return response.json();
}

export function buildForecastUrl(latitude, longitude) {
  const params = new URLSearchParams({
    latitude,
    longitude,
    current: 'temperature_2m,weather_code,wind_speed_10m',
    temperature_unit: 'fahrenheit',
    wind_speed_unit: 'mph',
  });
  return `https://api.open-meteo.com/v1/forecast?${params}`;
}

export async function searchCities(name) {
  const params = new URLSearchParams({ name, count: 5 });
  const data = await getJSON(`https://geocoding-api.open-meteo.com/v1/search?${params}`);
  return (data.results ?? []).map((city) => ({
    name: city.name,
    country: city.country,
    region: city.admin1,
    latitude: city.latitude,
    longitude: city.longitude,
  }));
}

export async function getCurrentWeather(latitude, longitude) {
  const data = await getJSON(buildForecastUrl(latitude, longitude));
  return {
    temperature: data.current.temperature_2m,
    windSpeed: data.current.wind_speed_10m,
    code: data.current.weather_code,
  };
}

export function describeWeatherCode(code) {
  if (code === 0) return 'Clear sky';
  if (code >= 1 && code <= 3) return 'Partly cloudy';
  if (code === 45 || code === 48) return 'Fog';
  if (code >= 51 && code <= 67) return 'Rain';
  if (code >= 71 && code <= 77) return 'Snow';
  if (code >= 80 && code <= 82) return 'Rain showers';
  if (code === 85 || code === 86) return 'Snow showers';
  if (code >= 95 && code <= 99) return 'Thunderstorm';
  return 'Unknown';
}
