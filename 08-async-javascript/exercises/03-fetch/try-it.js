// Calls the REAL Open-Meteo API using your functions. Run it with:
//   node 08-async-javascript/exercises/03-fetch/try-it.js
// You can pass a city name too:
//   node 08-async-javascript/exercises/03-fetch/try-it.js "New York"

import { searchCities, getCurrentWeather, describeWeatherCode } from './fetch.js';

const query = process.argv[2] ?? 'Chicago';

try {
  const cities = await searchCities(query);
  if (cities.length === 0) {
    console.log(`No city found for "${query}"`);
  } else {
    const city = cities[0];
    const weather = await getCurrentWeather(city.latitude, city.longitude);
    console.log(`${city.name}, ${city.region ?? ''} ${city.country}`);
    console.log(`${weather.temperature}°F, ${describeWeatherCode(weather.code)}, wind ${weather.windSpeed} mph`);
  }
} catch (error) {
  console.error('Something went wrong:', error.message);
}
