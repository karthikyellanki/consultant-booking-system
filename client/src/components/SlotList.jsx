import axios from "axios";
import { useEffect, useState } from "react";

const API = "http://localhost:5000";

export default function SlotList({ refresh, onBook }) {
  const [slots, setSlots] = useState([]);

  useEffect(() => {
    axios.get(`${API}/slots`).then((res) => setSlots(res.data));
  }, [refresh]);

  if (slots.length === 0) {
    return <p>No slots available</p>;
  }

  return (
    <>
      <h3>Available Slots</h3>
      {slots.map((slot) => (
        <div key={slot.id} className="card">
          <p>
            <strong>Date:</strong> {slot.date}
          </p>
          <p>
            <strong>Time:</strong> {slot.start_time}
          </p>
          <p>
            <strong>Duration:</strong> {slot.duration} minutes
          </p>

          <button onClick={() => onBook(slot)}>Book</button>
        </div>
      ))}
    </>
  );
}
