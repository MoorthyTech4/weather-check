import WeatherForm from "../components/WeatherForm";
import WeatherError from "../components/WeatherError";
import WeatherResult from "../components/WeatherResult";

const WeatherPage = () => {
  return (
    <div className="min-h-screen flex justify-center items-start pt-10 bg-[#676973]">
      <section
        className="w-full max-w-[480px] bg-blue-300 rounded-2xl p-7 shadow-[0_10px_30px_rgba(0,0,0,0.15)] mt-4"
        aria-label="Weather search"
      >
        <h1 className="text-2xl font-bold text-center mb-5 text-blue-700">Weather Report</h1>
        <WeatherForm />
        <WeatherError />
        <WeatherResult />
      </section>
    </div>
  );
};

export default WeatherPage;