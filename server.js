import express from "express";
import cors from "cors";
import twilio from "twilio";

const app = express();

// Allow browsers (GitHub Pages, etc.) to call this endpoint
app.use(cors({ origin: true }));
app.use(express.json());

app.get("/", (req, res) => res.send("OK"));

app.get("/ice", async (req, res) => {
  try {
    const accountSid = process.env.TWILIO_ACCOUNT_SID;
    const authToken  = process.env.TWILIO_AUTH_TOKEN;

    if (!accountSid || !authToken) {
      return res.status(500).json({ error: "Missing TWILIO_ACCOUNT_SID / TWILIO_AUTH_TOKEN" });
    }

    const client = twilio(accountSid, authToken);
    const token = await client.tokens.create({ ttl: 600 });

    res.json({ iceServers: token.iceServers });
  } catch (e) {
    res.status(500).json({ error: e?.message || String(e) });
  }
});

// IMPORTANT for Render: bind to process.env.PORT
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Listening on port", PORT));
