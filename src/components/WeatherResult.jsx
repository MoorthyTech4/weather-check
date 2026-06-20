import { useContext } from "react";
import { WeatherContext } from "../context/WeatherContext"

const WeatherResult = () => {
  const { weatherData, error } = useContext(WeatherContext);

  if (!weatherData || error) return null;

  return (
    <article className="mt-6 text-center">
      <header className="flex justify-center items-center gap-2">
        <h2 className="text-[1.4rem] font-bold text-[#1f2a44]">
          {weatherData.name}
          {weatherData.sys?.country ? `, ${weatherData.sys.country}` : ""}
        </h2>
        {weatherData.weather?.[0]?.icon && (
          <img
            src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`}
            alt={weatherData.weather[0].description}
            className="w-14 h-14"
          />
        )}
      </header>

      <p className="text-5xl font-bold text-[#1f2a44] leading-none mt-1">
        {Math.round(weatherData.main.temp)}°C
      </p>
      <p className="capitalize text-[#5b6580] mt-1 mb-5">
        {weatherData.weather?.[0]?.description}
      </p>

      <div className="grid grid-cols-2 gap-[0.9rem]">
        <div className="flex flex-col gap-1 bg-[#f4f6fc] rounded-[10px] p-3">
          <span className="text-xs uppercase tracking-wide text-[#8088a0]">
            Feels Like
          </span>
          <span className="text-[1.05rem] font-semibold text-[#1f2a44]">
            {Math.round(weatherData.main.feels_like)}°C
          </span>
        </div>
        <div className="flex flex-col gap-1 bg-[#f4f6fc] rounded-[10px] p-3">
          <span className="text-xs uppercase tracking-wide text-[#8088a0]">
            Humidity
          </span>
          <span className="text-[1.05rem] font-semibold text-[#1f2a44]">
            {weatherData.main.humidity}%
          </span>
        </div>
        <div className="flex flex-col gap-1 bg-[#f4f6fc] rounded-[10px] p-3">
          <span className="text-xs uppercase tracking-wide text-[#8088a0]">
            Wind Speed
          </span>
          <span className="text-[1.05rem] font-semibold text-[#1f2a44]">
            {weatherData.wind.speed} m/s
          </span>
        </div>
        <div className="flex flex-col gap-1 bg-[#f4f6fc] rounded-[10px] p-3">
          <span className="text-xs uppercase tracking-wide text-[#8088a0]">
            Pressure
          </span>
          <span className="text-[1.05rem] font-semibold text-[#1f2a44]">
            {weatherData.main.pressure} hPa
          </span>
        </div>
      </div>
    </article>
  );
};

export default WeatherResult;