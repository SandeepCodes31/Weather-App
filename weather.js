// WEATHER WEBSITE --> JavaScript part

  const searchBox = document.querySelector(".search input");
  const searchBtn = document.querySelector(".search button");
  const weatherIcon = document.querySelector(".weather-icon");

  async function checkWeather(city) {

    const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=77caf992078d09706acb5d0c82025530&units=metric`);
    
    if(response.status == 404){
      document.querySelector(".error").style.display = "block";
      document.querySelector(".weather").style.display = "none";
    }
    else{

       const data = await response.json();

    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML = Math.round(data.main.temp)  + "°C";   //OR Math.round(data.main.temp)  data.main.temp
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";

    if(data.weather[0].main == "Clouds"){
      weatherIcon.src = "Images/clouds.png";
    }
    else if(data.weather[0].main == "Clear"){
      weatherIcon.src = "Images/clear.png";
    }
    else if(data.weather[0].main == "Rain"){
      weatherIcon.src = "Images/rain.png";
    }
    else if(data.weather[0].main == "Drizzle"){
      weatherIcon.src = "Images/drizzle.png";
    }
    else if(data.weather[0].main == "Mist"){
      weatherIcon.src = "Images/mist.png";
    }

    document.querySelector(".weather").style.display = "block";
    document.querySelector(".error").style.display = "none";

    }
  
  }
  searchBtn.addEventListener("click", ()=>{
   checkWeather(searchBox.value);
})