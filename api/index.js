const express = require("express");
const cors = require("cors");
require("dotenv").config();
const axios = require("axios");

const app = express();
app.use(cors());
app.use(express.json());

const EMAIL = "apoorav0038.be23@chitkara.edu.in";

/* HEALTH API */
app.get("/health", (req, res) => {
  res.status(200).json({
    is_success: true,
    official_email: EMAIL,
  });
});

/* HELPERS*/
function fibonacci(n) {
  let series = [];
  let a = 0,
    b = 1;

  for (let i = 0; i < n; i++) {
    series.push(a);
    [a, b] = [b, a + b];
  }
  return series;
}

function isPrime(num) {
  if (num < 2) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
}

function gcd(a, b) {
  return b === 0 ? a : gcd(b, a % b);
}

function lcm(a, b) {
  return (a * b) / gcd(a, b);
}

/*  POST /bfhl One*/
app.post("/bfhl", async (req, res) => {
  try {
    const body = req.body;

    if (!body || Object.keys(body).length !== 1) {
      return res.status(400).json({
        is_success: false,
        official_email: EMAIL,
        error: "Request must contain exactly one key",
      });
    }

    const key = Object.keys(body)[0];
    const value = body[key];

    let result;

    if (key === "fibonacci") {
      result = fibonacci(value);
    } else if (key === "prime") {
      result = value.filter(isPrime);
    } else if (key === "lcm") {
      result = value.reduce((acc, num) => lcm(acc, num));
    } else if (key === "hcf") {
      result = value.reduce((acc, num) => gcd(acc, num));
    } else if (key === "AI") {
      const response = await axios.post(
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=" +
          process.env.GEMINI_API_KEY,
        {
          contents: [{ parts: [{ text: value }] }],
        }
      );

      result = response.data.candidates[0].content.parts[0].text.trim();
    } else {
      throw "Invalid key provided";
    }

    res.status(200).json({
      is_success: true,
      official_email: EMAIL,
      data: result,
    });
  } catch (err) {
    res.status(500).json({
      is_success: false,
      official_email: EMAIL,
      error: err.toString(),
    });
  }
});

/* FOR STARTING SERVER */
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});
