const apiKey = "5c42bb4cddc437901237dcf1942b57e8";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const errMsg = document.querySelector(".error-msg");
const weatherIcon = document.querySelector(".weather-icon");

async function checkWeather(city) {
  const response = await fetch(
    `${apiUrl}${encodeURIComponent(city)}&appid=${apiKey}`
  );

  if (response.status == 404) {
    errMsg.classList.add("show");
    errMsg.innerHTML = "Invalid City Name";
    document.querySelector(".weather").style.display = "none"
  } else {
    let data = await response.json();

    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML = `${Math.round(data.main.temp)}°c`;
    document.querySelector(".humidity").innerHTML = `${data.main.humidity}%`;
    document.querySelector(".wind").innerHTML = `${data.wind.speed}km/h`;

    if (data.weather[0].main == "Clouds") {
      weatherIcon.src = "images/clouds.png";
    } else if (data.weather[0].main == "Clear") {
      weatherIcon.src = "images/clear.png";
    } else if (data.weather[0].main == "Haze") {
      weatherIcon.src = "images/haze.png";
    } else if (data.weather[0].main == "Rain") {
      weatherIcon.src = "images/rain.png";
    } else if (data.weather[0].main == "Drizzle") {
      weatherIcon.src = "images/drizzle.png";
    } else if (data.weather[0].main == "Mist") {
      weatherIcon.src = "images/mist.png";
    }
    document.querySelector(".weather").style.display = "block";
  }
}

searchBox.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    if (searchBox.value == "") {
      errMsg.classList.add("show");
      errMsg.innerHTML = "Fill the search box";
    }
    setTimeout(() => {
      errMsg.classList.remove("show");
    }, 4000);

    checkWeather(searchBox.value.trim());
  }
});
searchBtn.addEventListener("click", () => {
  if (searchBox.value == "") {
    errMsg.classList.add("show");
    errMsg.innerHTML = "Fill the search box";
  }
  setTimeout(() => {
    errMsg.classList.remove("show");
  }, 4000);

  checkWeather(searchBox.value.trim());
});
