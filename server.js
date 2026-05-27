require("dotenv").config();

const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/chat", async (req, res) => {
    try {
        const response = await axios.post(
            "https://openrouter.ai/api/v1/chat/completions",
            req.body,
            {
                headers: {
                    Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
                    "Content-Type": "application/json"
                }
            }
        );

        res.json(response.data);

    } catch (err) {
        console.error(err.message);
        res.status(500).json({
            error: "Failed to fetch AI response"
        });
    }
});

app.get("/news", async (req, res) => {
    try {
        const response = await axios.get(
            `https://newsapi.org/v2/top-headlines?country=us&apiKey=${process.env.NEWS_API_KEY}`
        );

        res.json(response.data);

    } catch (err) {
        console.error(err.message);
        res.status(500).json({
            error: "Failed to fetch news"
        });
    }
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});