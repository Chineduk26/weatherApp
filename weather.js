const form = document.querySelector(".wform");
const formInput = document.querySelector(".cityinput");
const formCard = document.querySelector(".card");
const api = "e0669e2b88ef178411678e62221b10ec";
const apiUrlBase = "https://api.openweathermap.org/data/2.5/weather";

form.addEventListener("submit", async (Event) => {
  Event.preventDefault();
  const city = formInput.value.trim();
  if (city) {
    try {
      const weatherData = await getWeatherData(city);
      DisplayWeatherData(weatherData);
    } catch (error) {
      console.error(error);
      ErrorWeatherData("An error occurred while fetching the weather data.");
    }
  } else {
    ErrorWeatherData("Please enter a city");
  }
});

async function getWeatherData(city) {
  const apiUrl = `${apiUrlBase}?q=${city}&appid=${api}&units=metric`;
  const res = await fetch(apiUrl);
  if (!res.ok) {
    throw new Error("Error getting data");
  }
  return res.json();
}

function DisplayWeatherData(data) {
  const { name, main, weather, wind } = data;
  const html = `
    <h2>${name}</h2>
    <p>Temperature: ${main.temp}°C</p>
    <p>Weather: ${weather[0].description}</p>
    <p>Humidity: ${main.humidity}%</p>
    <p>Wind Speed: ${wind.speed} m/s</p>
  `;
  formCard.innerHTML = html;
  formCard.style.display = "block";
}

function ErrorWeatherData(message) {
  const errorDisplay = document.createElement("p");
  errorDisplay.textContent = message;
  errorDisplay.classList.add("errorA");
  formCard.innerHTML = "";
  formCard.style.display = "flex";
  formCard.appendChild(errorDisplay);
}