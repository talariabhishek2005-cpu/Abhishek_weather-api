const apiKey = '47345390faf774162be17dfc24432d15';
const searchBtn = document.getElementById('searchBtn');
const cityInput = document.getElementById('cityInput');
const weatherInfo = document.getElementById('weatherInfo');
const errorMsg = document.getElementById('error');
const loading = document.getElementById('loading');

searchBtn.addEventListener('click', fetchWeather);
cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') fetchWeather();
});

async function fetchWeather() {
    const city = cityInput.value.trim();
    if (!city) return;

    hideAll();
    loading.classList.remove('hidden');

    try {
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`);
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Location parsing failure');
        }

        displayWeather(data);
    } catch (error) {
        showError(error.message);
    } finally {
        loading.classList.add('hidden');
    }
}

function displayWeather(data) {
    document.getElementById('cityName').textContent = `${data.name}, ${data.sys.country}`;
    document.getElementById('temp').textContent = `${Math.round(data.main.temp)}°C`;
    document.getElementById('condition').textContent = data.weather[0].description;
    document.getElementById('humidity').textContent = data.main.humidity;
    document.getElementById('wind').textContent = data.wind.speed;
    
    const iconCode = data.weather[0].icon;
    document.getElementById('weatherIcon').src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
    
    updateBackground(data.weather[0].main.toLowerCase());
    
    weatherInfo.classList.remove('hidden');
}

function updateBackground(condition) {
    document.body.className = '';
    const validConditions = ['clear', 'clouds', 'rain', 'snow'];
    if (validConditions.includes(condition)) {
        document.body.classList.add(condition);
    }
}

function showError(message) {
    errorMsg.textContent = `Error: ${message}`;
    errorMsg.classList.remove('hidden');
}

function hideAll() {
    weatherInfo.classList.add('hidden');
    errorMsg.classList.add('hidden');
}