const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, "public")));

app.get("/api/weather", async (req, res) => {
  try {
    const city = (req.query.city || "").trim();
    if (!city) return res.status(400).json({ error: "Please enter a city name." });

    // Find the city's latitude and longitude using Open-Meteo geocoding.
    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;
    const geoResponse = await fetch(geoUrl);
    if (!geoResponse.ok) throw new Error("Could not reach the location service.");
    const geoData = await geoResponse.json();

    if (!geoData.results || geoData.results.length === 0) {
      return res.status(404).json({ error: "City not found. Check the spelling and try again." });
    }

    const place = geoData.results[0];
    const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=5`;
    const weatherResponse = await fetch(weatherUrl);
    if (!weatherResponse.ok) throw new Error("Could not fetch weather data.");
    const weather = await weatherResponse.json();

    res.json({
      location: {
        name: place.name,
        country: place.country || "",
        admin1: place.admin1 || ""
      },
      current: weather.current,
      daily: weather.daily
    });
  } catch (error) {
    res.status(500).json({ error: error.message || "Something went wrong." });
  }
});

app.listen(PORT, () => {
  console.log(`Weather app running at http://localhost:${PORT}`);
});
