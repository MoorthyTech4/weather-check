# Weather Report App

A responsive React app that lets you search for and view real-time weather data for any city, powered by the OpenWeatherMap API.

## Features

- Built with Create React App
- Axios for API requests
- Dedicated `Weather` component managing all weather logic (search input, API calls, state, error handling)
- Semantic HTML layout (`header`, `main`, `footer`, `section`, `article`)
- Responsive design using Flexbox, CSS Grid, and media queries (mobile, tablet, desktop)
- Graceful error handling for invalid city names, bad API keys, and network failures

## Project structure

```
weather-app/
├── public/
├── src/
│   ├── components/
│   │   ├── Weather.js      # All weather search/display logic + hooks
│   │   └── Weather.css     # Responsive styling for the weather card
│   ├── App.js               # Page layout/shell
│   ├── App.css
│   ├── index.js
│   └── index.css
├── .env.example
└── package.json
```

## Setup

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Get a free OpenWeatherMap API key**

   - Go to https://openweathermap.org/api
   - Sign up for a free account
   - Navigate to the "API keys" tab in your account
   - Copy your default key (it may take a few minutes to activate)

3. **Add your API key**

   Copy `.env.example` to `.env` in the project root and paste in your key:

   ```bash
   cp .env.example .env
   ```

   ```
   REACT_APP_WEATHER_API_KEY=your_actual_api_key_here
   ```

   Alternatively, paste the key directly into `src/components/Weather.js`, replacing `YOUR_API_KEY_HERE`.

   > Note: any environment variable used by Create React App in the browser must start with `REACT_APP_`, and you must restart `npm start` after editing `.env`.

4. **Run the app**

   ```bash
   npm start
   ```

   Open http://localhost:3000 in your browser.

## How it works

- The user types a city name into the textbox and clicks Search (or presses Enter).
- `Weather.js` builds the API URL dynamically using a template literal:
  `${BASE_URL}?q=${city}&units=metric&appid=${API_KEY}`
- Axios sends a GET request to OpenWeatherMap.
- The response is stored in state via `useState` and rendered: city name, temperature, condition, icon, feels-like, humidity, wind speed, and pressure.
- If the city isn't found (404), the API key is invalid (401), or the network request fails entirely, a friendly error message is shown instead of breaking the UI.

## Build for production

```bash
npm run build
```

This creates an optimized build in the `build/` folder, ready to deploy to any static host (Netlify, Vercel, GitHub Pages, etc).
