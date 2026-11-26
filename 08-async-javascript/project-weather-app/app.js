// Reusing the functions you wrote in exercise 03!
import { searchCities, getCurrentWeather, describeWeatherCode } from '../exercises/03-fetch/fetch.js';

const form = document.querySelector('#search-form');
const input = document.querySelector('#city-input');
const statusEl = document.querySelector('#status');
const results = document.querySelector('#results');
const weatherEl = document.querySelector('#weather');

// TODO: a helper to show a status message (and an "error" style when it's an error)

// TODO: form submit → show "Searching...", call searchCities, then render the results as buttons
//       (store each city's data on its button, e.g. with data-* attributes or by keeping the array)

// TODO: clicking a result button → show "Loading weather...", call getCurrentWeather,
//       then render the weather card. Save the city to localStorage.

// TODO: handle errors with try/catch and show a friendly message

// TODO: on page load, if a city is saved in localStorage, load its weather
