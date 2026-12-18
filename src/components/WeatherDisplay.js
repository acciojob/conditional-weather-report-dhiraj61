import React from "react";

const WeatherDisplay = ({ weatherData }) => {
    return (
        <>
                <p><span style={{color:weatherData.temperature > 20 ? "red" : "blue"}}>{weatherData.temperature}</span> -
                    {weatherData.conditions}</p>
        </>
    )
}

export default WeatherDisplay;