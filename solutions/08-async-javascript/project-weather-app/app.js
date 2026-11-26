import { searchCities, getCurrentWeather, describeWeatherCode } from '../exercises/03-fetch/fetch.js';

const form = document.querySelector('#search-form');
const input = document.querySelector('#city-input');
const statusEl = document.querySelector('#status');
const results = document.querySelector('#results');
const weatherEl = document.querySelector('#weather');

const EMOJI = {
  'Clear sky': '☀️',
  'Partly cloudy': '⛅',
  Fog: '🌫️',
  Rain: '🌧️',
  Snow: '🌨️',
  'Rain showers': '🌦️',
  'Snow showers': '🌨️',
  Thunderstorm: '⛈️',
};

let foundCities = [];

function setStatus(message, isError = false) {
  statusEl.textContent = message;
  statusEl.classList.toggle('error', isError);
}

function placeLabel(city) {
  return [city.region, city.country].filter(Boolean).join(', ');
}

function renderResults() {
  results.replaceChildren(
    ...foundCities.map((city, index) => {
      const li = document.createElement('li');
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.index = index;
      button.textContent = `${city.name}, ${placeLabel(city)}`;
      li.append(button);
      return li;
    }),
  );
}

function renderWeather(city, weather) {
  const description = describeWeatherCode(weather.code);

  const make = (tag, className, text) => {
    const el = document.createElement(tag);
    el.className = className;
    el.textContent = text;
    return el;
  };

  weatherEl.replaceChildren(
    make('p', 'emoji', EMOJI[description] ?? '🌡️'),
    make('h2', 'city', city.name),
    make('p', 'place', placeLabel(city)),
    make('p', 'temp', `${Math.round(weather.temperature)}°F`),
    make('p', 'description', description),
    make('p', 'wind', `Wind: ${Math.round(weather.windSpeed)} mph`),
  );
  weatherEl.classList.remove('hidden');
}

async function loadWeather(city) {
  setStatus('Loading weather...');
  try {
    const weather = await getCurrentWeather(city.latitude, city.longitude);
    renderWeather(city, weather);
    localStorage.setItem('lastCity', JSON.stringify(city));
    setStatus('');
  } catch (error) {
    setStatus(`Couldn't load the weather. Check your connection and try again. (${error.message})`, true);
  }
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const query = input.value.trim();
  if (!query) return;

  results.replaceChildren();
  setStatus('Searching...');

  try {
    foundCities = await searchCities(query);
    if (foundCities.length === 0) {
      setStatus(`No cities found for "${query}"`);
      return;
    }
    setStatus(`Pick a city (${foundCities.length} found):`);
    renderResults();
  } catch (error) {
    setStatus(`Search failed. Check your connection and try again. (${error.message})`, true);
  }
});

results.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button) return;
  const city = foundCities[Number(button.dataset.index)];
  results.replaceChildren();
  loadWeather(city);
});

const saved = localStorage.getItem('lastCity');
if (saved) {
  loadWeather(JSON.parse(saved));
}
