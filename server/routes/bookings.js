const express = require("express");
const router = express.Router();
const db = require("../db");

// BOOK A SLOT
router.post("/", (req, res) => {
  const { slot_id, name, email } = req.body;

  if (!slot_id || !name || !email) {
    return res.status(400).json({ error: "All fields are required" });
  }

  // Check slot availability
  db.get(
    "SELECT * FROM slots WHERE id = ? AND is_booked = 0",
    [slot_id],
    (err, slot) => {
      if (err) {
        return res.status(500).json({ error: "DB error" });
      }

      if (!slot) {
        return res.status(400).json({ error: "Slot not available" });
      }

      // Insert booking
      db.run(
        "INSERT INTO bookings (slot_id, name, email) VALUES (?, ?, ?)",
        [slot_id, name, email],
        function (err) {
          if (err) {
            return res.status(500).json({ error: "Booking failed" });
          }

          // Mark slot as booked
          db.run(
            "UPDATE slots SET is_booked = 1 WHERE id = ?",
            [slot_id]
          );

          res.json({
            message: "Slot booked successfully",
            booking_id: this.lastID
          });
        }
      );
    }
  );
});

module.exports = router;
