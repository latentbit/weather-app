async function getWeatherData(location, tempUnit) {
    const url = "https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/";
    const options = `${location}?unitGroup=${tempUnit}&key=B7QSUM3LDPH973WKADJ4NZEBL&contentType=json`;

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

function processWeatherData(data) {
    if (data === null) return;
    console.log(data)

    const current = data.currentConditions;

    const weatherData = {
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