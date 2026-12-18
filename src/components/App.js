
import React, { useState } from "react";
import './../styles/App.css';
import WeatherDisplay from "./WeatherDisplay";

const App = () => {
  const [weatherData,setWeatherData] = useState([
  { temperature: 25, conditions: "Sunny" },
  { temperature: 22, conditions: "Cloudy" },
  { temperature: 18, conditions: "Rainy" },
  { temperature: 30, conditions: "Hot" },
  { temperature: 20, conditions: "Windy" },
  { temperature: 16, conditions: "Foggy" },
  { temperature: 27, conditions: "Partly Cloudy" },
  { temperature: 24, conditions: "Thunderstorms" },
  { temperature: 19, conditions: "Overcast" },
  { temperature: 32, conditions: "Clear" }
]);
  return (
    <div>
        <WeatherDisplay weatherData={weatherData}/>
    </div>
  )
}

export default App
