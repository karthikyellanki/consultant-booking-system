import { useState } from "react";
import CreateSlot from "./components/CreateSlot";
import SlotList from "./components/SlotList";
import BookSlot from "./components/BookSlot";

function App() {
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [refresh, setRefresh] = useState(false);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Consultant Booking System</h2>

      <CreateSlot onCreated={() => setRefresh(!refresh)} />

      <hr />

      <SlotList
        refresh={refresh}
        onBook={(slot) => setSelectedSlot(slot)}
      />

      {selectedSlot && (
        <BookSlot
          slot={selectedSlot}
          onSuccess={() => {
            setSelectedSlot(null);
            setRefresh(!refresh);
          }}
        />
      )}
    </div>
  );
}

export default App;
