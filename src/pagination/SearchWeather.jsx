import { useState } from "react";
import "./weather.css";

const SearchWeather = () => {
  const [weather, setWeather] = useState(null);
  const [city, setCity] = useState("");
  const [error, setError] = useState(""); // for "no found" message
  const [loading, setLoading] = useState(false);

  const api = {
    key: "53232f726c35b8814c2ba66ca522e185",
    url: "https://api.openweathermap.org/data/2.5/weather",
  };

  const getWeather = () => {
    if (!city) {
      setError("Please enter a city name");
      setWeather(null);
      return;
    }

    setLoading(true);
    setError("");

    fetch(`${api.url}?q=${city}&appid=${api.key}&units=metric`)
      .then((res) => res.json())
      .then((data) => {
        setLoading(false);
        if (data.cod === "404") {
          setError("❌ City not found! Try another name.");
          setWeather(null);
        } else {
          setWeather(data);
          setError("");
        }
      })
      .catch(() => {
        setLoading(false);
        setError("⚠️ Unable to fetch weather. Try again later.");
        setWeather(null);
      });
  };

  // Detect weather condition
  const condition = weather?.weather ? weather.weather[0].main.toLowerCase() : "";
  const currentHour = new Date().getHours();
  const isNight = currentHour >= 19 || currentHour <= 5;

  // Select background type
  let bgClass = "sunny";
  if (condition.includes("cloud") || condition.includes("rain")) {
    bgClass = "cloudy";
  } else if (isNight) {
    bgClass = "night";
  }

  return (
    <div className={bgClass}>
      {/* Background Animation */}
      {bgClass === "sunny" && <div className="sun"></div>}

      {bgClass === "cloudy" && (
        <>
          <div className="cloud one"></div>
          <div className="cloud two"></div>
          {[...Array(25)].map((_, i) => (
            <div
              key={i}
              className="rain"
              style={{
                left: `${Math.random() * 100}vw`,
                animationDelay: `${Math.random()}s`,
              }}
            ></div>
          ))}
        </>
      )}

      {bgClass === "night" && (
        <>
          <div className="moon"></div>
          {[...Array(40)].map((_, i) => (
            <div
              key={i}
              className="star"
              style={{
                top: `${Math.random() * 100}vh`,
                left: `${Math.random() * 100}vw`,
                animationDelay: `${Math.random() * 2}s`,
              }}
            ></div>
          ))}
        </>
      )}

      {/* Weather Card */}
      <div className="weather-container">
        <h1>🌤️ Weather Search</h1>
        <input
          type="text"
          placeholder="Enter city name..."
          onChange={(e) => setCity(e.target.value)}
          value={city}
        />
        <button onClick={getWeather}>Search Weather</button>

        {loading && <p className="loading">⏳ Loading...</p>}

        {error && <p className="error">{error}</p>}

        {weather && !error && (
          <>
            <p className="city">{weather.name}</p>
            <p className="temp">
              {weather.main.temp}
              <sup>°</sup>C
            </p>
            <p className="condition">{weather.weather[0].main}</p>
          </>
        )}

        {!weather && !error && !loading && (
          <span className="loading">Search for a city 🌎</span>
        )}
      </div>
    </div>
  );
};

export default SearchWeather;
