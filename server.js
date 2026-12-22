const express = require("express");
const mongoose = require("mongoose");
const Reading = require("./Reading");
const fetchWeather = require("./fetchWeather");
const readingRoutes = require("./readingRoutes");

const app = express();
const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/WeatherDB";

app.use(express.json());
app.get("/", (req, res) => res.sendFile(__dirname + "/index.html"));
app.get("/style.css", (req, res) => res.sendFile(__dirname + "/style.css"));
app.get("/script.js", (req, res) => res.sendFile(__dirname + "/script.js"));
app.use("/api", readingRoutes);

async function fetchAndStore() {
  try {
    const data = await fetchWeather();
    await Reading.create(data);
    console.log("Reading stored:", data);
  } catch (err) {
    console.error("Periodic fetch failed:", err.message);
  }
}

mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

    // First reading at startup, then every hour
    fetchAndStore();
    setInterval(fetchAndStore, 60 * 60 * 1000);
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err.message);
    process.exit(1);
  });
