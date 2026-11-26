/**
 * Fetches a URL and returns the parsed JSON.
 * If the response is not ok (status outside 200 to 299), throw an Error with the message:
 *   `Request failed with status ${response.status}`
 */
export async function getJSON(url) {
  // TODO
}

/**
 * Sends `data` as JSON with a POST request and returns the parsed JSON response.
 * - method: 'POST'
 * - headers: { 'Content-Type': 'application/json' }
 * - body: the data as a JSON string
 * Throw the same error as getJSON if the response is not ok.
 */
export async function postJSON(url, data) {
  // TODO
}

/**
 * Builds the Open-Meteo forecast URL for the given coordinates. It must use:
 *   base:                https://api.open-meteo.com/v1/forecast
 *   latitude, longitude: the arguments
 *   current:             temperature_2m,weather_code,wind_speed_10m
 *   temperature_unit:    fahrenheit
 *   wind_speed_unit:     mph
 */
export function buildForecastUrl(latitude, longitude) {
  // TODO
}

/**
 * Searches for cities by name using:
 *   https://geocoding-api.open-meteo.com/v1/search?name=<name>&count=5
 * Returns a simplified array: [{ name, country, region, latitude, longitude }]
 * where region comes from the API's `admin1` field.
 * If the API returns no `results`, return an empty array.
 */
export async function searchCities(name) {
  // TODO
}

/**
 * Gets the current weather for the coordinates (use buildForecastUrl and getJSON).
 * Returns: { temperature, windSpeed, code }
 * from the API's current.temperature_2m, current.wind_speed_10m, and current.weather_code
 */
export async function getCurrentWeather(latitude, longitude) {
  // TODO
}

/**
 * Turns a weather code into words:
 *   0 → 'Clear sky'
 *   1, 2, 3 → 'Partly cloudy'
 *   45, 48 → 'Fog'
 *   51 to 67 → 'Rain'
 *   71 to 77 → 'Snow'
 *   80 to 82 → 'Rain showers'
 *   85, 86 → 'Snow showers'
 *   95 to 99 → 'Thunderstorm'
 *   anything else → 'Unknown'
 */
export function describeWeatherCode(code) {
  // TODO
}
