import { useContext } from "react";
import { WeatherContext } from "../context/WeatherContext";

const WeatherForm = () => {
  const { city, setCity, loading, handleSubmit } = useContext(WeatherContext);

  return (
    <form className="flex gap-2 flex-col sm:flex-row" onSubmit={handleSubmit}>
      <label htmlFor="city-input" className="sr-only">
        City name
      </label>
      <input
        id="city-input"
        type="text"
        placeholder="Enter city name (e.g. London)"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        className="flex-1 px-4 py-3 border-2 border-[#e0e6f5] rounded-[10px] outline-none focus:border-[#4f6fed] transition-colors"
      />
      <button
        type="submit"
        className="px-5 py-3 rounded-[10px] bg-[#4f6fed] text-white font-semibold hover:bg-[#3d5bd9] active:scale-[0.97] disabled:bg-[#a3b1e8] disabled:cursor-not-allowed transition-all w-full sm:w-auto"
        disabled={loading}
      >
        {loading ? "Searching..." : "Search"}
      </button>
    </form>
  );
};

export default WeatherForm;