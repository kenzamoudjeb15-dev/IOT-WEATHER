const axios = require("axios");

// Alger : latitude 36.75, longitude 3.06
const URL =
  "https://api.open-meteo.com/v1/forecast?latitude=36.75&longitude=3.06&current=temperature_2m,relative_humidity_2m";

async function fetchWeather() {
  const { data } = await axios.get(URL, { timeout: 10000 });
  const current = data.current;

  if (!current) {
    throw new Error("Invalid response from Open-Meteo");
  }

  return {
    temperature: current.temperature_2m,
    humidity: current.relative_humidity_2m,
    timestamp: new Date(),
  };
}

module.exports = fetchWeather;
