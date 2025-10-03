const apiKey = "ac7a5c82b5694c5e096234aa02a9a3e8";  
const url = `https://api.openweathermap.org/data/2.5/weather?q=Taghazout&units=metric&appid=ac7a5c82b5694c5e096234aa02a9a3e8`;

const cityEl = document.getElementById("city");      
const tempEl = document.getElementById("temp");
const conditionEl = document.getElementById("condition");  
const windEl = document.getElementById("wind");      

async function getWeather() {
  try {
    const response = await fetch(url);  
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();

    cityEl.textContent = data.name;
    tempEl.textContent = `🌡️ ${Math.round(data.main.temp)}°C`;
    conditionEl.textContent = `☁️ ${data.weather[0].description}`;
    windEl.textContent = `💨 Wind: ${data.wind.speed} m/s`;
  } catch (error) {
    cityEl.textContent = "Error loading weather";
    console.error("Weather fetch error:", error);
  }
}

getWeather();