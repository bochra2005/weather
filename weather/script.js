let button = document.getElementById("searchBtn");
let result = document.getElementById("result");
let error = document.getElementById("error");
let input = document.getElementById("city");

button.onclick = function() {
    let city = input.value.trim(); 
    if (city === "") {
    error.textContent = " Veuillez entrer une ville.";
    return;
    }
result.innerHTML = "Chargement...";
error.textContent = "";
fetch("https://api.openweathermap.org/data/2.5/weather?q=" + city + "&appid=900f4b4513c6bc7c6b815beb7cb6f8f6&units=metric&lang=fr").then(function(response) {
        if (response === false) {
          throw new Error("Ville introuvable ");
        }
        return response.json();
      })
      .then(function(data) {
        showWeather(data);
      })
      
  };


function showWeather(data) {
    let cityName = data.name;
    let temp = data.main.temp;
    let description = data.weather[0].description;
    let humidity = data.main.humidity;
    let wind = data.wind.speed;
    result.innerHTML =
      "<h3>" + cityName + "</h3>" +
      "<p><b>" + temp + "°C</b></p>" +
      "<p>" + description + "</p>" +
      "<p>💧 Humidité : " + humidity + "%</p>" +
      "<p>💨 Vent : " + wind + " m/s</p>";
  }

