const express = require("express");
const cors = require("cors");
const hospitalRoutes = require("./routes/hospitalRoutes");
const hospitalController = require("./controllers/hospitalController");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/", hospitalRoutes);

// Add the route directly
app.get("/hospital/:id/history", hospitalController.getHospitalHistory);

// Basic not-found handler for undefined routes.
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// Basic global error handler for unexpected runtime issues.
app.use((err, req, res, next) => {
  console.error("Unhandled error:", err);
  res.status(500).json({ error: "Internal server error" });
});

module.exports = app;
