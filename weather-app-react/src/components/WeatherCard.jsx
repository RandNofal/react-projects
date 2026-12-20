import weatherLookup from "../weatherCodes";
function WeatherCard({weather,actualCityName}){
    return(
        <div className="weather-card">
            <h2 className="city-name">{actualCityName}</h2>
            <h2 className="temperature">{weather.current.temperature_2m + weather.current_units.temperature_2m}</h2>
            <h3 className="weather-detail">{weather.current.relative_humidity_2m + weather.current_units.relative_humidity_2m}</h3>
            <h3 className="weather-detail">{weather.current.wind_speed_10m + weather.current_units.wind_speed_10m}</h3>
            <h4 className="weather-description">
                {weatherLookup[weather.current.weather_code]?.icon || "🌡️"}
                {weatherLookup[weather.current.weather_code]?.description || "Unknown weather"}
            </h4>
        </div>
    );
}
export default WeatherCard;