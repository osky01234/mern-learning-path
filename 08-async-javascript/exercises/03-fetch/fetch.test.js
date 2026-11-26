import { describe, it, beforeEach, afterEach, mock } from 'node:test';
import assert from 'node:assert/strict';
import {
  getJSON,
  postJSON,
  buildForecastUrl,
  searchCities,
  getCurrentWeather,
  describeWeatherCode,
} from './fetch.js';

// ----- A fake fetch, so the tests run offline and always behave the same -----
const realFetch = globalThis.fetch;
let fakeFetch;

function respondWith(body, status = 200) {
  fakeFetch = mock.fn(async () =>
    new Response(JSON.stringify(body), {
      status,
      headers: { 'Content-Type': 'application/json' },
    }),
  );
  globalThis.fetch = fakeFetch;
}

const calledUrl = () => new URL(String(fakeFetch.mock.calls[0].arguments[0]));

beforeEach(() => respondWith({}));
afterEach(() => {
  globalThis.fetch = realFetch;
});

describe('getJSON(url)', () => {
  it('fetches the URL and returns parsed JSON', async () => {
    respondWith({ hello: 'world' });
    assert.deepEqual(await getJSON('https://example.com/data'), { hello: 'world' });
    assert.equal(String(fakeFetch.mock.calls[0].arguments[0]), 'https://example.com/data');
  });
  it('throws on a 404', async () => {
    respondWith({ error: 'not found' }, 404);
    await assert.rejects(getJSON('https://example.com/missing'), {
      message: 'Request failed with status 404',
    });
  });
  it('throws on a 500', async () => {
    respondWith({}, 500);
    await assert.rejects(getJSON('https://example.com'), {
      message: 'Request failed with status 500',
    });
  });
});

describe('postJSON(url, data)', () => {
  it('sends a POST with a JSON body and headers', async () => {
    respondWith({ id: 1, title: 'Hi' }, 201);
    const result = await postJSON('https://example.com/todos', { title: 'Hi' });
    assert.deepEqual(result, { id: 1, title: 'Hi' });

    const [, options] = fakeFetch.mock.calls[0].arguments;
    assert.equal(options?.method, 'POST');
    assert.equal(options?.headers?.['Content-Type'], 'application/json');
    assert.equal(options?.body, JSON.stringify({ title: 'Hi' }));
  });
  it('throws when the response is not ok', async () => {
    respondWith({}, 400);
    await assert.rejects(postJSON('https://example.com', {}), {
      message: 'Request failed with status 400',
    });
  });
});

describe('buildForecastUrl(latitude, longitude)', () => {
  it('builds the right URL', () => {
    const url = new URL(buildForecastUrl(41.85, -87.65));
    assert.equal(url.origin + url.pathname, 'https://api.open-meteo.com/v1/forecast');
    assert.equal(url.searchParams.get('latitude'), '41.85');
    assert.equal(url.searchParams.get('longitude'), '-87.65');
    assert.equal(url.searchParams.get('current'), 'temperature_2m,weather_code,wind_speed_10m');
    assert.equal(url.searchParams.get('temperature_unit'), 'fahrenheit');
    assert.equal(url.searchParams.get('wind_speed_unit'), 'mph');
  });
});

describe('searchCities(name)', () => {
  const apiResponse = {
    results: [
      {
        id: 4887398,
        name: 'Chicago',
        latitude: 41.85003,
        longitude: -87.65005,
        country: 'United States',
        admin1: 'Illinois',
        population: 2720546,
      },
      {
        id: 999,
        name: 'Chicago Heights',
        latitude: 41.50615,
        longitude: -87.6356,
        country: 'United States',
        admin1: 'Illinois',
      },
    ],
  };

  it('calls the geocoding API with the name and count=5', async () => {
    respondWith(apiResponse);
    await searchCities('Chicago');
    const url = calledUrl();
    assert.equal(url.origin + url.pathname, 'https://geocoding-api.open-meteo.com/v1/search');
    assert.equal(url.searchParams.get('name'), 'Chicago');
    assert.equal(url.searchParams.get('count'), '5');
  });

  it('encodes names with spaces correctly', async () => {
    respondWith(apiResponse);
    await searchCities('New York');
    assert.equal(calledUrl().searchParams.get('name'), 'New York');
  });

  it('returns simplified results', async () => {
    respondWith(apiResponse);
    assert.deepEqual(await searchCities('Chicago'), [
      { name: 'Chicago', country: 'United States', region: 'Illinois', latitude: 41.85003, longitude: -87.65005 },
      { name: 'Chicago Heights', country: 'United States', region: 'Illinois', latitude: 41.50615, longitude: -87.6356 },
    ]);
  });

  it('returns an empty array when there are no results', async () => {
    respondWith({ generationtime_ms: 0.5 }); // the real API leaves out "results" entirely
    assert.deepEqual(await searchCities('asdfghjkl'), []);
  });
});

describe('getCurrentWeather(latitude, longitude)', () => {
  it('returns temperature, wind speed, and code', async () => {
    respondWith({
      latitude: 41.85,
      longitude: -87.65,
      current: { time: '2026-11-25T18:00', interval: 900, temperature_2m: 38.4, weather_code: 3, wind_speed_10m: 12.1 },
    });
    assert.deepEqual(await getCurrentWeather(41.85, -87.65), {
      temperature: 38.4,
      windSpeed: 12.1,
      code: 3,
    });
    assert.equal(calledUrl().searchParams.get('latitude'), '41.85');
  });
  it('throws when the API fails', async () => {
    respondWith({ error: true, reason: 'Bad coordinates' }, 400);
    await assert.rejects(getCurrentWeather(999, 999), { message: 'Request failed with status 400' });
  });
});

describe('describeWeatherCode(code)', () => {
  it('describes each group of codes', () => {
    assert.equal(describeWeatherCode(0), 'Clear sky');
    assert.equal(describeWeatherCode(2), 'Partly cloudy');
    assert.equal(describeWeatherCode(45), 'Fog');
    assert.equal(describeWeatherCode(61), 'Rain');
    assert.equal(describeWeatherCode(51), 'Rain');
    assert.equal(describeWeatherCode(73), 'Snow');
    assert.equal(describeWeatherCode(81), 'Rain showers');
    assert.equal(describeWeatherCode(86), 'Snow showers');
    assert.equal(describeWeatherCode(95), 'Thunderstorm');
  });
  it('returns Unknown for anything else', () => {
    assert.equal(describeWeatherCode(42), 'Unknown');
    assert.equal(describeWeatherCode(100), 'Unknown');
  });
});
