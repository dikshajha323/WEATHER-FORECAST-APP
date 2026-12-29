# WeatherNow — Full-Stack Weather Forecast App

A beginner-friendly project built with HTML, CSS, JavaScript, Node.js, Express and the free Open-Meteo API.

## Features
- Search weather by city name
- Current temperature and feels-like temperature
- Humidity, wind speed and precipitation
- Five-day weather forecast
- Responsive layout for mobile and desktop
- No API key required

## Requirements
Install **Node.js (LTS)** on your computer: https://nodejs.org/

## Run in VS Code
1. Extract the ZIP file.
2. Open the extracted `weather-forecast-app` folder in VS Code.
3. Open Terminal → New Terminal.
4. Run `npm install`
5. Run `npm start`
6. Open `http://localhost:3000` in your browser.

## Project structure
```text
weather-forecast-app/
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
├── package.json
├── server.js
└── README.md
```

## How the API works
1. The browser sends the searched city to the Express backend at `/api/weather`.
2. The backend uses Open-Meteo Geocoding API to find latitude and longitude.
3. The backend requests current conditions and a five-day forecast from Open-Meteo Forecast API.
4. The frontend displays the returned JSON data.

Weather data: https://open-meteo.com/
