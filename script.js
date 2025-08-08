document.getElementById('searchBtn').addEventListener('click', function () {
  const city = document.getElementById('cityInput').value;
  const apiKey = "c14eaccea15b5c70a70b0b74531eeeb2"; // Replace with your API Key

  const weatherBox = document.getElementById('weatherBox');
  const errorMsg = document.getElementById('errorMsg');

  if (!city) {
    errorMsg.textContent = "Please enter a city name.";
    weatherBox.style.display = "none";
    return;
  }

  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
    .then((res) => res.json())
    .then((data) => {
      if (data.cod === '404') {
        errorMsg.textContent = "City not found. Try again.";
        weatherBox.style.display = "none";
        return;
      }

      // Display weather data
      document.getElementById('city').textContent = data.name;
      document.getElementById('temp').textContent = `Temperature: ${data.main.temp} °C`;
      document.getElementById('desc').textContent = `Condition: ${data.weather[0].main}`;
      document.getElementById('humidity').textContent = `Humidity: ${data.main.humidity}%`;
      document.getElementById('wind').textContent = `Wind Speed: ${data.wind.speed} m/s`;

      const icon = document.getElementById('icon');
      icon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
      icon.style.display = "inline";

      weatherBox.style.display = "block";
      errorMsg.textContent = "";

      // Change background based on condition
      changeWeatherBg(data.weather[0].main);
    })
    .catch((err) => {
      console.error(err);
      errorMsg.textContent = "Something went wrong.";
      weatherBox.style.display = "none";
    });
});

function changeWeatherBg(condition) {
  const weatherBox = document.getElementById('weatherBox');

  switch (condition.toLowerCase()) {
    case "clear":
      weatherBox.style.background = "linear-gradient(to right, #f7971e, #ffd200)";
      break;
    case "clouds":
      weatherBox.style.background = "linear-gradient(to right, #bdc3c7, #2c3e50)";
      break;
    case "rain":
      weatherBox.style.background = "linear-gradient(to right, #00c6fb, #005bea)";
      break;
    case "snow":
      weatherBox.style.background = "linear-gradient(to right, #e0eafc, #cfdef3)";
      break;
    case "thunderstorm":
      weatherBox.style.background = "linear-gradient(to right, #373b44, #4286f4)";
      break;
    case "mist":
    case "haze":
    case "fog":
      weatherBox.style.background = "linear-gradient(to right, #3e5151, #decba4)";
      break;
    default:
      weatherBox.style.background = "linear-gradient(to right, #8360c3, #2ebf91)";
  }
}
