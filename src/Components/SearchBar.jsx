import React from "react";

const SearchBar = ({ city, setCity, fetchWeather, unit, setUnit }) => {
  return (
    <div className="mt-6 flex justify-center gap-2">
      <input
        type="text"
        placeholder="Search for any city..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
        className="px-4 py-2 rounded-xl w-72 md:w-96 text-black focus:outline-none"
      />
      <button
        onClick={fetchWeather}
        className="px-4 py-2 bg-white text-blue-600 font-semibold rounded-xl"
      >
        Search
      </button>
      <div className="flex items-center gap-2 ml-4">
        <button
          className={`px-3 py-1 rounded-lg ${
            unit === "metric" ? "bg-white text-blue-600" : "bg-white/20"
          }`}
          onClick={() => setUnit("metric")}
        >
          °C
        </button>
        <button
          className={`px-3 py-1 rounded-lg ${
            unit === "imperial" ? "bg-white text-blue-600" : "bg-white/20"
          }`}
          onClick={() => setUnit("imperial")}
        >
          °F
        </button>
      </div>
    </div>
  );
};

export default SearchBar;