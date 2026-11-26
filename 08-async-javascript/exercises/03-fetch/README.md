# 03 · Fetch

Write the functions for a weather app that talks to the real, free [Open-Meteo API](https://open-meteo.com). No API key needed! You'll use these exact functions in the weather app project next.

```bash
npm run check -- 08-async-javascript/exercises/03-fetch
```

The tests replace `fetch` with a fake one, so they run offline. But your code will work against the real API too.

## Try the real API first

Open these in your browser to see what the data looks like:

- City search: https://geocoding-api.open-meteo.com/v1/search?name=Chicago&count=5
- Weather: https://api.open-meteo.com/v1/forecast?latitude=41.85&longitude=-87.65&current=temperature_2m,weather_code,wind_speed_10m&temperature_unit=fahrenheit

Notice: when the city search finds nothing, the response has **no `results` key at all**. Try `name=asdfghjkl`.

## Try your code for real

Once the tests pass, run `node 08-async-javascript/exercises/03-fetch/try-it.js` to call the real API from your terminal.

## Tips

- `fetch` doesn't throw on 404/500. Check `response.ok`!
- Build query strings with `new URLSearchParams({ ... })`. It handles spaces and special characters for you.
