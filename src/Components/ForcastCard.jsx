import React from "react";
import { motion } from "framer-motion";
import { getWeatherIcon } from "../utils/weatherUtils";

const ForecastCard = ({ forecast, unit }) => {
  return (
    <motion.div
      className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 shadow-lg"
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
    >
      <h2 className="text-2xl font-semibold mb-4">5-Day Forecast</h2>

      <div className="space-y-4">
        {forecast.map((f, i) => (
          <motion.div
            key={i}
            className="flex items-center justify-between bg-white/20 p-3 rounded-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <span>
              {new Date(f.dt * 1000).toLocaleDateString("en-US", {
                weekday: "short",
                month: "short",
                day: "numeric",
              })}
            </span>
            <div className="flex items-center gap-2">
              {getWeatherIcon(
                f.weather[0].main,
                f.weather[0].icon.includes("n"),
                32
              )}
              <span className="capitalize">{f.weather[0].description}</span>
            </div>
            <span className="font-bold">
              {Math.round(f.main.temp)}°{unit === "metric" ? "C" : "F"}
            </span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default ForecastCard;