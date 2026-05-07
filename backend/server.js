require("dotenv").config();

const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();

app.use(cors());

const PORT = 5000;


// GET WEATHER
app.get("/weather/:city", async (req, res) => {

  try {

    const city = req.params.city;

    const url =
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=2f16971f7922e9463182c16f143a8baa&units=metric`;

    const response = await axios.get(url);

    res.json({

      city: city,
      temperature: response.data.main.temp,
      humidity: response.data.main.humidity,
      updated: new Date().toLocaleString(),

    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      error: "City not found"
    });

  }
});


// BLOCKCHAIN DATA
app.get("/blockchain", async (req, res) => {

  res.json({

    temperature: 32,
    humidity: 70,
    timestamp: Date.now()

  });

});


// UPDATE WEATHER
app.post(
  "/update-weather/:city",
  async (req, res) => {

  try {

    res.json({
      message: "Oracle Updated"
    });

  } catch (err) {

    res.status(500).json({
      error: "Update Failed"
    });

  }
});

app.listen(PORT, () => {

  console.log(
    `Server running on port ${PORT}`
  );

});