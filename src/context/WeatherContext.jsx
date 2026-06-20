// import { createContext, useState } from "react";
// import axios from "axios";

// const API_KEY = "f6dec7e3f27cb4b62420156093fbc404";
// const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

// const WeatherContext = createContext();

// const WeatherProvider = ({ children }) => {
//   const [city, setCity] = useState("");
//   const [weatherData, setWeatherData] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const fetchWeather = async (cityName) => {
//     if (!cityName.trim()) {
//       setError("Please enter a city name.");
//       return;
//     }

//     setLoading(true);
//     setError("");

//     // Dynamic API URL built using template literals with the user's input
//     const url = `${BASE_URL}?q=${encodeURIComponent(cityName)}&units=metric&appid=${API_KEY}`;

//     try {
//       const response = await axios.get(url);
//       setWeatherData(response.data);
//     } catch (err) {
//       setWeatherData(null);

//       if (err.response) {
//         if (err.response.status === 404) {
//           setError(`City "${cityName}" was not found. Please check the spelling and try again.`);
//         } else if (err.response.status === 401) {
//           setError("Invalid API key. Please check your OpenWeatherMap API key.");
//         } else {
//           setError("Something went wrong while fetching the weather. Please try again.");
//         }
//       } else if (err.request) {
//         setError("No response from the weather server. Check your internet connection.");
//       } else {
//         setError("Unexpected error occurred. Please try again.");
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     fetchWeather(city);
//   };

//   return (
//     <WeatherContext.Provider
//       value={{
//         city,
//         setCity,
//         weatherData,
//         loading,
//         error,
//         handleSubmit,
//       }}
//     >
//       {children}
//     </WeatherContext.Provider>
//   );
// };


// export {WeatherContext};
// export default WeatherProvider;
import { createContext, useState } from "react";
import axios from "axios";

const API_KEY = "f6dec7e3f27cb4b62420156093fbc404";
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

const WeatherContext = createContext();

const WeatherProvider = ({ children }) => {
  const [city, setCity] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const GetWeather = (cityName) => {
    if (!cityName.trim()) {
      setError("Please enter a city name.");
      return;
    }

    setLoading(true);
    setError("");

 
    const url = `${BASE_URL}?q=${encodeURIComponent(cityName)}&units=metric&appid=${API_KEY}`;

    axios
      .get(url)
      .then((response) => {
        setWeatherData(response.data);
      })
      .catch((err) => {
        setWeatherData(null);

        if (err.response) {
          if (err.response.status === 404) {
            setError(`City "${cityName}" was not found. Please check the spelling and try again.`);
          } else if (err.response.status === 401) {
            setError("Invalid API key. Please check your OpenWeatherMap API key.");
          } else {
            setError("Something went wrong while fetching the weather. Please try again.");
          }
        } else if (err.request) {
          setError("No response from the weather server. Check your internet connection.");
        } else {
          setError("Unexpected error occurred. Please try again.");
        }
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    GetWeather(city);
  };

  return (
    <WeatherContext.Provider
      value={{
        city,
        setCity,
        weatherData,
        loading,
        error,
        handleSubmit,
      }}
    >
      {children}
    </WeatherContext.Provider>
  );
};

export { WeatherContext };
export default WeatherProvider;