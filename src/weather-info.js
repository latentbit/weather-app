async function getWeatherData(location, tempUnit) {
    const temp = (tempUnit === "celsius") ? "metric" : "us";
    const url = "https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/";
    const options = `${location}?unitGroup=${temp}&key=B7QSUM3LDPH973WKADJ4NZEBL&contentType=json`;

    try {
        let response = await fetch(url + options);

        if (!response.ok) {
            throw new Error(response.status);
        }

        const data = await response.json();
        return data;

    } catch(e) {
        console.error(e);
        return null;
    }
}

function processWeatherData(data, temp) {
    if (data === null) return;
    console.log(data)

    const current = data.currentConditions;

    const weatherData = {
        icon: current.icon,
        tempUnit: temp,
        location: data.resolvedAddress,
        condition: current.conditions,
        temperature: current.temp,
        feelslike: current.feelslike,
        humidity: current.humidity,
        uvindex: current.uvindex,
        precipitation: {
            chance: current.precipprob,
            type: current.preciptype,
        },
    };
    
    console.log(weatherData)
    return weatherData;
}

export {
    getWeatherData,
    processWeatherData
}