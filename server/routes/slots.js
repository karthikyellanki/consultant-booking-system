const express = require("express");
const router = express.Router();
const db = require("../db");

// CREATE SLOT
router.post("/", (req, res) => {
  const { date, start_time, duration } = req.body;

  if (!date || !start_time || !duration) {
    return res.status(400).json({ error: "All fields are required" });
  }

  const query = `
    INSERT INTO slots (date, start_time, duration)
    VALUES (?, ?, ?)
  `;

  db.run(query, [date, start_time, duration], function (err) {
    if (err) {
      return res.status(500).json({ error: "Failed to create slot" });
    }
    res.json({
      message: "Slot created successfully",
      slot_id: this.lastID
    });
  });
});

// LIST AVAILABLE SLOTS
router.get("/", (req, res) => {
  const query = `SELECT * FROM slots WHERE is_booked = 0`;

  db.all(query, [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: "Failed to fetch slots" });
    }
    res.json(rows);
  });
});

module.exports = router;
