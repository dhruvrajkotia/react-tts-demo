// server.js
import express from "express";
import cors from "cors";
import fetch from "node-fetch";

const app = express();
const PORT = 4000;

// Load from env in real setup
const CARTESIA_API_KEY = process.env.CARTESIA_API_KEY;

app.use(cors());
app.use(express.json());

app.post("/api/cartesia-tts", async (req, res) => {
    try {
        const body = req.body;

        const cartesiaRes = await fetch("https://api.cartesia.ai/tts/bytes", {
            method: "POST",
            headers: {
                "Cartesia-Version": "2025-04-16",
                "Content-Type": "application/json",
                Authorization: `Bearer ${CARTESIA_API_KEY}`,
            },
            body: JSON.stringify(body),
        });

        if (!cartesiaRes.ok) {
            const text = await cartesiaRes.text();
            console.error("Cartesia error:", text);
            return res.status(cartesiaRes.status).send(text);
        }

        const arrayBuffer = await cartesiaRes.arrayBuffer();

        res.setHeader("Content-Type", "application/octet-stream");
        return res.send(Buffer.from(arrayBuffer));
    } catch (err) {
        console.error("Backend error:", err);
        res.status(500).json({ error: err.message });
    }
});

app.listen(PORT, () => {
    console.log(`Cartesia backend running on http://localhost:${PORT}`);
});
