export function renderDisplay(weatherData) {
    const weatherDisplayDiv = document.querySelector('.weather-display');
    weatherDisplayDiv.innerHTML = 
        `<h3></h3> 
        <div>
            <div class="weather-icon">
                <img width="80px" src="#"/>
                <p class="temp"></p>
                <p class="description"></p>
            </div>
            <ul>
                <li class="feels-like"></li>
                <li class="humidity"></li>
                <li class="uv-level"></li>
                <li class="precip-type"></li>
                <li class="precip-chance"></li>
            </ul>
        </div>`

    const location = weatherDisplayDiv.querySelector("h3");
    const img = weatherDisplayDiv.querySelector(".weather-icon > img");
    const temp = weatherDisplayDiv.querySelector(".weather-icon > .temp");
    const description = weatherDisplayDiv.querySelector(".weather-icon > .description");
    const feelsLike = weatherDisplayDiv.querySelector(".feels-like");
    const humidity = weatherDisplayDiv.querySelector(".humidity");
    const UVLevel = weatherDisplayDiv.querySelector(".uv-level");
    const precipType = weatherDisplayDiv.querySelector(".precip-type");
    const precipChance = weatherDisplayDiv.querySelector(".precip-chance");

    const transformedData = improveReadability(weatherData);

    location.textContent = transformedData.location;
    temp.textContent = transformedData.temperature;
    description.textContent = transformedData.condition;
    feelsLike.textContent = transformedData.feelslike;
    humidity.textContent = transformedData.humidity;
    UVLevel.textContent = transformedData.uvindex;
    precipType.textContent = transformedData.precipitation.type;
    precipChance.textContent = transformedData.precipitation.chance;

    getIcon(weatherData.icon).then((result) => {
        img.src = result;
    });
}

function improveReadability(weatherObject) {
    const tempUnit = (weatherObject.tempUnit === "celsius") ? " °C" : " °F";

    weatherObject.temperature = `Temperature: ${weatherObject.temperature}${tempUnit}`;
    weatherObject.feelslike = `Feels like: ${weatherObject.feelslike}${tempUnit}`;
    weatherObject.humidity = `Humidity: ${weatherObject.humidity}%`;
    
    const uvindex = weatherObject.uvindex;
    if (uvindex >= 8) {
        weatherObject.uvindex = `UV Level: ${weatherObject.uvindex} (high)`;
    } else if (uvindex >= 3) {
        weatherObject.uvindex = `UV Level: ${weatherObject.uvindex} (moderate)`;
    } else {
        weatherObject.uvindex = `UV Level: ${weatherObject.uvindex} (low)`;
    }

    weatherObject.precipitation.chance = 
        (!weatherObject.precipitation.chance) ? 
            "Precipitation chance: 0%" :
            `Precipitation chance: ${weatherObject.precipitation.chance}%`
    
    weatherObject.precipitation.type =
        (!weatherObject.precipitation.type) ? 
            "Precipitation type: none" : 
            `Precipitation type: ${weatherObject.precipitation.type.join(", ")}`

    console.log(weatherObject);
    return weatherObject;
}

async function getIcon(iconName) {
    let fileName;

    const supported = ["clear-day", "clear-night", "cloudy", "fog", "partly-cloudy-day", "partly-cloudy-night", "rain", "sleet", "snow", "thunder", "wind"]

    if (supported.includes(iconName)) {
        fileName = iconName;
        const response = await import(`./assets/${fileName}.svg`);
        return response.default;
    } else {
        const response = await import(`./assets/cancel.svg`);
        return response.default;
    }
}