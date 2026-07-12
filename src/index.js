import "./styles.css";
import {
    getWeatherData,
    processWeatherData
} from "./weather-info.js";



const searchButton = document.querySelector("button[type='submit']");

searchButton.addEventListener('click', seeWeatherData);

async function seeWeatherData(e) {
    e.preventDefault();

    const locationInput = document.querySelector("#location").value;
    const tempUnitSelect = document.querySelector("#temp-unit").value;

    // Transform user input to something usable in an api
    const location = encodeURIComponent(locationInput);
    const temp = (tempUnitSelect === "celsius") ? "metric" : "us";

    let rawData = await getWeatherData(location, temp);
    let transformedData = processWeatherData(rawData);
}