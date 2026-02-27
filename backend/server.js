require("dotenv").config();

const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/create-session", async (req, res) => {
  try {
    const response = await axios.post(
      "https://verification.didit.me/v3/session/",
      {
        workflow_id: process.env.WORKFLOW_ID,
        vendor_data: req.body.email,
        callback: "https://yourdomain.com/callback",
        metadata: "test-session"
      },
      {
        headers: {
          "Content-Type": "application/json",
          "x-api-key": process.env.DIDIT_API_KEY
        }
      }
    );

    console.log("Didit URL:", response.data.url);

    res.json(response.data);

  } catch (error) {
    console.error(error.response?.data || error.message);
    res.status(500).json({ error: "Failed to create session" });
  }
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});

// app.post("/webhook", express.json(), (req, res) => {
//   console.log("Webhook received!");
//   console.log(req.body);

//   res.status(200).send("Webhook received");
// });



const PORT = 3000;

/* =========================
   1️⃣ Webhook Route
========================= */
app.post("/webhook", (req, res) => {
  console.log("========= WEBHOOK RECEIVED =========");
  console.log(JSON.stringify(req.body, null, 2));
  console.log("====================================");

  const event = req.body.event;
  const status = req.body.data?.status;
  const sessionId = req.body.data?.session_id;

  console.log("Event:", event);
  console.log("Status:", status);
  console.log("Session ID:", sessionId);

  // 👉 Here we update database (example below)

  res.sendStatus(200);
});

/* =========================
   2️⃣ Verification Status API
========================= */
let verificationStatus = "pending"; // demo purpose

app.get("/verification-status", (req, res) => {
  res.json({ status: verificationStatus });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});