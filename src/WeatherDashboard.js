import React, { Component } from "react";
import WeatherCard from "./WeatherCard";

// Class Component as Parent
class WeatherDashboard extends Component {
  constructor(props) {
    super(props);
    this.state = {
      cities: [
        { id: 1, city: "Chennai", temperature: 34, condition: "Sunny" },
        { id: 2, city: "Bangalore", temperature: 28, condition: "Cloudy" },
        { id: 3, city: "Mumbai", temperature: 31 }, // no condition → uses default
        { id: 4, city: "Delhi", temperature: 22, condition: "Rainy" },
      ],
    };
  }

  render() {
    return (
      <div className="p-5">
        <h1 className="text-2xl font-bold mb-4">Weather Dashboard</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {this.state.cities.map((data) => (
            <WeatherCard
              key={data.id}
              city={data.city}
              temperature={data.temperature}
              condition={data.condition}
            />
          ))}
        </div>
      </div>
    );
  }
}

export default WeatherDashboard;
