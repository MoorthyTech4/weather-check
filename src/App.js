import WeatherProvider from "./context/WeatherContext";
import WeatherPage from "./pages/WeatherPage";

function App() {
  return (
    <WeatherProvider>
      <WeatherPage />
    </WeatherProvider>
  );
}

export default App;