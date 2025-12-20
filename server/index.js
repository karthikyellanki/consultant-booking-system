const express = require("express");
const cors = require("cors");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Load DB
require("./db");

// Routes
app.use("/slots", require("./routes/slots"));
app.use("/bookings", require("./routes/bookings"));

// Health check
app.get("/", (req, res) => {
  res.send("Consultant Booking API running");
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
