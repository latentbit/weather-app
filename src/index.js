import "./styles.css";
import {
    getWeatherData,
    processWeatherData
} from "./weather-info.js";
import { renderDisplay } from "./weather-display.js";


const form = document.querySelector("form");

form.addEventListener('submit', seeWeatherData);

async function seeWeatherData(e) {
    e.preventDefault();

    const locationInput = document.querySelector("#location").value;
    const tempUnitSelect = document.querySelector("#temp-unit").value;

    if (locationInput === "" || tempUnitSelect === "") return;

    // Transform user input to something usable in an api
    const location = encodeURIComponent(locationInput);

    let rawData = await getWeatherData(location, tempUnitSelect);
    let transformedData = processWeatherData(rawData, tempUnitSelect);


    if ( rawData !== null ) {
        renderDisplay(transformedData);
    }
}