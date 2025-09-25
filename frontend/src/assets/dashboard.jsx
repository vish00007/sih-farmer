import { useEffect, useState } from "react";
import axios from "axios";

export default function Dashboard() {
  const [userData, setUserData] = useState(null);
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(true);

  const weatherApiKey = "3874de35f4ec4dcba3541647252509"; // Your WeatherAPI key

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return window.location.assign("/login");

    const fetchData = async () => {
      try {
        // Fetch user dashboard/profile data
        const res = await axios.get("http://localhost:5000/dashboard", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUserData(res.data.dashboard);

        // Fetch weather + 3-day forecast
        if (res.data.dashboard.location) {
          const weatherRes = await axios.get(
            `https://api.weatherapi.com/v1/forecast.json?key=${weatherApiKey}&q=${res.data.dashboard.location}&days=3&aqi=no&alerts=no`
          );
          setWeather(weatherRes.data.current);
          setForecast(weatherRes.data.forecast.forecastday);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <p className="p-6 text-center text-lg">Loading dashboard...</p>;
  if (!userData) return <p className="p-6 text-center text-lg">No dashboard data found.</p>;

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-green-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Greeting */}
        <h1 className="text-3xl md:text-4xl font-bold mb-6 text-green-800">
          Hello, <span className="text-emerald-600">{userData.name}</span>! 🌱
        </h1>

        {/* Grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Weather Card */}
          <div className="bg-white shadow-2xl rounded-3xl p-6 hover:scale-105 transition-transform">
            <h2 className="text-xl font-semibold mb-4 text-green-700">Current Weather</h2>
            {weather ? (
              <div className="flex items-center space-x-4">
                <img
                  src={weather.condition.icon}
                  alt={weather.condition.text}
                  className="w-20 h-20"
                />
                <div>
                  <p className="text-2xl font-bold text-green-800">{weather.temp_c}°C</p>
                  <p className="capitalize">{weather.condition.text}</p>
                  <p className="text-sm text-gray-500">Humidity: {weather.humidity}%</p>
                  <p className="text-sm text-gray-500">Wind: {weather.wind_kph} kph</p>
                </div>
              </div>
            ) : (
              <p>No weather data</p>
            )}
          </div>

          {/* Profile Summary Card */}
          <div className="bg-white shadow-2xl rounded-3xl p-6 hover:scale-105 transition-transform">
            <h2 className="text-xl font-semibold mb-4 text-green-700">Profile Summary</h2>
            <p><span className="font-semibold">Location:</span> {userData.location || "N/A"}</p>
            <p><span className="font-semibold">Land Area:</span> {userData.land_area || "N/A"} acres</p>
            <p><span className="font-semibold">Soil Type:</span> {userData.soil_type || "N/A"}</p>
            <p><span className="font-semibold">Irrigation:</span> {userData.irrigation_method || "N/A"}</p>
          </div>

          {/* Crops Card */}
          <div className="bg-white shadow-2xl rounded-3xl p-6 hover:scale-105 transition-transform">
            <h2 className="text-xl font-semibold mb-4 text-green-700">Crops</h2>
            <div className="flex flex-wrap gap-2">
              {userData.crops
                ? userData.crops.split(",").map(crop => (
                    <span
                      key={crop}
                      className="bg-green-600 text-white px-3 py-1 rounded-full text-sm"
                    >
                      {crop}
                    </span>
                  ))
                : "No crops added"}
            </div>
          </div>
        </div>

        {/* 3-Day Forecast */}
        {forecast.length > 0 && (
          <div className="mt-8">
            <h2 className="text-2xl font-semibold mb-4 text-green-700">3-Day Forecast</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {forecast.map(day => (
                <div key={day.date} className="bg-white shadow-2xl rounded-3xl p-4 text-center hover:scale-105 transition-transform">
                  <p className="font-semibold mb-2">{day.date}</p>
                  <img src={day.day.condition.icon} alt={day.day.condition.text} className="w-16 h-16 mx-auto" />
                  <p className="capitalize mb-1">{day.day.condition.text}</p>
                  <p className="text-green-700 font-bold">{day.day.avgtemp_c}°C</p>
                  <p className="text-sm text-gray-500">Humidity: {day.day.avghumidity}%</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
