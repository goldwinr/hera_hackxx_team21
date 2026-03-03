require("dotenv").config();
const express = require("express");
const cors = require("cors");
const twilio = require("twilio");
const admin = require("firebase-admin");

const app = express();
app.use(cors());
app.use(express.json());

admin.initializeApp({
  credential: admin.credential.applicationDefault(),
});

const db = admin.firestore();

const client = twilio(
  process.env.TWILIO_SID,
  process.env.TWILIO_AUTH
);

app.post("/api/sendSOS", async (req, res) => {
  const { latitude, longitude } = req.body;

  const googleMapsLink = `https://maps.google.com/?q=${latitude},${longitude}`;

  try {
    await client.messages.create({
      body: `🚨 EMERGENCY! My location: ${googleMapsLink}`,
      from: process.env.TWILIO_PHONE,
      to: "+1987654321",
    });

    await db.collection("sos_alerts").add({
      latitude,
      longitude,
      timestamp: new Date(),
    });

    res.json({ success: true });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(3000, () => console.log("Server running on port 3000"));