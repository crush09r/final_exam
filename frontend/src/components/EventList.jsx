import EventCard from "./EventCard";

export default function EventList({ events, onDelete }) {
  if (events.length === 0) {
    return <p className="empty">No events to show.</p>;
  }

  return (
    <>
      <section class="col-lg-8">
        <h4 class="mb-3 fw-bold text-dark">Active Events Collection</h4>
        <div id="event-list">
          {events.map((event) => (
            <EventCard key={event._id} event={event} onDelete={onDelete} />
          ))}
        </div>
      </section>
    </>
  );
}
