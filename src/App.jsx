import React, { useState } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import SearchBar from "./Components/SearchBar";
import WeatherCard from "./Components/WeatherCard";
import ForecastCard from "./Components/ForcastCard";
import { getBackground } from "./utils/weatherUtils";

function App() {
  const [city, setCity] = useState("New York");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [unit, setUnit] = useState("metric");

  // ✅ load API key from .env
const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;


  const fetchWeather = async () => {
    if (!API_KEY) {
      alert("API Key not found! Please check your .env file.");
      return;
    }

    try {
      const res = await axios.get(
  `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=${unit}`
);

      setWeather(res.data);

      const forecastRes = await axios.get(
       ` https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=${unit}`
      );
      const dailyData = forecastRes.data.list.filter((_, i) => i % 8 === 0);
      setForecast(dailyData);
    } catch (err) {
      alert("City not found! Try again.");
    }
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={weather ? weather.weather[0].icon : "default"}
        className="min-h-screen bg-cover bg-center text-white flex items-center justify-center px-4"
        style={{ backgroundImage: getBackground(weather) }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 1 }}
      >
        <div className="w-full max-w-6xl backdrop-blur-sm bg-black/40 p-6 rounded-2xl">
          {/* Header */}
          <motion.div
            className="text-center mb-8"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold drop-shadow-lg">
              WeatherPro
            </h1>
            <p className="text-white/80 mt-2">
              Real-time weather data and forecasts worldwide.
            </p>

            <SearchBar
              city={city}
              setCity={setCity}
              fetchWeather={fetchWeather}
              unit={unit}
              setUnit={setUnit}
            />
          </motion.div>

          {/* Weather + Forecast */}
          {weather && (
            <div className="grid md:grid-cols-2 gap-6">
              <WeatherCard weather={weather} unit={unit} />
              <ForecastCard forecast={forecast} unit={unit} />
            </div>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

export default App;