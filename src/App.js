import React, { useState } from "react";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  const getWeather = async () => {
    try {
      // Get latitude and longitude of the city
      const geoRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${city}`
      );
      const geoData = await geoRes.json();
      if (!geoData.results) {
        alert("City not found!");
        return;
      }

      const { latitude, longitude } = geoData.results[0];

      // Fetch weather data
      const weatherRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
      );
      const weatherData = await weatherRes.json();
      setWeather(weatherData.current_weather);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch weather");
    }
  };

  return (
    <div className="flex flex-col items-center p-10 font-sans">
      <h1 className="text-2xl font-bold mb-4">🌤️ Weather Now</h1>
      <input
        type="text"
        placeholder="Enter city..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
        className="border p-2 rounded mb-4"
      />
      <button
        onClick={getWeather}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Get Weather
      </button>

      {weather && (
        <div className="mt-6 p-4 border rounded shadow">
          <h2 className="text-xl font-semibold">Current Weather</h2>
          <p>🌡️ Temperature: {weather.temperature}°C</p>
          <p>💨 Windspeed: {weather.windspeed} km/h</p>
          <p>🧭 Wind Direction: {weather.winddirection}°</p>
        </div>
      )}
    </div>
  );
}

export default App;
