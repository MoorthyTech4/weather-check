# React Weather App

A simple weather application built with React that lets users search for any city and view real-time weather data using the OpenWeatherMap API.

## Features

- Search weather by city name
- Displays current temperature, weather conditions, and other metrics (in metric units)
- Error handling for invalid city names, bad API keys, and network issues
- Loading state while fetching data
- Centralized state management using React Context (`WeatherContext` / `WeatherProvider`)
- Responsive design built with Flexbox, Grid, and media queries

## Tech Stack

- **React** – UI library
- **Axios** – for making HTTP requests to the OpenWeatherMap API
- **React Context API** – for sharing weather state across components
- **CSS** (Flexbox + Grid) – for responsive layout, no utility frameworks

## Usage

1. Type a city name into the search input
2. Submit the form (press Enter or click the search button)
3. View the current weather details for that city
4. If the city isn't found or there's an API/network issue, an error message will display instead

## Error Handling

The app handles several failure cases gracefully:
- Empty search input
- City not found (404)
- Invalid API key (401)
- No response from server (network issues)
- Unexpected/unknown errors