import { useState } from "react";
import { events as initialEvents } from "./data/events";
import EventCard from "./components/EventCard";

const categories = ["All", "Tech", "Cultural", "Sports"];

export default function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [registeredIds, setRegisteredIds] = useState([]);
  const [eventList, setEventList] = useState(initialEvents);

  const filtered = eventList.filter(
    (event) =>
      event.title.toLowerCase().includes(search.toLowerCase()) &&
      (category === "All" || event.category === category),
  );

  function toggleRegister(id) {
    const isAlreadyRegistered = registeredIds.includes(id);

    setRegisteredIds((prev) =>
      isAlreadyRegistered ? prev.filter((x) => x !== id) : [...prev, id],
    );

    setEventList((prevEvents) =>
      prevEvents.map((event) =>
        event.id === id
          ? {
              ...event,
              registered: event.registered + (isAlreadyRegistered ? -1 : 1),
            }
          : event,
      ),
    );
  }

  return (
    <main className="container">
      <h1>CampusConnect</h1>
      <p className="muted">Discover and RSVP to campus events</p>

      <section className="controls">
        <input
          type="text"
          placeholder="Search events..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label="Search events"
        />

        <div>
          {categories.map((c) => (
            <button
              key={c}
              className={c === category ? "chip active" : "chip"}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>
      </section>

      {filtered.length === 0 ? (
        <p>No events found.</p>
      ) : (
        <section className="grid">
          {filtered.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              isRegistered={registeredIds.includes(event.id)}
              onToggle={toggleRegister}
            />
          ))}
        </section>
      )}
    </main>
  );
}
