
export default function EventCard({
  event,
  isRegistered,
  onToggle
}) {
  const seatsLeft = event.seats - event.registered;

  return (
    <article className="card">
      <span className="badge">{event.category}</span>

      <h3>{event.title}</h3>

      <p className="muted">
        {event.club} · {event.date}
      </p>

      <p>
        {seatsLeft > 0 ? `${seatsLeft} seats left` : 'Sold out'}
      </p>

      <button
        onClick={() => onToggle(event.id)}
        disabled={seatsLeft <= 0 && !isRegistered}
      >
        {isRegistered ? 'Cancel RSVP' : 'RSVP'}
      </button>
    </article>
  );
}
