import React from "react";

// Functional Component
function WeatherCard({ city, temperature, condition }) {
  return (
    <div className="p-4 m-2 border rounded shadow max-w-xs">
      <h2 className="text-lg font-bold">{city}</h2>
      <p>Temperature: {temperature}°C</p>
      <p>Condition: {condition}</p>
      <p className="font-semibold">
        {temperature > 30 ? "Hot Day 🌞" : "Cool Day ❄️"}
      </p>
    </div>
  );
}

// Default Props
WeatherCard.defaultProps = {
  condition: "Sunny",
};

export default WeatherCard;
