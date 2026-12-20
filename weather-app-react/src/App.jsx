import { useState } from 'react';
import WeatherCard from "./components/WeatherCard";
import SearchForm  from "./components/SearchForm";
function App() {

  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [actualCityName,setActualCityName]=useState("");
  const [errorMessage, setErrorMessage] = useState("");
  function handleSubmit(event) {
    event.preventDefault();
    setWeather(null);
    if (!city.trim()) {
      setError(true);
      setErrorMessage("Please enter a city");
      return;
    }
    setLoading(true);
    setError(false);
    fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`)
      .then(response => {
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        return response.json();
      })
      .then(data => {
        if (!data.results || data.results.length === 0) {
          throw new Error("City not found");
        }
        setActualCityName(data.results[0].name);
        return fetch(`https://api.open-meteo.com/v1/forecast?latitude=${data.results[0].latitude}&longitude=${data.results[0].longitude}&current=temperature_2m,wind_speed_10m,relative_humidity_2m,weather_code`)
      })
      .then(function (response) {
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        return response.json();
      })
      .then(function (data) {
        setWeather(data);
      })
      .catch(error => {
        setError(true);
        if (error.message!=="City not found"){
            setErrorMessage("Something went wrong. Please try again");
        }
        else{
          setErrorMessage(error.message);
        }
      })
      .finally(() => {
        setLoading(false);
        setCity("");
      });
  }
  return (
    <div className="app">
      <h1>Weather App</h1>
      <SearchForm handleSubmit={handleSubmit} city={city} setCity={setCity} loading={loading}/>
      {weather ? <WeatherCard weather={weather} actualCityName={actualCityName}/>  : <></>}
      {loading ? <p className="message">Loading...</p> : <></>}
      {error ? <p className="message error">{errorMessage}</p> : <></>}
    </div>
  )
}

export default App;
