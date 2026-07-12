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

    const current = data.currentConditions;

    const weatherData = {
        resolvedAddress: data.resolvedAddress,
        conditions: current.conditions,
        humidity: current.humidity,
        precipitation: current.precip,
        precipprop: current.precipprob,
        preciptype: current.preciptype,
        temperature: current.temp,
        uvindex: current.uvindex,
    };
    
    
    return weatherData;
}

export {
    getWeatherData,
    processWeatherData
}