import { useContext } from "react";
import { WeatherContext } from "../context/WeatherContext";

const WeatherError = () => {
  const { error } = useContext(WeatherContext);

  if (!error) return null;

  return (
    <p
      className="mt-4 px-4 py-3 bg-[#fdecea] text-[#b3261e] rounded-lg text-sm"
      role="alert"
    >
      {error}
    </p>
  );
};

export default WeatherError;