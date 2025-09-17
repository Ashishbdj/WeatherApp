import React from "react";
import { motion } from "framer-motion";
import { Eye, Wind, Gauge, Droplets } from "lucide-react";
import { getWeatherIcon } from "../utils/weatherUtils";

const WeatherCard = ({ weather, unit }) => {
  return (
    <motion.div
      className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 shadow-lg"
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
    >
      <h2 className="text-2xl font-semibold">
        {weather.name}, {weather.sys.country}
      </h2>
      <p className="text-lg">
        {new Date().toLocaleDateString("en-US", {
          weekday: "long",
          month: "short",
          day: "numeric",
        })}{" "}
        |{" "}
        {new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        })}
      </p>

      <div className="flex items-center justify-between mt-6">
        <div>
          <h3 className="text-6xl font-bold">
            {Math.round(weather.main.temp)}°
            {unit === "metric" ? "C" : "F"}
          </h3>
          <p className="text-lg capitalize">{weather.weather[0].description}</p>
        </div>
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 10 }}
        >
          {getWeatherIcon(
            weather.weather[0].main,
            weather.weather[0].icon.includes("n")
          )}
        </motion.div>
      </div>

      {/* Extra Info */}
      <div className="grid grid-cols-2 gap-4 mt-6">
        <div className="bg-white/20 p-4 rounded-xl flex items-center gap-2">
          <Eye /> <span>{weather.visibility / 1000} km</span>
        </div>
        <div className="bg-white/20 p-4 rounded-xl flex items-center gap-2">
          <Wind /> <span>{weather.wind.speed} m/s</span>
        </div>
        <div className="bg-white/20 p-4 rounded-xl flex items-center gap-2">
          <Gauge /> <span>{weather.main.pressure} hPa</span>
        </div>
        <div className="bg-white/20 p-4 rounded-xl flex items-center gap-2">
          <Droplets /> <span>{weather.main.humidity}%</span>
        </div>
      </div>
    </motion.div>
  );
};

export default WeatherCard;