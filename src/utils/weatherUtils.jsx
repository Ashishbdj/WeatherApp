import {
  Sun,
  Moon,
  Cloud,
  CloudRain,
  CloudSnow,
  CloudFog,
} from "lucide-react";

export const getBackground = (weather) => {
  if (!weather) return "url('img.jpg')";
  const condition = weather.weather[0].main.toLowerCase();
  const icon = weather.weather[0].icon;
  const isNight = icon.includes("n");

  if (condition.includes("clear"))
    return isNight ? "url('/clear_night.jpg')" : "url('sunny.jpg')";
  if (condition.includes("cloud"))
    return isNight ? "url('/clouds_night.jpg')" : "url('cloudy.jpg')";
  if (condition.includes("rain"))
    return isNight ? "url('/rain_night.jpg')" : "url('rain.jpeg')";
  if (condition.includes("snow"))
    return isNight ? "url('/snow_night.jpg')" : "url('snow.jpg')";
  return "url('sunny.jpg')";
};

export const getWeatherIcon = (condition, isNight = false, size = 64) => {
  condition = condition.toLowerCase();
  if (condition.includes("clear"))
    return isNight ? <Moon size={size} /> : <Sun size={size} />;
  if (condition.includes("cloud")) return <Cloud size={size} />;
  if (condition.includes("rain")) return <CloudRain size={size} />;
  if (condition.includes("snow")) return <CloudSnow size={size} />;
  if (condition.includes("fog") || condition.includes("mist"))
    return <CloudFog size={size} />;
  return <Sun size={size} />;
};