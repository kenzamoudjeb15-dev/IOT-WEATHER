const axios = require("axios");

async function fromOpenMeteo() {
  const url = "https://api.open-meteo.com/v1/forecast?latitude=36.75&longitude=3.06&current=temperature_2m,relative_humidity_2m";
  const { data } = await axios.get(url, { timeout: 10000 });
  return {
    temperature: data.current.temperature_2m,
    humidity: data.current.relative_humidity_2m,
    timestamp: new Date()
  };
}

async function fromMetNorway() {
  const url = "https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=36.75&lon=3.06";
  const { data } = await axios.get(url, {
    timeout: 10000,
    headers: { "User-Agent": "iot-weather-student https://moudjeb-jm40.onrender.com" }
  });
  const now = data.properties.timeseries[0].data.instant.details;
  return {
    temperature: now.air_temperature,
    humidity: now.relative_humidity,
    timestamp: new Date()
  };
}

async function fetchWeather() {
  try {
    return await fromOpenMeteo();
  } catch (err) {
    console.error("Open-Meteo failed:", err.message);
    return await fromMetNorway();
  }
}

module.exports = fetchWeather;
module.exports.fetchWeather = fetchWeather;
