const apiKey = "83d7038bb6a1f764f787c76f130cacd6";

const cityInput = document.getElementById("cityInput");
const searchButton = document.getElementById("searchButton");
const weatherCard = document.getElementById("weatherCard");
const errorMessage = document.getElementById("errorMessage");

const cityName = document.getElementById("cityName");
const weatherIcon = document.getElementById("weatherIcon");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("windSpeed");
const feelsLike = document.getElementById("feelsLike");

searchButton.addEventListener("click", getWeather);

cityInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        getWeather();
    }
});

async function getWeather() {
    let city = cityInput.value.trim();

    if (city === "") {
        showError("Please enter a city name.");
        return;
    }

    // Add India to improve matching
    if (!city.includes(",")) {
        city = city + ",IN";
    }

    const apiURL =
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;

    try {
        errorMessage.textContent = "";
        weatherCard.style.display = "none";

        searchButton.textContent = "Loading...";
        searchButton.disabled = true;

        const response = await fetch(apiURL);
        const data = await response.json();

        console.log("Status:", response.status);
        console.log("API response:", data);

        if (!response.ok) {
            throw new Error(
                `Error ${response.status}: ${data.message || "Unable to fetch weather"}`
            );
        }

        displayWeather(data);

    } catch (error) {
        console.error(error);

        if (error.message.includes("401")) {
            showError(
                "API key is invalid or not activated yet. Check your OpenWeather account."
            );
        } else if (error.message.includes("404")) {
            showError(
                "Location not found. Try Bhimavaram,IN or Hyderabad,IN."
            );
        } else if (error.message.includes("Failed to fetch")) {
            showError(
                "Internet or browser connection problem. Run the page using Live Server."
            );
        } else {
            showError(error.message);
        }

    } finally {
        searchButton.textContent = "Search";
        searchButton.disabled = false;
    }
}

function displayWeather(data) {
    cityName.textContent = `${data.name}, ${data.sys.country}`;

    temperature.textContent =
        `${Math.round(data.main.temp)}°C`;

    description.textContent =
        data.weather[0].description;

    humidity.textContent =
        `${data.main.humidity}%`;

    feelsLike.textContent =
        `${Math.round(data.main.feels_like)}°C`;

    const windKmph = data.wind.speed * 3.6;

    windSpeed.textContent =
        `${windKmph.toFixed(1)} km/h`;

    const iconCode = data.weather[0].icon;

    weatherIcon.src =
        `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

    weatherIcon.alt =
        data.weather[0].description;

    errorMessage.textContent = "";
    weatherCard.style.display = "block";
}

function showError(message) {
    errorMessage.textContent = message;
    weatherCard.style.display = "none";
}