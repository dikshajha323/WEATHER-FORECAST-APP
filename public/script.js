const form = document.getElementById("search-form");
const cityInput = document.getElementById("city-input");
const message = document.getElementById("message");
const weatherSection = document.getElementById("weather-section");

const weatherCodes = {
  0: ["Clear sky", "☀️"], 1: ["Mainly clear", "🌤️"], 2: ["Partly cloudy", "⛅"],
  3: ["Overcast", "☁️"], 45: ["Fog", "🌫️"], 48: ["Rime fog", "🌫️"],
  51: ["Light drizzle", "🌦️"], 53: ["Drizzle", "🌦️"], 55: ["Heavy drizzle", "🌧️"],
  61: ["Light rain", "🌦️"], 63: ["Rain", "🌧️"], 65: ["Heavy rain", "🌧️"],
  71: ["Light snow", "🌨️"], 73: ["Snow", "❄️"], 75: ["Heavy snow", "❄️"],
  80: ["Rain showers", "🌦️"], 81: ["Rain showers", "🌧️"], 82: ["Heavy showers", "⛈️"],
  95: ["Thunderstorm", "⛈️"], 96: ["Thunderstorm with hail", "⛈️"], 99: ["Thunderstorm with hail", "⛈️"]
};
function describe(code) { return weatherCodes[code] || ["Weather conditions", "🌡️"]; }
function dayName(dateString, index) {
  if (index === 0) return "Today";
  return new Date(dateString + "T12:00:00").toLocaleDateString("en", { weekday: "short" });
}
function showMessage(text, isError = false) {
  message.textContent = text;
  message.classList.toggle("error", isError);
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const city = cityInput.value.trim();
  if (!city) return;
  showMessage("Finding the latest forecast...");
  weatherSection.classList.add("hidden");

  try {
    const response = await fetch(`/api/weather?city=${encodeURIComponent(city)}`);
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Unable to load weather.");
    renderWeather(data);
    showMessage(`Showing weather for ${data.location.name}.`);
  } catch (error) {
    showMessage(error.message, true);
  }
});

function renderWeather(data) {
  const { current, daily, location } = data;
  const [condition, icon] = describe(current.weather_code);
  document.getElementById("location-name").textContent =
    [location.name, location.admin1, location.country].filter(Boolean).join(", ");
  document.getElementById("current-icon").textContent = icon;
  document.getElementById("temperature").textContent = `${Math.round(current.temperature_2m)}°`;
  document.getElementById("condition").textContent = condition;
  document.getElementById("feels-like").textContent = `${Math.round(current.apparent_temperature)}°C`;
  document.getElementById("humidity").textContent = `${current.relative_humidity_2m}%`;
  document.getElementById("wind").textContent = `${Math.round(current.wind_speed_10m)} km/h`;
  document.getElementById("rain").textContent = `${current.precipitation} mm`;

  const forecast = document.getElementById("forecast");
  forecast.innerHTML = "";
  daily.time.forEach((date, index) => {
    const [dayCondition, dayIcon] = describe(daily.weather_code[index]);
    const card = document.createElement("article");
    card.className = "day-card";
    card.innerHTML = `
      <div class="day-name">${dayName(date, index)}</div>
      <div class="day-icon">${dayIcon}</div>
      <div class="day-condition">${dayCondition}</div>
      <div class="day-temps">${Math.round(daily.temperature_2m_max[index])}° <span>${Math.round(daily.temperature_2m_min[index])}°</span></div>
    `;
    forecast.appendChild(card);
  });
  weatherSection.classList.remove("hidden");
}

cityInput.value = "Delhi";
