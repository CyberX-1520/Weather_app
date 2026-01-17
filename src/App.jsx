import { useState } from "react";
import './index.css';

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  const API_KEY = "6d82f08a583887f7db2701cd260e342f";

  const getWeather = async () => {
    if (!city) return;

    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
    );
    const data = await res.json();
    setWeather(data);
  };

  return (
    
    <div className="min-h-screen flex items-center justify-center 
      bg-gradient-to-tr from-[#0f2027] via-[#203a43] to-[#2c5364]
      animate-gradient bg-[length:400%_400%] text-white px-4">

    
      <div className="w-full max-w-md rounded-3xl 
        bg-white/15 backdrop-blur-xl border border-white/20
        shadow-2xl p-8 transition hover:scale-[1.02]">

       
        <h1 className="text-4xl font-extrabold text-center mb-6 tracking-wide">
          ☁️ Weather Now
        </h1>

        <input
          type="text"
          placeholder="Enter city name..."
          className="w-full px-4 py-3 rounded-xl text-black text-lg
          outline-none focus:ring-4 focus:ring-cyan-400/60
          shadow-md"
          onChange={(e) => setCity(e.target.value)}
        />

        
        <button
          onClick={getWeather}
          className="w-full mt-5 py-3 rounded-xl font-bold text-lg
          bg-gradient-to-r from-cyan-400 to-blue-500
          hover:from-blue-500 hover:to-cyan-400
          transition-all duration-300 shadow-lg hover:shadow-cyan-500/40"
        >
          🔍 Get Weather
        </button>

        
        {weather && weather.main && (
          <div className="mt-8 text-center bg-black/30 rounded-2xl p-6">

            <h2 className="text-3xl font-bold mb-2">
              📍 {weather.name}
            </h2>

            
            <img
              src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
              alt="weather icon"
              className="mx-auto"
            />

            <div className="mt-4 space-y-3 text-lg">
              <p>🌡 Temperature: <span className="font-semibold">{weather.main.temp}°C</span></p>
              <p>💧 Humidity: <span className="font-semibold">{weather.main.humidity}%</span></p>
              <p>💨 Wind Speed: <span className="font-semibold">{weather.wind.speed} km/h</span></p>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default App;

