# 🛠️ Project: Weather App

Search for any city in the world and see its live weather. This combines everything so far: HTML, CSS, DOM, events, and async JavaScript with a real API.

`app.js` already **imports the functions you wrote** in [exercise 03](../exercises/03-fetch/). Real developers reuse their code like this all the time. Finish that exercise first!

> ⚠️ Because `app.js` uses `import`, the page must be opened through a server, not by double-clicking the file. Use **Live Preview** in VS Code (right-click `index.html` → Show Preview, or open the URL it gives you in your browser).

## Requirements

### Core
- [ ] Type a city name and submit the form to search
- [ ] Show **"Searching..."** while waiting
- [ ] If no cities match, show "No cities found for ___"
- [ ] Show the matching cities as a list of buttons, e.g. "Springfield, Illinois, United States". There are many Springfields!
- [ ] Clicking a city loads its weather and shows a card with:
  - City name and region/country
  - Temperature (rounded, e.g. "38°F")
  - Description from `describeWeatherCode` (e.g. "Partly cloudy") and a matching emoji
  - Wind speed
- [ ] Show **"Loading weather..."** while the weather loads
- [ ] If anything fails (try turning off your Wi-Fi!), show a friendly error message instead of breaking
- [ ] Remember the last city you viewed in localStorage, and load its weather automatically next time

### Bonus 🌟
- [ ] A 7-day forecast (add `daily=temperature_2m_max,temperature_2m_min,weather_code&timezone=auto` to the forecast URL; look at the [docs](https://open-meteo.com/en/docs))
- [ ] A °F / °C toggle
- [ ] A "Use my location" button using `navigator.geolocation.getCurrentPosition`
- [ ] Change the page background based on the weather (sunny, rainy, snowy...)
- [ ] Debounced search-as-you-type

## Emoji ideas
☀️ clear · ⛅ partly cloudy · 🌫️ fog · 🌧️ rain · 🌨️ snow · 🌦️ showers · ⛈️ thunderstorm · 🌡️ unknown
