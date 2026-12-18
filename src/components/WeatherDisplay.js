import React from "react";

const WeatherDisplay = ({ weatherData }) => {
    return (
        <>
            {weatherData.map((weatherData, index) => (
                <p key={index}><span style={{color:weatherData.temperature > 20 ? "red" : "blue"}}>{weatherData.temperature}</span> -
                    {weatherData.conditions}</p>
            ))}
        </>
    )
}

export default WeatherDisplay;