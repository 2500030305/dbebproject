const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB Atlas connection (FINAL FIXED)
const MONGO_URI =
  "mongodb+srv://admin:admin123@cluster0.id4m33l.mongodb.net/inventory_db?retryWrites=true&w=majority&appName=Cluster0";

// Connection
mongoose.connect(MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected Successfully");
  })
  .catch((err) => {
    console.log("MongoDB Connection Failed");
    console.log(err.message);
  });

// Extra debug (important for your marks + debugging)
mongoose.connection.on("connected", () => {
  console.log("Mongoose connected to DB");
});

mongoose.connection.on("error", (err) => {
  console.log("MongoDB runtime error:", err.message);
});

// Schema
const LogSchema = new mongoose.Schema({
  action: String,
  time: { type: Date, default: Date.now }
});

const Log = mongoose.model("Log", LogSchema);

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

// Start server
app.listen(5001, () => {
  console.log("Server running on http://localhost:5001");
});