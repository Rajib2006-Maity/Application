const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const statusText = document.getElementById("statusText");

const currentWeather = document.getElementById("currentWeather");
const forecastCard = document.getElementById("forecastCard");
const predictionCard = document.getElementById("predictionCard");

const locationName = document.getElementById("locationName");
const currentTemp = document.getElementById("currentTemp");
const currentWind = document.getElementById("currentWind");
const currentCondition = document.getElementById("currentCondition");
const predictionText = document.getElementById("predictionText");
const forecastGrid = document.getElementById("forecastGrid");

const weatherCodeMap = {
  0: "Clear sky",
  1: "Mainly clear",
  2: "Partly cloudy",
  3: "Overcast",
  45: "Fog",
  48: "Rime fog",
  51: "Light drizzle",
  53: "Moderate drizzle",
  55: "Dense drizzle",
  61: "Slight rain",
  63: "Moderate rain",
  65: "Heavy rain",
  71: "Slight snow",
  73: "Moderate snow",
  75: "Heavy snow",
  80: "Rain showers",
  81: "Heavy showers",
  82: "Violent showers",
  95: "Thunderstorm"
};

searchBtn.addEventListener("click", onSearch);
cityInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    onSearch();
  }
});

async function onSearch() {
  const city = cityInput.value.trim();
  if (!city) {
    setStatus("Please enter a city name.");
    return;
  }

  setStatus("Loading weather...");
  hideResults();

  try {
    const location = await fetchLocation(city);
    if (!location) {
      setStatus("City not found. Try another name.");
      return;
    }

    const weather = await fetchWeather(location.latitude, location.longitude);
    renderCurrent(location, weather);
    renderForecast(weather);
    renderPrediction(weather);
    setStatus(`Showing results for ${location.name}.`);
  } catch (error) {
    setStatus(`Error: ${error.message}`);
  }
}

async function fetchLocation(city) {
  const url =
    "https://geocoding-api.open-meteo.com/v1/search?name=" +
    encodeURIComponent(city) +
    "&count=1";
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Unable to fetch location.");
  }
  const data = await response.json();
  return data.results && data.results.length ? data.results[0] : null;
}

async function fetchWeather(lat, lon) {
  const url =
    "https://api.open-meteo.com/v1/forecast?latitude=" +
    lat +
    "&longitude=" +
    lon +
    "&current=temperature_2m,wind_speed_10m,weather_code" +
    "&daily=temperature_2m_max,temperature_2m_min,weather_code" +
    "&timezone=auto";

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Unable to fetch weather.");
  }
  return response.json();
}

function renderCurrent(location, weather) {
  const current = weather.current;
  locationName.textContent = [location.name, location.country].filter(Boolean).join(", ");
  currentTemp.textContent = `${current.temperature_2m} °C`;
  currentWind.textContent = `${current.wind_speed_10m} km/h`;
  currentCondition.textContent = weatherCodeMap[current.weather_code] || "Unknown";
  currentWeather.classList.remove("hidden");
}

function renderForecast(weather) {
  const { time, temperature_2m_max: max, temperature_2m_min: min, weather_code: code } = weather.daily;
  forecastGrid.innerHTML = "";

  for (let i = 0; i < time.length; i += 1) {
    const date = new Date(time[i]);
    const card = document.createElement("article");
    card.className = "forecast-item";
    card.innerHTML = `
      <p><strong>${date.toLocaleDateString()}</strong></p>
      <p>${weatherCodeMap[code[i]] || "Unknown"}</p>
      <p>High: ${max[i]} °C</p>
      <p>Low: ${min[i]} °C</p>
    `;
    forecastGrid.appendChild(card);
  }

  forecastCard.classList.remove("hidden");
}

function renderPrediction(weather) {
  const maxTemps = weather.daily.temperature_2m_max.slice(0, 7);
  const first = average(maxTemps.slice(0, 3));
  const last = average(maxTemps.slice(4, 7));
  const diff = last - first;

  let trend = "stable";
  if (diff > 1) trend = "warming";
  if (diff < -1) trend = "cooling";

  predictionText.textContent =
    `This week looks ${trend}. Average max temperature changes by ${diff.toFixed(1)} °C.`;
  predictionCard.classList.remove("hidden");
}

function average(arr) {
  if (!arr.length) return 0;
  return arr.reduce((sum, value) => sum + value, 0) / arr.length;
}

function setStatus(message) {
  statusText.textContent = message;
}

function hideResults() {
  currentWeather.classList.add("hidden");
  forecastCard.classList.add("hidden");
  predictionCard.classList.add("hidden");
}
