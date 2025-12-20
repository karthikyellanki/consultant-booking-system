import axios from "axios";
import { useState } from "react";

const API = "http://localhost:5000";

export default function CreateSlot({ onCreated }) {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [duration, setDuration] = useState("");

  const submit = async () => {
    try {
      await axios.post(`${API}/slots`, {
        date,
        start_time: time,
        duration: Number(duration),
      });

      alert("Slot created successfully");
      setDate("");
      setTime("");
      setDuration("");
      onCreated();
    } catch {
      alert("Failed to create slot");
    }
  };

  return (
    <div className="card">
      <h3>Create Slot</h3>

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <input
        type="time"
        value={time}
        onChange={(e) => setTime(e.target.value)}
      />

      <input
        type="number"
        placeholder="Duration (minutes)"
        value={duration}
        onChange={(e) => setDuration(e.target.value)}
      />

      <button
        onClick={submit}
        disabled={!date || !time || !duration}
      >
        Create
      </button>
    </div>
  );
}
