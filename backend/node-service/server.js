const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// 🔥 MongoDB Atlas URI (FIXED)
const MONGO_URI =
  "mongodb+srv://machirajuanajuananya_db_user:ananya%40123@cluster0.id4m33l.mongodb.net/inventory_db?retryWrites=true&w=majority&appName=Cluster0";

// 🔥 Better connection handling
mongoose.connect(MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB Connected Successfully");
  })
  .catch((err) => {
    console.log("❌ MongoDB Connection Failed");
    console.log(err.message);
  });

// 🔥 Extra debugging (important)
mongoose.connection.on("connected", () => {
  console.log("📦 Mongoose connected to DB");
});

mongoose.connection.on("error", (err) => {
  console.log("❌ MongoDB runtime error:", err.message);
});

// ---------------- SCHEMA ----------------
const LogSchema = new mongoose.Schema({
  action: String,
  time: { type: Date, default: Date.now }
});

const Log = mongoose.model("Log", LogSchema);

// ---------------- ROUTES ----------------

// Create log
app.post("/log", async (req, res) => {
  try {
    const log = new Log(req.body);
    await log.save();
    res.json(log);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get logs
app.get("/log", async (req, res) => {
  try {
    const logs = await Log.find();
    res.json(logs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ---------------- START SERVER ----------------
app.listen(5000, () => {
  console.log("🚀 Node server running on http://localhost:5000");
});