function getWeather() {
  let city = document.getElementById("city").value;
  let result = document.getElementById("result");
  let error = document.getElementById("error");
  let loading = document.getElementById("loading");

  result.style.display = "none";
  error.style.display = "none";
  loading.style.display = "block";

  if (city === "") {
    loading.style.display = "none";
    error.style.display = "block";
    document.getElementById("error-text").innerText =
      "Please enter a city name.";
    return;
  }

  let apiKey = "6d5c2cae11c0a6d9e6d9f67f7e770042";
  let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

  fetch(url)
    .then((response) => response.json())
    .then((data) => {
      loading.style.display = "none";

      if (data.cod === "404") {
        error.style.display = "block";
        document.getElementById("error-text").innerText = "City not found!";
        return;
      }

      document.getElementById(
        "city-name"
      ).textContent = `${data.name}, ${data.sys.country}`;
      document.getElementById("temperature").textContent = `${Math.round(
        data.main.temp
      )}°C`;
      document.getElementById("description").textContent =
        data.weather[0].description;
      document.getElementById(
        "wind-speed"
      ).textContent = `${data.wind.speed} m/s`;
      document.getElementById(
        "humidity"
      ).textContent = `${data.main.humidity}%`;
      document.getElementById(
        "pressure"
      ).textContent = `${data.main.pressure} hPa`;
      document.getElementById("visibility").textContent = `${(
        data.visibility / 1000
      ).toFixed(1)} km`;

      const weatherIcon = document.getElementById("weather-icon");
      const weatherCode = data.weather[0].id;

      if (weatherCode >= 200 && weatherCode < 300) {
        weatherIcon.className = "fas fa-bolt";
      } else if (weatherCode >= 300 && weatherCode < 500) {
        weatherIcon.className = "fas fa-cloud-rain";
      } else if (weatherCode >= 500 && weatherCode < 600) {
        weatherIcon.className = "fas fa-cloud-showers-heavy";
      } else if (weatherCode >= 600 && weatherCode < 700) {
        weatherIcon.className = "fas fa-snowflake";
      } else if (weatherCode >= 700 && weatherCode < 800) {
        weatherIcon.className = "fas fa-smog";
      } else if (weatherCode === 800) {
        weatherIcon.className = "fas fa-sun";
      } else if (weatherCode > 800) {
        weatherIcon.className = "fas fa-cloud";
      }

      // update dateeeeeeee
      const now = new Date();
      const options = {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      };
      document.getElementById("date").textContent = now.toLocaleDateString(
        "en-US",
        options
      );

      result.style.display = "block";
    })
    .catch((error) => {
      loading.style.display = "none";
      document.getElementById("error").style.display = "block";
      document.getElementById("error-text").innerText =
        "Error fetching weather data. Please try again.";
    });
}

document.getElementById("city").addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    getWeather();
  }
});
