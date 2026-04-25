# Weather Prediction App

A simple weather prediction web app built with HTML, CSS, and JavaScript.

## Features

- Search weather by city name
- Current weather details
- 7-day forecast
- Basic week trend prediction (warming, cooling, stable)
- No API key needed (uses Open-Meteo APIs)

## Run

1. Open `index.html` in your browser.
2. Enter a city name and click **Search**.

## Convert to Mobile App (Android)

This project is now configured with Capacitor.

1. Install dependencies:
   - `npm install`
2. Sync web files into mobile project:
   - `npm run mobile:sync`
3. Open Android Studio project:
   - `npm run mobile:open:android`
4. In Android Studio, click **Run** on an emulator or connected device.

Note: After any change in `index.html`, `app.js`, or `style.css`, run `npm run mobile:sync` again.

## APIs Used

- Geocoding: `https://geocoding-api.open-meteo.com`
- Forecast: `https://api.open-meteo.com`
