import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import { Line } from "react-chartjs-2";
import { useState } from "react";
import axios from "axios";

function Weather() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  const getWeather = async () => {
    if (city === "") {
      alert("Enter city name");
      return;
    }

    const apiKey = "0ba90959aa10692dbea06a9ca3fb2bca";

    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );

    setWeather(response.data);
  };
const chartData = {
  labels: ["Temp", "Feels Like", "Min Temp", "Max Temp"],
  datasets: [
    {
      label: "Weather Data",
      data: weather
        ? [
            weather.main.temp,
            weather.main.feels_like,
            weather.main.temp_min,
            weather.main.temp_max,
          ]
        : [],
      borderWidth: 2,
    },
  ],
};
  return (
    <div>
      <h1>Weather App</h1>

      <input
        type="text"
        placeholder="Enter city"
        onChange={(e) => setCity(e.target.value)}
      />

      <button onClick={getWeather}>Search</button>

      {weather && (
        <div>
          <h2>{weather.name}</h2>

          <p>Temperature: {weather.main.temp} °C</p>

          <p>Weather: {weather.weather[0].description}</p>

          <p>Humidity: {weather.main.humidity}%</p>

          <Line data={chartData} />
        </div>
      )}
    </div>
  );
}
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);
export default Weather;