import axios from "axios";
import { useState } from "react";

const API = "http://localhost:5000";

export default function BookSlot({ slot, onSuccess }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const book = async () => {
    try {
      await axios.post(`${API}/bookings`, {
        slot_id: slot.id,
        name,
        email,
      });

      alert("Booking confirmed!");
      onSuccess();
    } catch (err) {
      alert(err.response?.data?.error || "Booking failed");
    }
  };

  return (
    <div className="card">
      <h3>Confirm Booking</h3>

      <p><strong>Date:</strong> {slot.date}</p>
      <p><strong>Time:</strong> {slot.start_time}</p>
      <p><strong>Duration:</strong> {slot.duration} minutes</p>

      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <button
        onClick={book}
        disabled={!name || !email}
      >
        Confirm Booking
      </button>
    </div>
  );
}
